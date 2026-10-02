// Turns the raw Higgsfield output in /public/umberbank into something a
// website can actually serve, and writes lib/data/studies.ts from the
// same spec so the data and the files on disk can never drift apart.
//
// The bank is 1.5GB: 1536x2752 PNGs around 6MB each and 5-second clips
// carrying 6700 kb/s at 716x1284, which is several times the bitrate that
// resolution can use. umber-studies.json names the subset that is good
// enough to publish — 147 stills and 37 clips — and this script is the
// only thing that reads the bank. Everything under /public/studies/ is
// generated; delete it and run `node scripts/build-studies.mjs` to get it
// back.
//
// Run it again after editing umber-studies.json. Files that already exist
// are skipped, so a re-run after a copy change costs seconds rather than
// re-encoding the whole set; pass --force to rebuild regardless.

import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const run = promisify(execFile);

const ROOT = path.resolve(import.meta.dirname, "..");
const BANK = path.join(ROOT, "public/umberbank");
const OUT = path.join(ROOT, "public/studies");
const SPEC = path.join(ROOT, "scripts/umber-studies.json");
const DATA = path.join(ROOT, "lib/data/studies.ts");
const FORCE = process.argv.includes("--force");

// Stills are portrait 9:16 at 2K. Nothing on the site shows one wider
// than about 900 CSS pixels, and next/image resizes down from whatever
// it is given, so the stored copy only has to beat the largest rendered
// size on a 2x screen. 1200px wide does that with room to spare.
const STILL_WIDTH = 1200;
const STILL_QUALITY = 80;

// 720x1280 at CRF 26 lands around 700kB for five seconds — the same
// picture as the 6700 kb/s source at roughly a tenth of the bytes.
const CLIP_HEIGHT = 1280;
const CLIP_CRF = 26;

const spec = JSON.parse(fs.readFileSync(SPEC, "utf8"));

// The bank is split across four delivery folders ("Umber De Bank 01-06"
// and so on) but the spec's paths start at the case folder, so every
// source has to be looked up in each of them.
const banks = fs
  .readdirSync(BANK)
  .filter((entry) => entry.startsWith("Umber De Bank"))
  .map((entry) => path.join(BANK, entry));

