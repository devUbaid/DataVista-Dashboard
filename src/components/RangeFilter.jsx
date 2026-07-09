/**
 * Dual range slider component.
 */
export default function RangeFilter({ label, min, max, value, onChange }) {
  const [lo, hi] = value;

  const setLo = (v) => onChange([Math.min(Number(v), hi), hi]);
  const setHi = (v) => onChange([lo, Math.max(Number(v), lo)]);

  const pct = (v) => ((v - min) / (max - min)) * 100;

  const loZ = lo > (min + max) / 2 ? 5 : 4;

  return (
    <div className="filter-group">
      <div className="range-head">
        <label>{label}</label>
        <span className="range-badge">
          {lo} – {hi}
        </span>
      </div>

      <div className="dual-range">
        <div className="dr-track" />
        <div
          className="dr-fill"
          style={{ left: `${pct(lo)}%`, width: `${pct(hi) - pct(lo)}%` }}
        />
        <input
          type="range"
          className="dr-input"
          style={{ zIndex: loZ }}
          min={min}
          max={max}
          value={lo}
          onChange={(e) => setLo(e.target.value)}
          aria-label={`${label} minimum`}
        />
        <input
          type="range"
          className="dr-input"
          min={min}
          max={max}
          value={hi}
          onChange={(e) => setHi(e.target.value)}
          aria-label={`${label} maximum`}
        />
      </div>

      <div className="dr-bounds">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}
