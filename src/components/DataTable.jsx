import { useEffect, useMemo, useState } from "react";
import { useAppSelector } from "@/hooks/redux";
import { getData } from "@/helpers/apiroute_helper";
import { toApiFilters } from "@/lib/utils";
import { recordsToCsv, downloadFile } from "@/lib/export";

// Feature icons.
const svgProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const ChevronLeft = () => (
  <svg {...svgProps}>
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const ChevronRight = () => (
  <svg {...svgProps}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const ChevronsLeft = () => (
  <svg {...svgProps}>
    <polyline points="11 17 6 12 11 7" />
    <polyline points="18 17 13 12 18 7" />
  </svg>
);
const ChevronsRight = () => (
  <svg {...svgProps}>
    <polyline points="13 17 18 12 13 7" />
    <polyline points="6 17 11 12 6 7" />
  </svg>
);

/**
 * Build the page-button items.
 */
function getPageItems(current, total) {
  if (total <= 1) return [1];
  const items = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) items.push("…");
  for (let p = start; p <= end; p++) items.push(p);
  if (end < total - 1) items.push("…");
  items.push(total);
  return items;
}

/**
 * Paginated table of the raw filtered records, read straight from /api/data.
 * Reads the active filters from the store and re-fetches when they change.
 */
export default function DataTable({ pageSize = 10, preview = false, filters: filtersProp, onTotal, toolbarLeft }) {
  const reduxFilters = useAppSelector((s) => s.dashboard.filters);
  const filtersState = filtersProp ?? reduxFilters;
  const filtersKey = JSON.stringify(filtersState);
  const filters = useMemo(() => toApiFilters(filtersState), [filtersKey]);

  const [state, setState] = useState({ records: [], total: 0 });
  const [page, setPage] = useState(1);
  const limit = pageSize;

  useEffect(() => {
    setPage(1);
  }, [filters]);

  useEffect(() => {
    let alive = true;
    getData(filters, page, limit).then((res) => {
      if (alive) {
        setState(res);
        onTotal?.(res.total);
      }
    });
    return () => {
      alive = false;
    };
  }, [filters, page]);

  const [exporting, setExporting] = useState(false);

  const totalPages = Math.max(1, Math.ceil(state.total / limit));
  const from = state.total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, state.total);
  const pageItems = getPageItems(page, totalPages);

  // Export ALL currently-filtered records (not just the visible page) to CSV.
  const handleExport = async () => {
    setExporting(true);
    try {
      const res = await getData(filters, 1, 0); // limit=0 => all matches
      downloadFile("datavista-records.csv", recordsToCsv(res.records || []));
    } finally {
      setExporting(false);
    }
  };

  return (
    <div>
      {!preview && (
        <div className="dt-toolbar">
          <div className="dt-toolbar-left">{toolbarLeft}</div>
          <button className="dt-export" onClick={handleExport} disabled={exporting}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {exporting ? "Exporting…" : "Export CSV"}
          </button>
        </div>
      )}

      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Title / Insight</th>
              <th>Sector</th>
              <th>Topic</th>
              <th>Region</th>
              <th>Country</th>
              <th>PESTLE</th>
              <th>Intensity</th>
              <th>Likelihood</th>
              <th>Relevance</th>
              <th>End Yr</th>
            </tr>
          </thead>
          <tbody>
            {state.records.map((r) => (
              <tr key={r._id}>
                <td className="wrap">
                  <span className="cell-title" title={r.title || r.insight || ""}>
                    {r.url ? (
                      <a href={r.url} target="_blank" rel="noreferrer">
                        {r.title || r.insight || "—"}
                      </a>
                    ) : (
                      r.title || r.insight || "—"
                    )}
                  </span>
                </td>
                <td>{r.sector || "—"}</td>
                <td>{r.topic || "—"}</td>
                <td>{r.region || "—"}</td>
                <td>{r.country || "—"}</td>
                <td>{r.pestle || "—"}</td>
                <td><span className="pill">{r.intensity ?? "—"}</span></td>
                <td><span className="pill">{r.likelihood ?? "—"}</span></td>
                <td><span className="pill">{r.relevance ?? "—"}</span></td>
                <td>{r.end_year ?? "—"}</td>
              </tr>
            ))}
            {state.records.length === 0 && (
              <tr>
                <td colSpan={10} style={{ textAlign: "center", padding: 24, color: "var(--text-muted)" }}>
                  No records match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {!preview && (
      <div className="dt-footer">
        <span className="dt-info">
          Showing {from.toLocaleString()} to {to.toLocaleString()} of{" "}
          {state.total.toLocaleString()} entries
        </span>

        <div className="dt-pages">
          <button
            className="dt-page"
            disabled={page <= 1}
            onClick={() => setPage(1)}
            aria-label="First page"
          >
            <ChevronsLeft />
          </button>
          <button
            className="dt-page"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            <ChevronLeft />
          </button>

          {pageItems.map((it, idx) =>
            it === "…" ? (
              <span key={`e${idx}`} className="dt-ellipsis">
                …
              </span>
            ) : (
              <button
                key={it}
                className={`dt-page ${it === page ? "active" : ""}`}
                onClick={() => setPage(it)}
              >
                {it}
              </button>
            )
          )}

          <button
            className="dt-page"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
          >
            <ChevronRight />
          </button>
          <button
            className="dt-page"
            disabled={page >= totalPages}
            onClick={() => setPage(totalPages)}
            aria-label="Last page"
          >
            <ChevronsRight />
          </button>
        </div>
      </div>
      )}
    </div>
  );
}
