/**
 * "GET LACED. STAY SHARP." with the logo's clipper cord laced through the letters.
 * The cord is one path. A mask cuts it out wherever a letter should sit in front of it.
 */
const CORD =
  "M2900 -260 C2300 -200 1500 -20 1060 62 C860 100 590 60 566 128 C546 192 820 176 1080 172 C1330 168 1590 150 1604 206 C1618 262 1330 236 1080 256 C860 274 640 268 560 330 C500 378 560 440 720 452 C900 466 1000 412 1160 420 C1340 430 1420 500 1330 540 C1220 588 900 500 640 510 C440 518 300 468 130 500 C-40 532 -500 640 -1300 600";

const text = {
  fontFamily: "var(--font-display)",
  fontWeight: 900,
  lengthAdjust: "spacingAndGlyphs" as const,
};

const Words = (p: React.SVGProps<SVGGElement>) => (
  <g {...p}>
    <text x="-8" y="302" fontSize="375" textLength="1600" {...text}>GET LACED.</text>
    <text x="-8" y="585" fontSize="324" textLength="1600" {...text}>STAY SHARP.</text>
  </g>
);

export function HeroTitle() {
  return (
    <h1>
      <span className="sr-only">Get Laced. Stay Sharp.</span>
      <svg viewBox="0 0 1600 592" className="block w-full overflow-visible" aria-hidden="true">
        <defs>
          <clipPath id="under">
            {/* The parts of the cord that run behind the letters. */}
            <rect x="585" y="138" width="985" height="64" />
            <rect x="680" y="385" width="470" height="90" />
            <rect x="100" y="470" width="560" height="80" />
          </clipPath>
          <mask id="weave" maskUnits="userSpaceOnUse" x="-1400" y="-400" width="4400" height="1400">
            <rect x="-1400" y="-400" width="4400" height="1400" fill="#fff" />
            <g clipPath="url(#under)">
              <Words fill="#000" stroke="#000" strokeWidth="5" />
            </g>
          </mask>
        </defs>
        <Words fill="#f5f5f3" />
        <g mask="url(#weave)" fill="none" strokeLinecap="round">
          <path d={CORD} pathLength={1} className="cord-draw" stroke="#0a0a0a" strokeWidth="25" />
          <path d={CORD} pathLength={1} className="cord-draw" stroke="#c6d0cd" strokeWidth="14" />
          <path d={CORD} pathLength={1} className="cord-draw" stroke="#fff" strokeOpacity=".75" strokeWidth="3" transform="translate(-1 -3)" />
        </g>
      </svg>
    </h1>
  );
}
