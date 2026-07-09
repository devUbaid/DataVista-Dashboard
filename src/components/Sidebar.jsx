import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import MultiSelect from "./MultiSelect";
import RangeFilter from "./RangeFilter";
import { CATEGORICAL, METRIC_BOUNDS } from "@/lib/constants";
import { countActiveFilters } from "@/lib/utils";
import {
  setFilter,
  resetFilters,
  closeSidebar,
  showToast,
} from "@/slices";

/**
 * Sidebar component.
 */
export default function Sidebar() {
  const dispatch = useAppDispatch();
  const options = useAppSelector((s) => s.dashboard.options);
  const filters = useAppSelector((s) => s.dashboard.filters);
  const open = useAppSelector((s) => s.ui.sidebarOpen);

  const activeCount = countActiveFilters(filters);

  const handleReset = () => {
    dispatch(resetFilters());
    dispatch(showToast({ message: "All filters reset", type: "info" }));
  };

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="sidebar-header">
        <div className="brand">
          <div className="logo">B</div>
          <div className="name">Blackcoffer</div>
          <button
            className="sidebar-close"
            onClick={() => dispatch(closeSidebar())}
            aria-label="Close filters"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <div className="sidebar-body">
        <div className="filters-head">
          <h3>
            Filters
            {activeCount > 0 && <span className="active-badge">{activeCount}</span>}
          </h3>
          <button className="btn-reset" onClick={handleReset}>
            Reset all
          </button>
        </div>

        {CATEGORICAL.map(({ key, label, emptyNote }) => (
          <MultiSelect
            key={key}
            label={label}
            options={options[key] || []}
            selected={filters[key] || []}
            onChange={(vals) => dispatch(setFilter({ key, value: vals }))}
            emptyNote={emptyNote}
          />
        ))}

        <RangeFilter
          label="Intensity"
          min={METRIC_BOUNDS.intensity[0]}
          max={METRIC_BOUNDS.intensity[1]}
          value={filters.intensity}
          onChange={(v) => dispatch(setFilter({ key: "intensity", value: v }))}
        />
        <RangeFilter
          label="Likelihood"
          min={METRIC_BOUNDS.likelihood[0]}
          max={METRIC_BOUNDS.likelihood[1]}
          value={filters.likelihood}
          onChange={(v) => dispatch(setFilter({ key: "likelihood", value: v }))}
        />
        <RangeFilter
          label="Relevance"
          min={METRIC_BOUNDS.relevance[0]}
          max={METRIC_BOUNDS.relevance[1]}
          value={filters.relevance}
          onChange={(v) => dispatch(setFilter({ key: "relevance", value: v }))}
        />
      </div>
    </aside>
  );
}
