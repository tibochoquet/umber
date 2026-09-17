"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import Button from "../ui/Button";
import { site } from "../../lib/data/site";

// De volledige zin uit lib/data/site.ts blijft ongewijzigd (geen
// datawijziging) — hier alleen gesplitst op de komma zodat het eerste deel
// enorm groot kan staan zonder dat de hele zin op die schaal tot
// onleesbare wraptekst leidt.
const [titelGroot, titelKlein] = site.hero.titel.split(", ");

// Matches the timestamp public/assets/hero-poster.jpg was extracted from
// (the sculpture-gallery scene) — used to seek the paused video to that
// exact frame under prefers-reduced-motion, see the effect below.
const POSTER_TIMESTAMP_SECONDS = 6.2;

function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth={2} className="text-ink">
      <path d="M8 3H4v4M16 3h4v4M8 21H4v-4M16 21h4v-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  // The clip is a seamless loop, so starting partway in doesn't cost
  // anything — every visit/reload just lands somewhere different in it
  // instead of always opening on the same first frame. Can't rely on the
  // declarative onLoadedMetadata prop alone: preload="auto" below means
  // the browser can start fetching this element's data straight from the
  // parsed HTML before React finishes hydrating and attaches the handler
  // — readyState was already HAVE_ENOUGH_DATA by the first check in
  // testing, metadata event long gone. Checking readyState on mount and
  // seeking immediately if it's already available covers that case; the
  // listener covers the normal case where it hasn't loaded yet.
  //
  // Under reduced motion the video is paused (see the effect below) but
  // still mounted and visible — its own current frame sits on top of the
  // poster div, not the poster image itself. A genuinely random frame
  // risks landing on a mid-transition or not-yet-formed moment that was
  // never meant to be seen frozen; seeking to the same timestamp the
  // poster was extracted from instead means the paused frame always
  // matches that one deliberately chosen, legible shot.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    function seekToStart() {
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
      video.currentTime = shouldReduceMotion ? POSTER_TIMESTAMP_SECONDS : Math.random() * video.duration;
    }

    if (video.readyState >= 1) {
      seekToStart();
    } else {
      video.addEventListener("loadedmetadata", seekToStart, { once: true });
      return () => video.removeEventListener("loadedmetadata", seekToStart);
    }
  }, [shouldReduceMotion]);

  // The <video> below deliberately has no autoplay attribute at all —
  // that's what avoids a hydration mismatch here, rather than papering
  // over one: autoPlay={!shouldReduceMotion} would render differently on
  // the server (no reduced-motion signal available there) than on a
  // client that actually has the preference set, and a real mismatch
  // showed up in the dev overlay from exactly this. It also sidesteps the
  // fact that browsers can start playing an autoplay video straight from
  // parsed HTML before React hydrates, which meant flipping the JSX prop
  // afterward didn't actually pause anything already playing. Starting
  // playback here instead, imperatively, once the real preference is
  // known, fixes both at once. useLayoutEffect rather than useEffect so
  // this runs before the browser paints, not after — muted=true (always,
  // unconditionally, below) is what allows .play() to succeed here
  // without a user gesture.
  useLayoutEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldReduceMotion) video.pause();
    else video.play().catch(() => {});
  }, [shouldReduceMotion]);

  // iOS Safari has no Element.requestFullscreen() on <video> at all — the
  // button did nothing there, silently: calling it threw ("requestFullscreen
  // is not a function"), unhandled, no visible error. iOS instead has its
  // own older, video-only fullscreen API (webkitEnterFullscreen(), used in
  // handleFullscreenClick below) with its own pair of events —
  // webkitbeginfullscreen/webkitendfullscreen fire on the *video element*,
  // not document, and the standard fullscreenchange event never fires for
  // this path at all. Both listener pairs are needed; each browser only
  // ever fires one of them.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    function handleFullscreenChange() {
      const active = document.fullscreenElement === video;
      setIsFullscreen(active);
      if (video) video.muted = !active;
    }
    function handleIOSFullscreenBegin() {
      setIsFullscreen(true);
      if (video) video.muted = false;
    }
    function handleIOSFullscreenEnd() {
      setIsFullscreen(false);
      if (video) video.muted = true;
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    video.addEventListener("webkitbeginfullscreen", handleIOSFullscreenBegin);
    video.addEventListener("webkitendfullscreen", handleIOSFullscreenEnd);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      video.removeEventListener("webkitbeginfullscreen", handleIOSFullscreenBegin);
      video.removeEventListener("webkitendfullscreen", handleIOSFullscreenEnd);
    };
  }, []);

  // Drives the fullscreen button's visibility — it's position: fixed (see
  // below), so without this it would float over every other section for
  // the rest of the page instead of just the hero it actually controls.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setIsHeroVisible(entry.isIntersecting), {
      threshold: 0.3,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Deliberate, not autoplaying: prefers-reduced-motion turns off the
  // looping background playback (poster shows instead, same as before),
  // but the fullscreen-with-sound button stays available — a visitor
  // opting in to watch is a different thing than motion being forced on
  // them unasked.
  //
  // Standard requestFullscreen() first, webkitEnterFullscreen() as the
  // iOS fallback (see the effect above) — checked in that order since
  // desktop Safari has both, and the standard API there integrates with
  // the regular fullscreenchange handling rather than iOS's separate,
  // more limited native video player. Wrapped in try/catch: previously
  // this threw unhandled on iOS and the button just did nothing,
  // silently, with no feedback that anything had gone wrong.
  async function handleFullscreenClick() {
    const video = videoRef.current;
    if (!video) return;
    try {
      if (shouldReduceMotion && video.paused) {
        await video.play();
      }
      if (video.requestFullscreen) {
        await video.requestFullscreen();
      } else if ("webkitEnterFullscreen" in video && typeof video.webkitEnterFullscreen === "function") {
        video.webkitEnterFullscreen();
      }
    } catch {
      // Nothing sensible to recover into here — the inline muted loop
      // just keeps playing, same as if the button had never been pressed.
    }
  }

  return (
    <section id="hero" ref={sectionRef} className="relative min-h-[100vh] overflow-hidden">
      {/* Basislaag: altijd aanwezig als er een poster is ingevuld — niet
          alleen de prefers-reduced-motion fallback, maar ook wat er even
          doorschijnt voordat de video's eerste frame klaar is. Nooit een
          placeholder-asset met zichtbare tekst. */}
      {site.heroPosterSrc && (
        <div
          className="absolute inset-0"
          style={{ backgroundImage: `url(${site.heroPosterSrc})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
      )}

      <video
        ref={videoRef}
        src={site.heroVideoSrc}
        poster={site.heroPosterSrc ?? undefined}
        loop
        muted
        playsInline
        controls={isFullscreen}
        preload="auto"
        aria-label="Umber brand film"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Fullscreen-with-sound: the background loop is always muted (see
          the video element above), this is the one deliberate way to hear
          it. requestFullscreen() on the <video> itself, not a wrapper —
          that's what gets native fullscreen video chrome (play/pause,
          volume, exit) for free instead of building custom controls.
          Muted state is driven entirely by the fullscreenchange listener
          above, not by this click handler, so it stays correct regardless
          of how fullscreen is exited (button, Escape, swipe on iOS).
          Fixed (viewport-relative), not absolute against the section —
          the section starts below the sticky header, so min-h-[100vh]
          pushes its own bottom edge that same distance past the bottom of
          the first viewport, and anything anchored to "bottom of section"
          (bottom-6) lands off-screen by exactly the header's height. Fixed
          positioning sidesteps that entirely; the IntersectionObserver
          above fades it out once the hero itself scrolls out of view, so
          it doesn't float over unrelated sections further down. */}
      <button
        type="button"
        onClick={handleFullscreenClick}
        aria-hidden={!isHeroVisible}
        tabIndex={isHeroVisible ? 0 : -1}
        // No pill, no blurred panel: it was the one element on the page
        // that looked like a component someone dropped in. The words and
        // the mark carry it instead, the way the rest of the site works,
        // and the vignette behind this corner is already enough ground
        // for eleven pixels of mono type.
        className={`group fixed right-6 bottom-6 z-10 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase transition-colors duration-300 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none sm:right-8 lg:right-12 ${isHeroVisible ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <ExpandIcon />
        Watch with sound
      </button>

      {/* Not a wash over the frame — two soft pools of shade, one under
          the headline block and one under the intro and CTA, plus a
          light edge fall-off. The film runs to white in places (the
          gallery shot is a near-white room, where cream type measures
          1.0:1 against it), so something has to sit behind the copy; but
          covering the whole frame to solve two corners is what made it
          look overlaid. Elliptical and feathered all the way to nothing,
          so there is no edge, no rectangle and no diagonal to see, and
          the centre of the frame — where the mark is — carries nothing
          at all. Percentages, so the pools follow the copy as the
          layout reflows rather than drifting off it. */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            // One vignette, nothing else. The two pools that used to sit
            // under the headline and the intro read as patches on the
            // frame — which is what they were — so they are gone, and
            // with them the guarantee that the copy clears AA on the
            // film's brightest shots. That is the trade being made here
            // deliberately: on the near-white gallery cut the type gets
            // thin. Everywhere else the frame is open and the picture is
            // whole.
            //
            // Stops run past the corners so the darkening has no ring or
            // edge to find: clear through the middle, arriving only as it
            // reaches the sides.
            // Sized so the fall-off actually lands inside the frame: at
            // 112% the ellipse's outer stops sat well past the corners
            // and almost none of it was visible, which is why the
            // vignette read as gone. At 56% wide the left and right
            // edges sit around 89% of the radius, so they pick up the
            // darker end of it while the middle stays clear.
            "radial-gradient(56% 78% at 50% 46%, transparent 36%, color-mix(in srgb, var(--color-bg) 8%, transparent) 56%, color-mix(in srgb, var(--color-bg) 20%, transparent) 72%, color-mix(in srgb, var(--color-bg) 34%, transparent) 88%, color-mix(in srgb, var(--color-bg) 48%, transparent) 100%)",
            // And a lift off the floor into the section below.
            "linear-gradient(to top, color-mix(in srgb, var(--color-bg) 66%, transparent) 0%, color-mix(in srgb, var(--color-bg) 24%, transparent) 16%, transparent 34%)",
          ].join(", "),
        }}
      />

      {/* Eén verticale flow i.p.v. een gedeelde grid-rij: de subline/CTA-blok
          volgt de headline altijd direct in de content, en wordt dus nooit
          voorbij de viewport geduwd wanneer de headline meer regels nodig
          heeft. Het geheel wordt als groep verticaal gecentreerd. */}
      <div className="relative flex min-h-[100vh] flex-col justify-center gap-8 px-6 py-24 sm:px-8 lg:px-12 lg:py-0">
        <div className="max-w-3xl">
          <p className="flex items-baseline gap-3 font-display text-sm text-accent-strong italic">
            <span aria-hidden="true" className="h-px w-6 translate-y-[-0.3em] bg-accent-soft" />
            {site.hero.eyebrow}
          </p>
          <h1 className="mt-8 text-[clamp(2.5rem,6.5vw,6.25rem)] leading-[1.02]">{titelGroot}</h1>
          {titelKlein && (
            <p className="mt-6 max-w-md font-display text-xl text-ink-muted italic sm:text-2xl">{titelKlein}</p>
          )}
        </div>

        <div className="max-w-md lg:ml-auto lg:text-right">
          <p className="text-lg leading-snug text-ink-muted sm:text-xl">{site.hero.intro}</p>
          <Button href="#contact" className="mt-6">
            {site.hero.ctaPrimair}
          </Button>
        </div>
      </div>
    </section>
  );
}
