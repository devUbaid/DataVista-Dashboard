import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { useCrossFilter } from "@/hooks/useCrossFilter";
import { getData } from "@/helpers/apiroute_helper";
import { FILTER_LABELS } from "@/lib/constants";
import { filtersToSearchParams, searchParamsToFilters } from "@/lib/utils";
import { closeSearch, setFilter, showToast } from "@/slices";

/**
 * Command-palette filter groups.
 */
const FILTER_GROUPS = [
  { key: "topic", label: "Topic" },
  { key: "sector", label: "Sector" },
  { key: "country", label: "Country" },
  { key: "region", label: "Region" },
  { key: "pestle", label: "PESTLE" },
  { key: "source", label: "Source" },
];

const ico = {
  search: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  tag: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),
  doc: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  ),
};

export default function SearchModal() {
  const dispatch = useAppDispatch();
  const open = useAppSelector((s) => s.ui.searchOpen);
  const options = useAppSelector((s) => s.dashboard.options);

  // The search query is stored in the URL search params
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const onRecords = location.pathname.startsWith("/records");
  const crossFilter = useCrossFilter();

  const [query, setQuery] = useState("");
  const [insights, setInsights] = useState([]);
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setInsights([]);
    setActive(0);
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!query.trim()) {
      setInsights([]);
      return;
    }
    const t = setTimeout(() => {
      getData({ q: query }, 1, 6)
        .then((r) => setInsights(r.records || []))
        .catch(() => setInsights([]));
    }, 200);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => setActive(0), [query]);

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    const ql = query.toLowerCase();
    const out = [];
    for (const g of FILTER_GROUPS) {
      (options[g.key] || [])
        .filter((v) => String(v).toLowerCase().includes(ql))
        .slice(0, 4)
        .forEach((v) =>
          out.push({ type: "filter", key: g.key, label: String(v), group: g.label })
        );
    }
    return out.slice(0, 12);
  }, [query, options]);

  const popular = useMemo(() => {
    const pick = (key, group, n) =>
      (options[key] || []).slice(0, n).map((v) => ({
        type: "filter",
        key,
        label: String(v),
        group,
      }));
    return {
      topics: pick("topic", "Topic", 4),
      sectors: pick("sector", "Sector", 4),
      regions: pick("region", "Region", 4),
      pestle: pick("pestle", "PESTLE", 4),
    };
  }, [options]);

  const items = useMemo(() => {
    if (!query.trim()) return [];
    return [
      { type: "search", label: query },
      ...suggestions,
      ...insights.map((r) => ({ type: "insight", record: r })),
    ];
  }, [query, suggestions, insights]);

  const applyFilter = (key, value) => {
    const label = FILTER_LABELS[key] || key;
    if (onRecords) {
      const current = searchParamsToFilters(searchParams);
      const arr = current[key] || [];
      const exists = arr.map(String).includes(String(value));
      if (!exists) {
        setSearchParams(
          filtersToSearchParams({ ...current, [key]: [...arr, value] }),
          { replace: true }
        );
      }
      dispatch(
        showToast({
          message: exists
            ? `“${value}” is already in ${label}`
            : `Added “${value}” to ${label}`,
          type: exists ? "info" : "success",
        })
      );
      return;
    }
    crossFilter(key, value);
  };

  const runSearch = (q) => {
    if (onRecords) {
      const current = searchParamsToFilters(searchParams);
      setSearchParams(filtersToSearchParams({ ...current, q }), {
        replace: true,
      });
    } else {
      dispatch(setFilter({ key: "q", value: q }));
    }
    dispatch(showToast({ message: `Searching “${q}”`, type: "success" }));
  };

  const choose = (item) => {
    if (!item) return;
    if (item.type === "search") runSearch(item.label);
    else if (item.type === "filter") applyFilter(item.key, item.label);
    else if (item.type === "insight") {
      if (item.record?.url) window.open(item.record.url, "_blank", "noreferrer");
      else runSearch(query);
    }
    dispatch(closeSearch());
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") dispatch(closeSearch());
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(items.length - 1, a + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(0, a - 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        choose(items[active]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items, active]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null;

  const headerFor = (item, prev) => {
    if (item.type === "search") return null;
    if (item.type === "filter")
      return !prev || prev.type !== "filter" || prev.group !== item.group
        ? item.group
        : null;
    if (item.type === "insight")
      return !prev || prev.type !== "insight" ? "Insights" : null;
    return null;
  };

  const FilterItem = ({ item, onClick }) => (
    <button className="sr-item" onClick={onClick}>
      <span className="sr-ico">{ico.tag}</span>
      <span className="sr-label">{item.label}</span>
      <span className="sr-meta">{item.group}</span>
    </button>
  );

  return (
    <div className="search-overlay" onMouseDown={() => dispatch(closeSearch())}>
      <div className="search-modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="search-modal-head">
          <span className="sr-ico">{ico.search}</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search insights, topics, sectors, countries…"
          />
          <span className="search-esc">esc</span>
          <button
            className="search-close"
            onClick={() => dispatch(closeSearch())}
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="search-modal-body">
          {!query.trim() && (
            <div className="sr-cols">
              <div>
                <div className="sr-group">Popular Topics</div>
                {popular.topics.map((it) => (
                  <FilterItem key={"t" + it.label} item={it} onClick={() => choose(it)} />
                ))}
                <div className="sr-group">Sectors</div>
                {popular.sectors.map((it) => (
                  <FilterItem key={"s" + it.label} item={it} onClick={() => choose(it)} />
                ))}
              </div>
              <div>
                <div className="sr-group">Regions</div>
                {popular.regions.map((it) => (
                  <FilterItem key={"r" + it.label} item={it} onClick={() => choose(it)} />
                ))}
                <div className="sr-group">PESTLE</div>
                {popular.pestle.map((it) => (
                  <FilterItem key={"p" + it.label} item={it} onClick={() => choose(it)} />
                ))}
              </div>
            </div>
          )}

          {query.trim() &&
            items.map((item, i) => {
              const header = headerFor(item, items[i - 1]);
              const isActive = i === active;
              return (
                <Fragment key={i}>
                  {header && <div className="sr-group">{header}</div>}
                  <button
                    className={`sr-item ${isActive ? "active" : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => choose(item)}
                  >
                    {item.type === "search" && (
                      <>
                        <span className="sr-ico">{ico.search}</span>
                        <span className="sr-label">
                          Search insights for “{item.label}”
                        </span>
                      </>
                    )}
                    {item.type === "filter" && (
                      <>
                        <span className="sr-ico">{ico.tag}</span>
                        <span className="sr-label">{item.label}</span>
                        <span className="sr-meta">{item.group}</span>
                      </>
                    )}
                    {item.type === "insight" && (
                      <>
                        <span className="sr-ico">{ico.doc}</span>
                        <span className="sr-label">
                          {item.record.title || item.record.insight || "Untitled"}
                        </span>
                        <span className="sr-meta">
                          {[item.record.sector, item.record.country]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      </>
                    )}
                    {isActive && <span className="sr-enter">↵</span>}
                  </button>
                </Fragment>
              );
            })}

          {query.trim() && items.length === 1 && (
            <div className="sr-empty">
              Press ↵ to search the dashboard for “{query}”.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
