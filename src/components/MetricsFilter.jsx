import { useEffect, useRef, useState } from "react";
import { METRICS, METRIC_BOUNDS } from "@/lib/constants";
import { cap, isRangeActive } from "@/lib/utils";
import RangeFilter from "./RangeFilter";

/**
 * Numeric metric filters.
 */
export default function MetricsFilter({ filters, onSetFilter }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const active = METRICS.filter((m) => isRangeActive(filters, m)).length;

  return (
    <div className="fpill" ref={ref}>
      <button
        type="button"
        className={`fpill-btn ${active ? "active" : ""} ${open ? "open" : ""}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span>Metrics</span>
        {active > 0 && <span className="fpill-count">{active}</span>}
        <svg className="fpill-caret" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div className="fpill-menu fpill-menu--wide">
          {METRICS.map((m) => (
            <RangeFilter
              key={m}
              label={cap(m)}
              min={METRIC_BOUNDS[m][0]}
              max={METRIC_BOUNDS[m][1]}
              value={filters[m]}
              onChange={(v) => onSetFilter(m, v)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
