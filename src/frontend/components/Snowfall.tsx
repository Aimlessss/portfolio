import CometRider from "./CometRider";

// Negative delays start the scene with snow already in the air.
const flakes = Array.from({ length: 112 }, () => {
  const depth = Math.random();
  const duration = 28 - depth * 17;
  return {
    left: Math.random() * 100 + "%",
    width: 1.5 + depth * 3,
    opacity: 0.24 + depth * 0.55,
    animationDuration: duration + "s",
    animationDelay: -Math.random() * duration + "s",
  };
});

export default function Snowfall() {
  return (
    <>
      <div className="snowfall" aria-hidden="true">
        {flakes.map((style, index) => <span key={index} style={style} />)}
      </div>
      <CometRider />
      <div className="sleigh-flight" aria-hidden="true">
        <svg viewBox="0 0 230 68" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <g id="reindeer">
              <path d="M33 17l-9-9V2m1 8-7-2m14 7V5l4-4m-4 8-4-4"
                fill="none" stroke="#f1c485" strokeWidth="2.2" />
              <g stroke="#ab6741" strokeWidth="3.5" fill="none">
                <path className="hooves" d="M14 31L7 39H1m25-9 8 5 9-1" />
                <path d="M12 31l-1 9-6 5m19-14 4 9 8 3" />
              </g>
              <path fill="#ce8750" d="M8 26Q0 26 1 20l10 4Q17 21 24 23l5-7-6-3q4-4 10 0 7-1 8 5l6 1q2 8-10 6l-5 8q-7 7-21 2-6-3-3-9" />
              <path d="M30 33l6-9" stroke="#ffedcc" strokeWidth="4" />
              <path d="M26 21l9 6" stroke="#c42635" strokeWidth="3" />
              <circle cx="33" cy="28" r="2" fill="#ffdc67" />
              <circle cx="37" cy="17" r="1.4" fill="#271b22" />
              <circle cx="47" cy="20" r="2.7" fill="#ff4343" />
            </g>
          </defs>
          <path d="M65 36Q96 57 130 33Q162 45 194 26" fill="none" stroke="#f5c674" strokeWidth="1.4" />
          <use href="#reindeer" x="99" y="10" />
          <use href="#reindeer" x="163" y="3" />
          <g fill="#ffdc85">
            <path d="M4 21l1 4 4 1-4 1-1 4-1-4-3-1 3-1zm78 25 2 5 4 1-4 1-2 5-1-5-5-1 5-1z" />
            <circle cx="13" cy="47" r="1.6" /><circle cx="92" cy="29" r="1.3" />
          </g>
          <rect x="19" y="22" width="18" height="20" rx="2" fill="#29a981" />
          <path d="M28 22v16m-9-11h18" stroke="#ffda73" strokeWidth="3" />
          <path d="M33 45Q35 21 51 26L67 37 61 46" fill="#e83443" />
          <g className="santa-wave">
            <path d="M56 34l12-10" stroke="#e83443" strokeWidth="8" />
            <path d="M68 24l3-5" stroke="#fff" strokeWidth="8" />
          </g>
          <circle cx="49" cy="19" r="11" fill="#ffbc91" />
          <path d="M37 17Q26 2 31 14Q46-5 57 13" fill="#f33845" />
          <path d="M38 16Q45 11 57 14" stroke="white" strokeWidth="5" fill="none" />
          <circle cx="30" cy="14" r="3.6" fill="white" />
          <circle cx="54" cy="18" r="1.4" />
          <path d="M38 17Q31 33 54 35Q63 31 60 22Q46 26 43 17" fill="white" />
          <circle cx="59" cy="21" r="3" fill="#ff976e" />
          <path d="M20 60h48q12 0 10-7m-46 6v-6m28 6v-6" stroke="#ffce6a" strokeWidth="3" fill="none" />
          <path d="M13 32Q20 54 32 54h30q10 0 14-18Q50 45 33 34Z" fill="#cc2037" stroke="#ffcc68" strokeWidth="2.5" />
          <path d="M47 43l5 4-5 4-5-4z" fill="#ffdb82" />
        </svg>
      </div>
    </>
  );
}
