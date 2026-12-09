import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

export function CutleryBackdrop() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const smoothScrollY = useSpring(scrollY, {
    stiffness: 110,
    damping: 22,
    mass: 0.3,
  });

  // 3 smooth depth layers calibrated to land across top, mid, and lower open sections
  const layerFastUpY = useTransform(smoothScrollY, (y) => -y * 0.16);
  const layerMidLagY = useTransform(smoothScrollY, (y) => y * 0.2);
  const layerDeepHoverY = useTransform(smoothScrollY, (y) => y * 0.3);

  // Starting tilt angles preserved + subtle live scroll rotation
  const panRotate = useTransform(smoothScrollY, (y) => -45 - y * 0.006);
  const bowlRotate = useTransform(smoothScrollY, (y) => 14 + y * 0.005);
  const whiskRotate = useTransform(smoothScrollY, (y) => 22 + y * 0.005);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none text-on-surface"
    >
      {/* ── LAYER A: Moves Faster Upward (-0.16x) ── */}
      <motion.div
        style={{ y: shouldReduceMotion ? 0 : layerFastUpY }}
        className="absolute inset-0"
      >
        {/* Top-Right (Hero): Commercial Gas Range with Oven */}
        <svg
          viewBox="0 0 180 210"
          fill="none"
          className="absolute -right-5 sm:right-[1%] top-[8%] w-24 sm:w-32 h-auto -rotate-[8deg] opacity-[0.12] dark:opacity-[0.1]"
        >
          <rect x="26" y="20" width="128" height="4" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <rect
            x="30"
            y="24"
            width="120"
            height="42"
            rx="2"
            fill="currentColor"
            fillOpacity="0.06"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M44 72 H64 M80 72 H100 M116 72 H136" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="28" y="75" width="124" height="7" rx="1.5" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.6" />
          <rect
            x="32"
            y="82"
            width="116"
            height="92"
            rx="4"
            fill="currentColor"
            fillOpacity="0.07"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect x="38" y="88" width="104" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          {[48, 63, 78, 102, 117, 132].map((cx) => (
            <circle key={cx} cx={cx} cy="96" r="3" stroke="currentColor" strokeWidth="1.4" />
          ))}
          <rect x="42" y="110" width="96" height="36" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <line x1="66" y1="115" x2="114" y2="115" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="54" y="121" width="72" height="19" rx="1.5" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.3" />
          <rect x="42" y="151" width="96" height="17" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
          <line x1="74" y1="159.5" x2="106" y2="159.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <rect x="40" y="174" width="12" height="18" stroke="currentColor" strokeWidth="1.6" />
          <rect x="128" y="174" width="12" height="18" stroke="currentColor" strokeWidth="1.6" />
          <rect x="37" y="192" width="18" height="4" rx="1.5" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.4" />
          <rect x="125" y="192" width="18" height="4" rx="1.5" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.4" />
        </svg>

        {/* Top-Center-Left (Hero): Mixing Bowl */}
        <motion.svg
          viewBox="0 0 160 110"
          fill="none"
          style={{ rotate: shouldReduceMotion ? 14 : bowlRotate }}
          className="absolute left-[22%] top-[16%] w-24 sm:w-28 h-auto opacity-[0.12] dark:opacity-[0.1]"
        >
          <ellipse
            cx="80"
            cy="34"
            rx="62"
            ry="14"
            fill="currentColor"
            fillOpacity="0.07"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M18 34 C20 76 46 92 80 92 C114 92 140 76 142 34"
            fill="currentColor"
            fillOpacity="0.09"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M56 92 H104" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </motion.svg>

        {/* Mid-Center (Why Choose Us): Commercial SS Prep Worktable */}
        <svg
          viewBox="0 0 170 140"
          fill="none"
          className="hidden sm:block absolute left-[46%] top-[48%] w-24 sm:w-28 h-auto -rotate-[9deg] opacity-[0.12] dark:opacity-[0.1]"
        >
          <path d="M22 28 V40 H148" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect
            x="22"
            y="40"
            width="126"
            height="10"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect x="28" y="50" width="8" height="70" stroke="currentColor" strokeWidth="1.6" />
          <rect x="134" y="50" width="8" height="70" stroke="currentColor" strokeWidth="1.6" />
          <rect
            x="36"
            y="92"
            width="98"
            height="7"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        {/* Mid-Left (Why Choose Us): Square Commercial Gas Tandoor */}
        <svg
          viewBox="0 0 150 160"
          fill="none"
          className="hidden sm:block absolute -left-3 sm:left-[2%] top-[54%] w-24 sm:w-28 h-auto rotate-[11deg] text-primary opacity-[0.12] dark:text-on-surface dark:opacity-[0.1]"
        >
          <polygon
            points="24,42 54,24 126,24 96,42"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <ellipse cx="75" cy="33" rx="22" ry="6.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="24" y="42" width="72" height="92" rx="2" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.7" />
          <polygon
            points="96,42 126,24 126,116 96,134"
            fill="currentColor"
            fillOpacity="0.09"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="108" r="5" stroke="currentColor" strokeWidth="1.4" />
          <rect x="30" y="134" width="8" height="12" stroke="currentColor" strokeWidth="1.5" />
          <rect x="82" y="134" width="8" height="12" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        {/* Lower-Center-Left (Reviews Section — rises up into view): 3-Deck Bakery Oven */}
        <svg
          viewBox="0 0 170 190"
          fill="none"
          className="hidden sm:block absolute left-[24%] top-[85%] w-24 sm:w-28 h-auto rotate-[8deg] text-primary opacity-[0.13] dark:text-on-surface dark:opacity-[0.1]"
        >
          <rect
            x="26"
            y="18"
            width="118"
            height="142"
            rx="4"
            fill="currentColor"
            fillOpacity="0.07"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          {[28, 72, 116].map((y) => (
            <g key={y}>
              <rect x="36" y={y} width="76" height="34" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <rect
                x="44"
                y={y + 7}
                width="60"
                height="16"
                rx="1.5"
                fill="currentColor"
                fillOpacity="0.09"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <line x1="56" y1={y + 28} x2="92" y2={y + 28} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="128" cy={y + 11} r="3" stroke="currentColor" strokeWidth="1.3" />
              <circle cx="128" cy={y + 23} r="3" stroke="currentColor" strokeWidth="1.3" />
            </g>
          ))}
          <rect x="34" y="160" width="10" height="16" stroke="currentColor" strokeWidth="1.6" />
          <rect x="126" y="160" width="10" height="16" stroke="currentColor" strokeWidth="1.6" />
        </svg>

        {/* Lower-Center-Right (Reviews Section — rises up into view): Fork & Spoon Pair */}
        <svg
          viewBox="0 0 130 220"
          fill="none"
          className="hidden sm:block absolute left-[64%] top-[87%] w-20 sm:w-24 h-auto rotate-[16deg] opacity-[0.13] dark:opacity-[0.1]"
        >
          <path d="M32 20 V64 M40 20 V64 M48 20 V64 M56 20 V64" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path
            d="M32 63 C32 78 40 84 40 94 L39 196 C39 202 49 202 49 196 L48 94 C48 84 56 78 56 63"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <ellipse cx="94" cy="48" rx="17" ry="28" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M90 76 L89 196 C89 202 99 202 99 196 L98 76"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      </motion.div>

      {/* ── LAYER B: Mid-Depth Parallax (+0.20x Lag Behind Scroll) ── */}
      <motion.div
        style={{ y: shouldReduceMotion ? 0 : layerMidLagY }}
        className="absolute inset-0"
      >
        {/* Top-Left (Hero): 45° Tilted Skillet / Frying Pan */}
        <motion.svg
          viewBox="0 0 120 200"
          fill="none"
          style={{ rotate: shouldReduceMotion ? -45 : panRotate }}
          className="absolute -left-2 sm:left-[2%] top-[3%] w-24 sm:w-28 h-auto text-primary opacity-[0.13] dark:text-on-surface dark:opacity-[0.11]"
        >
          <circle
            cx="60"
            cy="64"
            r="42"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="60" cy="64" r="32" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" />
          <path
            d="M54 106 L53 180 C53 186 67 186 67 180 L66 106"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="60" cy="174" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        </motion.svg>

        {/* Mid-Center-Left (Why Choose Us): Custom Food Cart / Stall */}
        <svg
          viewBox="0 0 190 160"
          fill="none"
          className="hidden md:block absolute left-[24%] top-[38%] w-28 sm:w-32 h-auto -rotate-[7deg] opacity-[0.12] dark:opacity-[0.1]"
        >
          <path d="M24 34 L34 20 H156 L166 34 Z" fill="currentColor" fillOpacity="0.07" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <line x1="34" y1="34" x2="34" y2="78" stroke="currentColor" strokeWidth="1.6" />
          <line x1="156" y1="34" x2="156" y2="78" stroke="currentColor" strokeWidth="1.6" />
          <line x1="34" y1="54" x2="156" y2="54" stroke="currentColor" strokeWidth="1.4" />
          <rect x="28" y="78" width="134" height="50" rx="2" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.8" />
          <line x1="95" y1="78" x2="95" y2="128" stroke="currentColor" strokeWidth="1.3" />
          <path d="M162 84 H176 V98" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="48" cy="138" r="10" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="48" cy="138" r="3" fill="currentColor" fillOpacity="0.3" />
          <circle cx="142" cy="138" r="10" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="142" cy="138" r="3" fill="currentColor" fillOpacity="0.3" />
        </svg>

        {/* Mid-Right (Why Choose Us): 3-Tier Glass Display Counter */}
        <svg
          viewBox="0 0 180 150"
          fill="none"
          className="hidden sm:block absolute -right-4 sm:right-[1%] top-[39%] w-28 sm:w-32 h-auto rotate-[9deg] text-primary opacity-[0.12] dark:text-on-surface dark:opacity-[0.1]"
        >
          <path
            d="M32 24 H136 L148 92 H24 Z"
            fill="currentColor"
            fillOpacity="0.06"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="36" y1="46" x2="136" y2="46" stroke="currentColor" strokeWidth="1.4" />
          <line x1="31" y1="68" x2="142" y2="68" stroke="currentColor" strokeWidth="1.4" />
          <rect
            x="24"
            y="92"
            width="124"
            height="38"
            rx="2"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <line x1="40" y1="104" x2="40" y2="120" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="48" y1="104" x2="48" y2="120" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="56" y1="104" x2="56" y2="120" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="38" cy="136" r="5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="134" cy="136" r="5" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        {/* Lower-Center (drifts down into Reviews Section): Small Chef's Knife */}
        <svg
          viewBox="0 0 80 220"
          fill="none"
          className="absolute left-[48%] top-[63%] w-16 sm:w-20 h-auto -rotate-[24deg] opacity-[0.12] dark:opacity-[0.1]"
        >
          <path
            d="M30 16 C48 42 54 88 52 132 L30 132 Z"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M34 132 H48 L49 198 C49 204 33 204 33 198 Z"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      </motion.div>

      {/* ── LAYER C: Deep Hover Parallax (+0.30x) ── */}
      <motion.div
        style={{ y: shouldReduceMotion ? 0 : layerDeepHoverY }}
        className="absolute inset-0"
      >
        {/* Top-Center (Hero): Soup Ladle */}
        <svg
          viewBox="0 0 110 230"
          fill="none"
          className="hidden sm:block absolute left-[46%] top-[6%] w-18 sm:w-22 h-auto rotate-[20deg] opacity-[0.11] dark:opacity-[0.09]"
        >
          <path
            d="M50 20 C50 12 60 12 60 20 L62 152 C62 172 86 176 86 196 C86 212 72 222 55 222 C38 222 24 212 24 196 C24 180 39 173 50 172 Z"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <ellipse cx="55" cy="196" rx="22" ry="11" stroke="currentColor" strokeWidth="1.4" />
        </svg>

        {/* Mid-Center-Right (drifts into Why Choose Us): Slotted Spatula / Turner */}
        <svg
          viewBox="0 0 120 240"
          fill="none"
          className="hidden sm:block absolute left-[68%] top-[34%] w-20 sm:w-24 h-auto -rotate-[24deg] text-primary opacity-[0.11] dark:text-on-surface dark:opacity-[0.09]"
        >
          <path
            d="M30 22 H90 L94 102 C94 109 88 114 81 114 H39 C32 114 26 109 26 102 Z"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="44" y1="38" x2="44" y2="96" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="60" y1="38" x2="60" y2="96" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="76" y1="38" x2="76" y2="96" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M55 114 L53 218 C53 224 67 224 67 218 L65 114"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>

        {/* Lower-Right (drifts down into Reviews Section): Stockpot */}
        <svg
          viewBox="0 0 160 140"
          fill="none"
          className="hidden sm:block absolute -right-4 sm:right-[2%] top-[59%] w-24 sm:w-28 h-auto -rotate-[14deg] opacity-[0.12] dark:opacity-[0.1]"
        >
          <rect
            x="32"
            y="46"
            width="96"
            height="74"
            rx="8"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M26 46 H134" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M40 46 C46 32 114 32 120 46" stroke="currentColor" strokeWidth="1.6" />
          <path d="M72 34 V26 H88 V34" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M32 64 H18 C14 64 14 78 18 78 H32" stroke="currentColor" strokeWidth="1.6" />
          <path d="M128 64 H142 C146 64 146 78 142 78 H128" stroke="currentColor" strokeWidth="1.6" />
        </svg>

        {/* Lower-Left (drifts down into Reviews Section): Wire Whisk */}
        <motion.svg
          viewBox="0 0 90 220"
          fill="none"
          style={{ rotate: shouldReduceMotion ? 22 : whiskRotate }}
          className="absolute left-[4%] top-[61%] w-16 sm:w-20 h-auto text-primary opacity-[0.12] dark:text-on-surface dark:opacity-[0.1]"
        >
          <path d="M45 112 C20 88 18 38 45 16 C72 38 70 88 45 112 Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M45 112 C32 86 32 42 45 16 C58 42 58 86 45 112 Z" stroke="currentColor" strokeWidth="1.4" />
          <rect
            x="39"
            y="112"
            width="12"
            height="84"
            rx="6"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
}
