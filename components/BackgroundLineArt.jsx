/**
 * Subtle architectural SVG vector line-art fixed behind the #151312 canvas.
 * Matches the flowing stroke language of the action/service cards without boxes or grids.
 */
export default function BackgroundLineArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {/* Top-right sweeping architectural wave */}
        <path
          d="M 880 -40 C 1020 120, 1180 40, 1320 190 C 1390 265, 1430 220, 1500 280"
          stroke="rgba(255, 255, 255, 0.035)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 940 -20 C 1090 155, 1210 95, 1345 250 C 1410 325, 1455 290, 1510 340"
          stroke="rgba(156, 226, 49, 0.055)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* Mid-canvas flowing ribbon */}
        <path
          d="M -80 540 C 180 420, 340 620, 620 490 C 860 380, 1080 540, 1500 410"
          stroke="rgba(255, 255, 255, 0.028)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Bottom-left contour curve */}
        <path
          d="M -60 760 C 140 690, 260 830, 480 740 C 640 675, 760 770, 960 720"
          stroke="rgba(255, 255, 255, 0.032)"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
        <path
          d="M -40 835 C 120 775, 240 885, 430 815 C 560 765, 690 835, 860 795"
          stroke="rgba(156, 226, 49, 0.045)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Bottom-right subtle orbital arc */}
        <path
          d="M 1060 940 C 1140 780, 1310 730, 1490 790"
          stroke="rgba(255, 255, 255, 0.03)"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
