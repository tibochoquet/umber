interface MotifProps {
  className?: string;
}

// The signature Umber graphic language: every decorative shape below is
// built from the same two paths as LogoMark.tsx (the traced mark's
// interlocking ribbon-knot, plus its small comma-flourish), so the site's
// one recurring motif is recognizably the logo rather than a fresh
// abstract shape invented for each spot that needed filling. All
// fill="currentColor"/stroke="currentColor" — color and opacity are set
// by the consumer via className, same convention as LogoMark itself.

const RIBBON_KNOT_PATH =
  "M4340 4615 c-451 -79 -934 -267 -1324 -514 -70 -44 -131 -81 -134 -81 -4 0 -43 22 -87 48 -297 178 -603 305 -985 407 -405 109 -808 153 -1305 142 -148 -3 -280 -9 -292 -13 -26 -7 -30 -20 -68 -208 -164 -812 -83 -1585 235 -2253 301 -632 766 -1143 1370 -1505 487 -293 1004 -461 1635 -533 170 -20 612 -30 827 -20 l157 7 26 112 c73 309 99 549 99 896 0 277 -5 348 -45 590 -83 504 -306 1030 -606 1430 -101 134 -219 273 -306 358 l-74 73 -156 -78 c-87 -43 -157 -80 -157 -83 0 -3 31 -41 70 -85 105 -121 103 -102 26 -258 -159 -320 -368 -641 -595 -912 -119 -142 -364 -388 -501 -502 -149 -126 -361 -278 -513 -370 l-111 -67 -77 82 c-93 98 -199 226 -199 241 0 6 25 62 56 124 398 794 951 1401 1663 1826 412 246 966 439 1419 492 l102 12 0 334 c0 183 -3 333 -7 332 -5 0 -69 -11 -143 -24z m-3325 -101 c407 -55 883 -219 1241 -429 91 -54 299 -191 351 -232 l22 -18 -91 -75 c-51 -41 -165 -147 -253 -235 -464 -461 -806 -1030 -1051 -1749 -66 -194 -49 -191 -152 -26 -228 366 -357 692 -436 1105 -43 227 -51 323 -51 635 0 368 25 587 101 904 l36 148 87 -7 c47 -3 136 -13 196 -21z m2412 -1481 c287 -413 479 -950 533 -1493 16 -158 13 -542 -5 -712 -22 -212 -62 -426 -116 -632 l-11 -39 -99 7 c-501 35 -1070 222 -1501 493 -134 84 -288 193 -288 203 0 4 68 67 151 140 483 425 865 979 1128 1635 42 105 97 250 121 323 25 72 45 132 46 132 1 0 19 -26 41 -57z";

const FLOURISH_PATH =
  "M925 918 c-226 -81 -431 -132 -705 -172 l-145 -22 -3 -332 -2 -332 25 0 c34 0 268 46 390 76 226 57 458 143 706 261 135 65 349 180 349 188 0 1 -59 45 -131 96 -135 95 -219 160 -301 236 -26 24 -53 43 -60 42 -7 -1 -62 -19 -123 -41z";

// The unmodified mark, meant to run large and very low-opacity as a
// background watermark — identical to LogoMark.tsx, kept as its own
// export here so every motif variant lives in one file.
export function FullMark({ className = "" }: MotifProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 456 469" fill="currentColor" aria-hidden="true" className={className}>
      <g transform="translate(0.000000,469.000000) scale(0.100000,-0.100000)" fill="currentColor" stroke="none">
        <path d={RIBBON_KNOT_PATH} />
        <path d={FLOURISH_PATH} />
      </g>
    </svg>
  );
}

// Just the large interlocking ribbon — the closed loop reads as "turn it
// over, consider it from every side," used for AI Product Content.
export function RibbonKnot({ className = "" }: MotifProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 456 469" fill="currentColor" aria-hidden="true" className={className}>
      <g transform="translate(228 234.5) rotate(15) translate(-228 -234.5) translate(0.000000,469.000000) scale(0.100000,-0.100000)">
        <path d={RIBBON_KNOT_PATH} />
      </g>
    </svg>
  );
}

// Just the small comma-flourish, repeated at a few scales and rotations —
// deliberately the least geometric of the three, for the one service that
// explicitly doesn't fit a standard box.
export function Flourish({ className = "" }: MotifProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 456 469" fill="currentColor" aria-hidden="true" className={className}>
      <g transform="translate(60,300) scale(0.075,-0.075)">
        <path d={FLOURISH_PATH} />
      </g>
      <g transform="translate(220,120) rotate(35) scale(0.05,-0.05)">
        <path d={FLOURISH_PATH} />
      </g>
      <g transform="translate(310,340) rotate(-20) scale(0.04,-0.04)">
        <path d={FLOURISH_PATH} />
      </g>
    </svg>
  );
}

// Not from the mark's paths — this scales up the eyebrow tick
// (Eyebrow.tsx's h-px w-8 line) into a long horizontal sweep plus one
// open arc, so it rhymes with a device visitors already saw above the
// fold instead of introducing a fourth unrelated shape. Stroke-based,
// not fill, since it's meant to read as a line, not a solid mark.
export function HorizonSweep({ className = "" }: MotifProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 300"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
      className={className}
    >
      <line x1="0" y1="150" x2="600" y2="150" />
      <path d="M 120 150 A 180 180 0 0 1 480 150" />
    </svg>
  );
}
