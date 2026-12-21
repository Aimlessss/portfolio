import { useState } from "react";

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
  const [enabled, setEnabled] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  return (
    <>
      {enabled && (
        <div className="snowfall" aria-hidden="true">
          {flakes.map((style, index) => <span key={index} style={style} />)}
        </div>
      )}
      <button
        className="snow-toggle"
        type="button"
        aria-label="Snowfall"
        aria-pressed={enabled}
        title={enabled ? "Turn snow off" : "Turn snow on"}
        onClick={() => setEnabled(!enabled)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none"
          stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          {[0, 60, 120, 180, 240, 300].map(angle => (
            <path key={angle} transform={`rotate(${angle} 12 12)`} d="M12 12V2M9 4l3 3 3-3" />
          ))}
        </svg>
      </button>
    </>
  );
}
