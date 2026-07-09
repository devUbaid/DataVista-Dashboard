import { useEffect, useRef, useState } from "react";

/**
 * Multi-select dropdown (like the "Topic" filter).
 */
export default function MultiSelect({
  label,
  options = [],
  selected = [],
  onChange,
  emptyNote,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const toggle = (value) => {
    const set = new Set(selected.map(String));
    const key = String(value);
    if (set.has(key)) set.delete(key);
    else set.add(key);
    onChange([...set]);
  };

  const remove = (value) => onChange(selected.filter((v) => String(v) !== String(value)));

  const filtered = options.filter((o) =>
    String(o).toLowerCase().includes(query.toLowerCase())
  );

  const noData = options.length === 0;

  return (
    <div className="filter-group" ref={ref}>
      <label>{label}</label>

      {noData ? (
        <div className="ms">
          <div className="ms-control" style={{ opacity: 0.6, cursor: "not-allowed" }}>
            <span className="ms-placeholder">No data available</span>
          </div>
          {emptyNote && <div className="filter-empty-note">{emptyNote}</div>}
        </div>
      ) : (
        <div className="ms">
          <div
            className={`ms-control ${open ? "open" : ""}`}
            onClick={() => setOpen((o) => !o)}
          >
            {selected.length === 0 && (
              <span className="ms-placeholder">All</span>
            )}
            {selected.map((v) => (
              <span key={v} className="ms-chip">
                {v}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    remove(v);
                  }}
                  aria-label={`Remove ${v}`}
                >
                  ×
                </button>
              </span>
            ))}
            <span className="ms-caret">▾</span>
          </div>

          {open && (
            <div className="ms-menu">
              <input
                className="ms-search"
                placeholder="Search…"
                value={query}
                autoFocus
                onChange={(e) => setQuery(e.target.value)}
              />
              {filtered.length === 0 && <div className="ms-none">No matches</div>}
              {filtered.map((o) => {
                const checked = selected.map(String).includes(String(o));
                return (
                  <label key={o} className="ms-option">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(o)}
                    />
                    <span>{String(o)}</span>
                  </label>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