function resolveSource(source) {
  for (const bank of banks) {
    const candidate = path.join(bank, source);
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error(`missing source: ${source}`);
}

let built = 0;
let skipped = 0;

async function still(slug, id, source) {
  const rel = `/studies/${slug}/${id}.webp`;
  const dest = path.join(OUT, slug, `${id}.webp`);
  if (fs.existsSync(dest) && !FORCE) {
    skipped++;
    const meta = await sharp(dest).metadata();
    return { src: rel, width: meta.width, height: meta.height };
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const info = await sharp(resolveSource(source))
    .resize({ width: STILL_WIDTH, withoutEnlargement: true })
    .webp({ quality: STILL_QUALITY })
    .toFile(dest);
  built++;
  return { src: rel, width: info.width, height: info.height };
}

/**
 * One clip from one source, or — when `sources` holds more than one — a
 * single clip of them played back to back. Tuinwerk's year is four
 * five-second transitions that each end where the next begins; joined in
 * the right order and looped they are one continuous year, which four
 * separate players could never be.
 */
async function clip(slug, id, sources) {
  const inputs = Array.isArray(sources) ? sources : [sources];
  const joined = inputs.length > 1;
  const rel = `/studies/${slug}/${id}.mp4`;
  const dest = path.join(OUT, slug, `${id}.mp4`);
  // A poster lets the clip sit on the page at the right size and show
  // its own first frame without the browser fetching a single byte of
  // video, which is what makes preload="none" worth using.
  const posterRel = `/studies/${slug}/${id}-poster.webp`;
  const poster = path.join(OUT, slug, `${id}-poster.webp`);

  if (fs.existsSync(dest) && fs.existsSync(poster) && !FORCE) {
    skipped++;
    const meta = await sharp(poster).metadata();
    return { src: rel, poster: posterRel, width: meta.width, height: meta.height };
  }

  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const resolved = inputs.map(resolveSource);

  // scale=-2 keeps the width even, which H.264 requires. +faststart moves
  // the index to the front so playback can begin before the whole file
  // has arrived. The concat filter (rather than the demuxer) because it
  // re-encodes anyway and tolerates any drift between the parts.
  const filter = joined
    ? `${resolved.map((_, i) => `[${i}:v][${i}:a]`).join("")}concat=n=${resolved.length}:v=1:a=1[cv][ca];[cv]scale=-2:${CLIP_HEIGHT}[v]`
    : `[0:v]scale=-2:${CLIP_HEIGHT}[v]`;

  await run(ffmpegPath, [
    "-y", "-loglevel", "error",
    ...resolved.flatMap((input) => ["-i", input]),
    "-filter_complex", filter,
    "-map", "[v]", "-map", joined ? "[ca]" : "0:a",
    "-c:v", "libx264", "-profile:v", "main", "-pix_fmt", "yuv420p",
    "-crf", String(CLIP_CRF), "-preset", "slow",
    "-c:a", "aac", "-b:a", "96k",
    "-movflags", "+faststart",
    dest,
  ], { maxBuffer: 1 << 24 });

  // Second 1 rather than 0: these clips are mostly slow push-ins that
  // start on the least interesting frame of the shot. A joined clip is
  // the exception — it is a loop, so its poster has to be the frame the
  // loop actually starts and ends on, or the still and the video show
  // different seasons.
  const frame = path.join(OUT, slug, `${id}-poster.png`);
  await run(ffmpegPath, [
    "-y", "-loglevel", "error",
    "-ss", joined ? "0" : "1",
    "-i", joined ? dest : resolved[0],
    "-frames:v", "1", frame,
  ]);
  const info = await sharp(frame)
    .resize({ width: STILL_WIDTH, withoutEnlargement: true })
    .webp({ quality: STILL_QUALITY })
    .toFile(poster);
  fs.unlinkSync(frame);

  built++;
  return { src: rel, poster: posterRel, width: info.width, height: info.height };
}

const studies = [];

for (const study of spec.studies) {
  const { slug } = study;
  process.stdout.write(`${String(study.order).padStart(2, "0")} ${study.name}… `);

  // Several studies use their hero as the first gallery frame too. One
  // output file per id, looked up by id afterwards.
  const images = new Map();
  for (const image of study.gallery ?? []) {
    if (!images.has(image.id)) {
      images.set(image.id, { ...(await still(slug, image.id, image.source)), id: image.id, caption: image.caption });
    }
  }
  if (study.hero && !images.has(study.hero.id)) {
    images.set(study.hero.id, { ...(await still(slug, study.hero.id, study.hero.source)), id: study.hero.id, caption: null });
  }

  const clips = new Map();
  for (const video of study.videos ?? []) {
    if (!clips.has(video.id)) {
      clips.set(video.id, { ...(await clip(slug, video.id, video.source)), id: video.id, caption: video.caption });
    }
  }
  if (study.heroVideo && !clips.has(study.heroVideo.id)) {
    // `concat` instead of `source` when the hero is several clips played
    // back to back. A caption here overrides the hero still's, because a
    // hero that moves is captioned by what it shows, not by the frame
    // standing in for it.
    clips.set(study.heroVideo.id, {
      ...(await clip(slug, study.heroVideo.id, study.heroVideo.concat ?? study.heroVideo.source)),
      id: study.heroVideo.id,
      caption: study.heroVideo.caption ?? null,
    });
  }

  studies.push({
    slug,
    order: study.order,
    name: study.name,
    sector: study.sector,
    subsector: study.subsector,
    featured: Boolean(study.featured),
    oneLiner: study.oneLiner,
    brief: study.brief,
    brand: study.brand,
    approach: study.approach,
    deliverables: study.deliverables,
    hero: images.get(study.hero.id),
    heroVideo: study.heroVideo ? clips.get(study.heroVideo.id) : null,
    gallery: (study.gallery ?? []).map((image) => images.get(image.id)),
    videos: (study.videos ?? []).map((video) => clips.get(video.id)),
    special: study.special ?? null,
  });

  process.stdout.write(`${images.size} stills, ${clips.size} clips\n`);
}

const header = `// GENERATED by scripts/build-studies.mjs from scripts/umber-studies.json.
// Do not edit by hand: change the JSON (copy) or the script (sizes, paths)
// and re-run \`node scripts/build-studies.mjs\`. Widths and heights are read
// off the generated files, so a box is always shaped to its picture.

import type { StudiesSection, Study } from "../types";

export const studiesSection: StudiesSection = ${JSON.stringify(spec.section, null, 2)};

export const studies: Study[] = ${JSON.stringify(studies, null, 2)};

export const featuredStudies = studies.filter((study) => study.featured);

export function getStudyBySlug(slug: string): Study | undefined {
  return studies.find((study) => study.slug === slug);
}

/** Sectors in the order the section declares them, each with its studies. */
export function studiesBySector(): { sector: string; studies: Study[] }[] {
  return studiesSection.sectors
    .map((sector) => ({ sector, studies: studies.filter((study) => study.sector === sector) }))
    .filter((group) => group.studies.length > 0);
}
`;

fs.writeFileSync(DATA, header);

const weigh = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).reduce((total, entry) => {
    const full = path.join(dir, entry.name);
    return total + (entry.isDirectory() ? weigh(full) : fs.statSync(full).size);
  }, 0);

console.log(`\n${built} built, ${skipped} reused`);
console.log(`/public/studies is ${(weigh(OUT) / 1048576).toFixed(1)}MB`);
console.log(`wrote ${path.relative(ROOT, DATA)}`);

// A content hash of the spec, so a stale generated file is visible in a
// diff rather than only at runtime.
const hash = createHash("sha256").update(fs.readFileSync(SPEC)).digest("hex").slice(0, 12);
console.log(`spec ${hash}`);
