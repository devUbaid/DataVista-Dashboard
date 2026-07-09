import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { openSearch, openSidebar, toggleTheme } from "@/slices";

/**
 * Top navbar — contains navigation controls.
 */
export default function Navbar() {
  const dispatch = useAppDispatch();
  const search = useAppSelector((s) => s.dashboard.filters.q);
  const theme = useAppSelector((s) => s.ui.theme);
  const [avatarOk, setAvatarOk] = useState(true);

  return (
    <div className="navbar">
      <button
        className="nav-hamburger"
        onClick={() => dispatch(openSidebar())}
        aria-label="Open filters"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      <button
        className="nav-search"
        onClick={() => dispatch(openSearch())}
        aria-label="Open search"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <span className={`nav-search-text ${search ? "has-value" : ""}`}>
          {search ? `“${search}”` : "Search insights, topics, countries…"}
        </span>
        <kbd>⌘K</kbd>
      </button>

      <div className="nav-actions">
        <button
          className="nav-icon nav-theme"
          onClick={() => dispatch(toggleTheme())}
          title={theme === "dark" ? "Switch to light" : "Switch to dark"}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>

        <button className="nav-icon nav-icon--optional" title="Apps" aria-label="Apps">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
        </button>

        <button className="nav-icon nav-icon--optional" title="Notifications" aria-label="Notifications">
          <span className="nav-dot" />
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>

        <div className="nav-avatar" title="Mohd Ubaid">
          {avatarOk ? (
            <img
              src="/profile-image.png"
              alt="Profile"
              onError={() => setAvatarOk(false)}
            />
          ) : (
            "M"
          )}
          <span className="online" />
        </div>
      </div>
    </div>
  );
}
