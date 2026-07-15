import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { setFilter, resetFilters, showToast } from "@/slices";
import { CATEGORICAL, FILTER_LABELS } from "@/lib/constants";
import { countActiveFilters, buildFilterChips, removeFilterChip } from "@/lib/utils";
import FilterPill from "./FilterPill";
import MetricsFilter from "./MetricsFilter";
import FilterChips from "./FilterChips";

/**
 * Filter bar component
 */
export default function FilterBar() {
  const dispatch = useAppDispatch();
  const options = useAppSelector((s) => s.dashboard.options);
  const filters = useAppSelector((s) => s.dashboard.filters);
  const activeCount = countActiveFilters(filters);

  const [pillsOpen, setPillsOpen] = useState(false); // mobile: show/hide the pills

  const set = (key, value) => dispatch(setFilter({ key, value }));
  const chips = buildFilterChips(filters, { includeSearch: true });

  const reset = () => {
    dispatch(resetFilters());
    dispatch(showToast({ message: "All filters reset", type: "info" }));
    setPillsOpen(false); // collapse the mobile filter panel
  };

  return (
    <div className="filterbar">
      <div className="filterbar-row">
        <span className="filterbar-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
        </span>

        {/* Mobile-only disclosure button for the pills */}
        <button
          className={`filterbar-toggle ${pillsOpen ? "open" : ""}`}
          onClick={() => setPillsOpen((o) => !o)}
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

        <div className={`filterbar-pills ${pillsOpen ? "open" : ""}`}>
          {CATEGORICAL.map(({ key }) => (
            <FilterPill
              key={key}
              label={FILTER_LABELS[key] || key}
              options={options[key] || []}
              selected={filters[key] || []}
              onChange={(vals) => set(key, vals)}
              onClose={() => setPillsOpen(false)}
            />
          ))}
          <MetricsFilter filters={filters} onSetFilter={set} />
        </div>

        {activeCount > 0 && (
          <button className="filterbar-clear" onClick={reset}>
            Clear all
          </button>
        )}
      </div>

      <FilterChips
        chips={chips}
        onRemove={(c) => removeFilterChip(filters, c, set)}
        className="filterbar-chips"
      />
    </div>
  );
}
