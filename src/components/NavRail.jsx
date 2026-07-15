import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { showToast, toggleRail } from "@/slices";
import Logo from "./Logo";

/**
 * Slim, collapsible left navigation rail (enterprise pattern: nav on the left,
 * filters on top). Collapsed shows icons only; expanded reveals labels + the
 * wordmark. Items with a `to` route to a real page (active follows the URL);
 * the rest toast "coming soon".
 */
const svg = (children) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const ICONS = {
  dashboard: svg(
    <>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </>
  ),
  reports: svg(
    <>
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </>
  ),
  map: svg(
    <>
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
      <line x1="8" y1="2" x2="8" y2="18" />
      <line x1="16" y1="6" x2="16" y2="22" />
    </>
  ),
  records: svg(
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="3" y1="15" x2="21" y2="15" />
      <line x1="12" y1="9" x2="12" y2="21" />
    </>
  ),
  settings: svg(
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </>
  ),
};

const NAV = [
  { key: "dashboard", label: "Dashboard", icon: ICONS.dashboard, to: "/" },
  { key: "reports", label: "Reports", icon: ICONS.reports },
  { key: "map", label: "Geography", icon: ICONS.map },
  { key: "records", label: "Records", icon: ICONS.records, to: "/records" },
];

export default function NavRail() {
  const dispatch = useAppDispatch();
  const expanded = useAppSelector((s) => s.ui.railExpanded);
  const toggle = () => dispatch(toggleRail());

  const soon = (label) =>
    dispatch(showToast({ message: `${label} — coming soon`, type: "info" }));

  const NavButton = ({ item, onClick }) => (
    <button
      className="nav-rail-btn"
      title={!expanded ? item.label : undefined}
      onClick={onClick}
    >
      <span className="nav-rail-ico">{item.icon}</span>
      <span className="nav-rail-label">{item.label}</span>
    </button>
  );

  return (
    <aside className={`nav-rail ${expanded ? "expanded" : ""}`}>
      <div className="nav-rail-head">
        <div className="nav-rail-logo" title="DataVista">
          <Logo />
        </div>
        <span className="nav-rail-brand">DataVista</span>
      </div>

      <nav className="nav-rail-items">
        {NAV.map((it) =>
          it.to ? (
            <NavLink
              key={it.key}
              to={it.to}
              end={it.to === "/"}
              className={({ isActive }) =>
                `nav-rail-btn ${isActive ? "active" : ""}`
              }
              title={!expanded ? it.label : undefined}
            >
              <span className="nav-rail-ico">{it.icon}</span>
              <span className="nav-rail-label">{it.label}</span>
            </NavLink>
          ) : (
            <NavButton key={it.key} item={it} onClick={() => soon(it.label)} />
          )
        )}
      </nav>

      <div className="nav-rail-foot">
        <NavButton
          item={{ label: "Settings", icon: ICONS.settings }}
          onClick={() => soon("Settings")}
        />
        <button
          className="nav-rail-btn nav-rail-collapse"
          onClick={toggle}
          title={expanded ? "Collapse" : "Expand"}
          aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
        >
          <span className="nav-rail-ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </span>
        </button>
      </div>
    </aside>
  );
}
