/**
 * Solidus's own version of the Remote IQ side pattern: the three books of the logo, stacked
 * up both edges as thin outlines, with a light travelling along a few of the spines.
 * Drawn on the outer thirds only, so nothing sits behind the text.
 */
const LEFT = Array.from({ length: 9 }, (_, i) => ({
  y: 90 + i * 98,
  x: [-70, -10, -96, -40, -120, -24, -84, -4, -60][i],
  flip: i % 2 === 1,
  lit: i === 1 || i === 4 || i === 7,
}));

/** One book: a round spine on one end, concave pages on the other (330 × 84). */
const BOOK = "M42 0H330C300 26 300 58 330 84H42A42 42 0 0 1 42 0Z";

function Stack({ mirror = false }: { mirror?: boolean }) {
  return (
    <g transform={mirror ? "translate(1440 0) scale(-1 1)" : undefined}>
      {LEFT.map((b, i) => (
        <g key={b.y} transform={`translate(${b.x} ${b.y})${b.flip ? " translate(330 0) scale(-1 1)" : ""}`}>
          <path d={BOOK} className={b.lit ? "bd-book bd-book--lit" : "bd-book"} />
          {b.lit && <path d={BOOK} pathLength={100} className="bd-pulse" style={{ animationDelay: `${-i * 1.4}s` }} />}
        </g>
      ))}
    </g>
  );
}

export function Backdrop({ card = false }: { card?: boolean }) {
  return (
    <div className={card ? "bd bd--card" : "bd"} aria-hidden="true">
      <svg viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMin slice">
        <Stack />
        <Stack mirror />
      </svg>
    </div>
  );
}
