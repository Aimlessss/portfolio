// Each pose shares the flight clock. Interpolate the ink and highlights
// together so they follow the knees while both feet stay on the board.
const cycle = {
  dur: "28s",
  repeatCount: "indefinite",
  keyTimes: "0;0.06;0.11;0.145;0.18;0.213;0.25;1",
};

function angles(degrees: number[], x: number, y: number) {
  return degrees.map(angle => `${angle} ${x} ${y}`).join(";");
}

const glide = {
  legs: "M45 60Q35 64 24 74L31 99 22 105 38 104 35 80 51 74 60 85 78 95 74 99 88 96 84 91 69 79 62 59Z",
  light: "M46 62L25 74 33 77 31 74 48 68ZM26 77L31 93 31 80ZM60 65L67 80 81 91 63 83Z",
};
const carve = {
  legs: "M46 67Q31 66 18 76L31 99 22 105 38 104 31 82 51 80 58 91 78 95 74 99 88 96 84 91 67 84 65 66Z",
  light: "M46 68L19 76 28 80 26 76 48 73ZM21 79L31 94 27 82ZM62 70L65 85 81 91 60 89Z",
};
const tuck = {
  legs: "M47 72Q29 69 15 79L31 99 22 105 38 104 29 84 51 84 56 93 78 95 74 99 88 96 84 91 65 86 66 71Z",
  light: "M48 73L16 79 25 82 23 79 48 78ZM18 82L31 96 24 84ZM63 74L63 87 81 91 58 91Z",
};
const poses = [carve, carve, glide, carve, glide, tuck, carve, carve];
const legPoses = poses.map(pose => pose.legs).join(";");
const reflections = poses.map(pose => pose.light).join(";");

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
          {/* Fixed feet, with the knees folding forward as the hips drop. */}
          <path fill="#050505" stroke="#eee" strokeWidth="1.2"
            d="M45 62Q35 64 24 74L31 99 22 105 38 104 35 80 51 74 60 85 78 95 74 99 88 96 84 91 69 79 62 60Z">
            <animate attributeName="d" {...cycle} values={legPoses} />
          </path>
          <path stroke="none" d="M46 63L25 74 33 77 31 74 48 68ZM26 77L31 93 31 80ZM60 65L67 80 81 91 63 83Z">
            <animate attributeName="d" {...cycle} values={reflections} />
          </path>
          <g>
            <animateTransform attributeName="transform" type="translate" {...cycle}
              values="1 16;1 16;-2 8;2 14;0 6;3 19;1 13;1 13" />
            <g>
              <animateTransform attributeName="transform" type="rotate" {...cycle}
                values={angles([-43,-43,-24,-37,-18,-54,-45,-45], 54, 55)} />
                <path d="M48 20Q44 6 55 5Q65 5 61 18L60 22 71 26 64 43 62 54 44 57 43 45 34 28 48 22Z" />
                <path fill="#050505" d="M49 12Q55 6 60 10L61 17 57 23 61 26 55 31 48 24 51 22Z" />
                <path fill="#050505" d="M37 30l11 2 5 8 1-10 2 8 10-9-3 12-4 6 4-2 1 11-13 5-8-4 3-8-4-12 7 6-3-7zm22 10-3 10 5-13Z" />
                <path stroke="none" d="M48 27l5 4-10-2zm9 6 9-6-6 6zm-7 10 3 9-4-5zM60 9l-1 6 2-3z" />
                <g>
                  <animateTransform attributeName="transform" type="rotate" {...cycle}
                    values={angles([76,76,53,66,45,94,82,82], 36, 30)} />
                  <path d="M40 28Q32 22 30 35L26 46 21 56 19 63 24 62 25 57 32 49 36 40Q42 36 40 28Z" />
                  <path fill="#080808" d="M35 30l-2 9-5 9 2 1-8 9-2 5 4-1 1-5 8-8 3-10 3-6Z" />
                </g>
                <g>
                  <animateTransform attributeName="transform" type="rotate" {...cycle}
                    values={angles([-5,-5,-18,-9,-22,7,-1,-1], 69, 30)} />
                  <path d="M65 26Q74 22 75 34L78 43 85 51 89 56 85 59 80 54 72 49 67 38 64 35Z" />
                  <path fill="#080808" d="M65 30l6 5 4 10 10 9 2 4-4-2-11-7-5-10Z" />
                </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
