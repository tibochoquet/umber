// Subtiele, statische grain-textuur over de hele site — geen beweging,
// dus onafhankelijk van prefers-reduced-motion. Puur inline SVG, geen
// externe asset.
export default function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 opacity-[0.035] mix-blend-soft-light"
    >
      <svg width="100%" height="100%">
        <filter id="umber-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#umber-grain)" />
      </svg>
    </div>
  );
}
