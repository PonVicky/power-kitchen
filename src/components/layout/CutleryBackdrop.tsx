export function CutleryBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none text-on-surface"
    >
      {/* 1. Top-left: Small Skillet / Frying Pan */}
      <svg
        viewBox="0 0 120 200"
        fill="none"
        className="absolute -left-6 sm:-left-3 top-[3%] w-24 sm:w-28 h-auto -rotate-[20deg] text-primary opacity-[0.11] dark:text-on-surface dark:opacity-[0.08]"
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
      </svg>

      {/* 2. Upper-right: Small Chef's Knife */}
      <svg
        viewBox="0 0 80 220"
        fill="none"
        className="absolute -right-5 sm:-right-2 top-[15%] w-16 sm:w-20 h-auto rotate-[24deg] opacity-[0.1] dark:opacity-[0.08]"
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

      {/* 3. Mid-upper-left: Small Mixing Bowl */}
      <svg
        viewBox="0 0 160 110"
        fill="none"
        className="absolute -left-6 sm:-left-2 top-[30%] w-24 sm:w-32 h-auto rotate-[12deg] opacity-[0.1] dark:opacity-[0.08]"
      >
        <ellipse
          cx="80"
          cy="34"
          rx="62"
          ry="14"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M18 34 C20 76 46 92 80 92 C114 92 140 76 142 34"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="M56 92 H104" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      {/* 4. Mid-right: Small Stockpot */}
      <svg
        viewBox="0 0 160 140"
        fill="none"
        className="hidden sm:block absolute -right-6 sm:-right-3 top-[45%] w-24 sm:w-28 h-auto -rotate-[14deg] text-primary opacity-[0.1] dark:text-on-surface dark:opacity-[0.08]"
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

      {/* 5. Mid-lower-left: Small Minimal Fork */}
      <svg
        viewBox="0 0 80 220"
        fill="none"
        className="absolute -left-4 sm:-left-1 top-[61%] w-16 sm:w-20 h-auto -rotate-[22deg] opacity-[0.1] dark:opacity-[0.08]"
      >
        <path
          d="M28 18 V66 M36 18 V66 M44 18 V66 M52 18 V66"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M28 65 C28 80 36 86 36 96 L35 198 C35 204 45 204 45 198 L44 96 C44 86 52 80 52 65"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>

      {/* 6. Lower-right: Small Wire Whisk */}
      <svg
        viewBox="0 0 90 220"
        fill="none"
        className="absolute -right-5 sm:-right-2 top-[76%] w-16 sm:w-20 h-auto rotate-[20deg] opacity-[0.1] dark:opacity-[0.08]"
      >
        <path
          d="M45 112 C20 88 18 38 45 16 C72 38 70 88 45 112 Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M45 112 C32 86 32 42 45 16 C58 42 58 86 45 112 Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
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
      </svg>

      {/* 7. Bottom-left: Small Tasting Spoon */}
      <svg
        viewBox="0 0 80 220"
        fill="none"
        className="hidden sm:block absolute -left-4 sm:-left-1 top-[89%] w-16 sm:w-20 h-auto rotate-[18deg] text-primary opacity-[0.1] dark:text-on-surface dark:opacity-[0.08]"
      >
        <ellipse
          cx="40"
          cy="48"
          rx="18"
          ry="30"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M36 78 L35 198 C35 204 45 204 45 198 L44 78"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    </div>
  );
}
