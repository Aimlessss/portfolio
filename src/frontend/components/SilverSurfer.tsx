// Black ink and white reflections, seen from behind as the board banks away.
export default function SilverSurfer() {
  return (
    <div className="surfer-track" aria-hidden="true">
      <svg className="surfer" viewBox="0 0 110 120" fill="white">
        <g className="speed-ink">
          <path d="M75 98l270 12-255-7zm-8 8 176 18-190-15zm9-26 147 7-138-3zM84 92l124 5-120-2zm-17-56 178 5-163-2z" />
          <path opacity=".55" d="M106 67h215l-207 2zm-12 42 245 27-242-24zm-8-56 183 3-176-1z" />
        </g>
        <g className="silver-board">
          <path d="M4 109C-1 99 93 82 106 89C116 99 13 120 4 109Z" />
          <path d="M10 113Q61 111 104 95Q68 112 10 113" fill="#aaa" />
        </g>
        <g stroke="#050505" strokeWidth="1" strokeLinejoin="round">
          <path fill="#060606" d="M43 54Q40 61 44 69L46 80 43 97 35 103Q34 106 49 104L54 82 55 66 63 79 66 96 64 101 73 99 71 84 69 74 64 54Z" />
          <path stroke="none" d="M43 59l4 12-1-11 5-3zm6 21-3 14 2-3 3-13zm10-19 8 16-2-12zm5 16q6 6 6 14l-3-2zm-10-9-2 10 2-3z" />
          <g className="surfer-torso">
            <path d="M48 20Q44 6 55 5Q65 5 61 18L60 22 71 26 64 43 62 54 44 57 43 45 34 28 48 22Z" />
            <path fill="#050505" d="M49 12Q55 6 60 10L61 17 57 23 61 26 55 31 48 24 51 22Z" />
            <path fill="#050505" d="M37 30l11 2 5 8 1-10 2 8 10-9-3 12-4 6 4-2 1 11-13 5-8-4 3-8-4-12 7 6-3-7zm22 10-3 10 5-13Z" />
            <path stroke="none" d="M48 27l5 4-10-2zm9 6 9-6-6 6zm-7 10 3 9-4-5zM60 9l-1 6 2-3z" />
            <g className="surfer-arm">
              <path d="M40 28Q32 22 30 35L26 46 21 56 19 63 24 62 25 57 32 49 36 40Q42 36 40 28Z" />
              <path fill="#080808" d="M35 30l-2 9-5 9 2 1-8 9-2 5 4-1 1-5 8-8 3-10 3-6Z" />
            </g>
            <path d="M65 26Q74 22 75 34L78 43 85 51 89 56 85 59 80 54 72 49 67 38 64 35Z" />
            <path fill="#080808" d="M65 30l6 5 4 10 10 9 2 4-4-2-11-7-5-10Z" />
          </g>
        </g>
      </svg>
    </div>
  );
}
