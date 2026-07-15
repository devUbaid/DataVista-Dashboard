import { useEffect, useRef, useState } from "react";
import { useAppSelector } from "@/hooks/redux";
import { CATEGORICAL, FILTER_LABELS } from "@/lib/constants";
import { countActiveFilters, buildFilterChips, removeFilterChip } from "@/lib/utils";
import FilterPill from "./FilterPill";
import MetricsFilter from "./MetricsFilter";
import FilterChips from "./FilterChips";

/**
 * Records filter panel: a row of filter "pills" (each a searchable popover),
 * a Metrics popover for the numeric ranges, and a chip row showing every active
 * filter value (individually removable) with a Clear-all.
 */
export default function RecordsFilter({ filters, onSetFilter, onReset }) {
  const options = useAppSelector((s) => s.dashboard.options);
  const activeCount = countActiveFilters(filters);

  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  // Close the whole panel on outside click.
  useEffect(() => {
    const onClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const chips = buildFilterChips(filters);

  const removeChip = (chip) => {
    removeFilterChip(filters, chip, onSetFilter);
    setOpen(false); // collapse the panel after clearing an option
  };

  return (
    <div className="rfilter" ref={rootRef}>
      <button
        className={`rfilter-toggle ${open ? "open" : ""}`}
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
        Filters
        {activeCount > 0 && <span className="fpill-count">{activeCount}</span>}
        <svg className="fpill-caret" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="rfilter-panel">
          <div className="rfilter-panel-head">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            <span>Filter Records</span>
            {(activeCount > 0 || filters.q) && (
              <button
                className="rfilter-clear"
                onClick={() => {
                  onReset();
                  setOpen(false);
                }}
              >
                Clear all
              </button>
            )}
          </div>

          <div className="rfilter-fields">
            {CATEGORICAL.map(({ key }) => (
              <FilterPill
                key={key}
                label={FILTER_LABELS[key] || key}
                options={options[key] || []}
                selected={filters[key] || []}
                onChange={(vals) => onSetFilter(key, vals)}
                onClear={() => setOpen(false)}
              />
            ))}
            <MetricsFilter filters={filters} onSetFilter={onSetFilter} />
          </div>

          <FilterChips chips={chips} onRemove={removeChip} className="rfilter-chips" />
        </div>
      )}
    </div>
  );
}
