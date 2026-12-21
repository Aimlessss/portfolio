export default function CometRider() {
  return (
    <div className="comet-flight" aria-hidden="true">
      <svg viewBox="0 0 188 68" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <linearGradient id="comet-tail">
            <stop stopColor="#bafffa" />
            <stop offset=".45" stopColor="#4ae2ea" stopOpacity=".6" />
            <stop offset="1" stopColor="#559bff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="moon-metal" x2="0" y2="1">
            <stop stopColor="#fff" />
            <stop offset=".65" stopColor="#d3e1ee" />
            <stop offset="1" stopColor="#7f98b8" />
          </linearGradient>
        </defs>
        <path fill="url(#comet-tail)" d="M64 52Q105 40 188 50Q115 48 70 60ZM71 56Q115 57 160 65Q110 62 71 59Z" />
        <g fill="#acfcff">
          <path d="M98 36l1 4 4 1-4 1-1 4-1-4-4-1 4-1zm34 15 1 3 3 1-3 1-1 3-1-3-3-1 3-1z" />
          <circle cx="111" cy="56" r="1.5" /><circle cx="148" cy="42" r="1" />
        </g>
        {/* Crescent deck and luminous underside */}
        <path d="M5 41Q30 64 85 47Q36 78 5 41" fill="url(#moon-metal)" />
        <path d="M19 54Q43 67 73 55" fill="none" stroke="#61e4ee" strokeWidth="2" />
        {/* Bent knees, boots and outstretched arms */}
        <g fill="none" strokeWidth="7">
          <path d="M45 38L30 42 33 54H27M45 38L54 47 66 53H60" stroke="#5274ac" />
          <path d="M37 28L26 34 12 32M40 28L57 32 72 27" stroke="#28c2be" />
          <path d="M32 54H27M65 53H60M12 32h-2M72 27h2" stroke="#f6ba55" strokeWidth="5" />
        </g>
        <path fill="#0b939f" stroke="#68f2e1" d="M29 26Q42 19 47 29L53 39 38 43Z" />
        <path fill="#ffac40" d="M32 23Q47 15 62 19T94 10Q81 26 60 24T36 29Z" />
        <circle cx="32" cy="16" r="12" fill="#83f5e2" />
        <rect x="20" y="11" width="19" height="12" rx="6" fill="#162849" />
        <path d="M25 15v3m7-3v3" stroke="#fff" strokeWidth="2" />
        <circle cx="42" cy="17" r="4" fill="#ffbd4c" />
      </svg>
    </div>
  );
}
