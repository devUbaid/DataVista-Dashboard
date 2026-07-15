import { useEffect, useRef, useState } from "react";

/**
 *  Filter pill component.
 */
export default function FilterPill({ label, options = [], selected = [], onChange, onClose, onClear }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const toggle = (v) => {
    const set = new Set(selected.map(String));
    const k = String(v);
    if (set.has(k)) set.delete(k);
    else set.add(k);
    onChange([...set]);
    setOpen(false); // close the popover as soon as a value is picked
    onClose?.(); // and collapse the whole filter panel
  };

  const filtered = options.filter((o) =>
    String(o).toLowerCase().includes(query.toLowerCase())
  );
  const count = selected.length;
  const disabled = options.length === 0;

  return (
    <div className="fpill" ref={ref}>
      <button
        type="button"
        className={`fpill-btn ${count ? "active" : ""} ${open ? "open" : ""}`}
        onClick={() => !disabled && setOpen((o) => !o)}
        disabled={disabled}
      >
        <span>{label}</span>
        {count > 0 && <span className="fpill-count">{count}</span>}
        <svg className="fpill-caret" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="fpill-menu">
          <input
            className="fpill-search"
            placeholder="Search…"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="fpill-list">
            {filtered.length === 0 && <div className="fpill-none">No matches</div>}
            {filtered.map((o) => {
              const checked = selected.map(String).includes(String(o));
              return (
                <label key={o} className="fpill-opt">
                  <input type="checkbox" checked={checked} onChange={() => toggle(o)} />
                  <span>{String(o)}</span>
                </label>
              );
            })}
          </div>
          {count > 0 && (
            <button
              className="fpill-clear"
              onClick={() => {
                onChange([]);
                setOpen(false);
                onClose?.(); // dashboard: collapse on any pill action
                onClear?.(); // records: collapse only on a clear
              }}
            >
              Clear {label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
