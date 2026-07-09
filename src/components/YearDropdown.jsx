import { useEffect, useRef, useState } from "react";

/**
 * Small dropdown for year selection.
 */
export default function YearDropdown({ value, options, onChange, ariaLabel }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // Scroll the selected option into view when opening.
  useEffect(() => {
    if (open && listRef.current) {
      const sel = listRef.current.querySelector(".yd-opt.on");
      if (sel) sel.scrollIntoView({ block: "nearest" });
    }
  }, [open]);

  return (
    <div className={`yd ${open ? "open" : ""}`} ref={ref}>
      <button
        type="button"
        className="yd-btn"
        onClick={() => setOpen((o) => !o)}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {value}
        <svg className="yd-caret" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="yd-menu" role="listbox" ref={listRef}>
          {options.map((o) => (
            <button
              key={o}
              type="button"
              role="option"
              aria-selected={o === value}
              className={`yd-opt ${o === value ? "on" : ""}`}
              onClick={() => {
                onChange(o);
                setOpen(false);
              }}
            >
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
