import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import DataTable from "@/components/DataTable";
import RecordsFilter from "@/components/RecordsFilter";
import { useDashboardData } from "@/hooks/useDashboardData";
import { useAppDispatch } from "@/hooks/redux";
import { showToast } from "@/slices";
import { filtersToSearchParams, searchParamsToFilters } from "@/lib/utils";

/**
 * Records page.
 */
export default function Records() {
  const { loading } = useDashboardData();
  const dispatch = useAppDispatch();

  const [searchParams, setSearchParams] = useSearchParams();
  const [total, setTotal] = useState(null);
  const filters = useMemo(
    () => searchParamsToFilters(searchParams),
    [searchParams]
  );
  const setFilter = (key, value) =>
    setSearchParams(filtersToSearchParams({ ...filters, [key]: value }), {
      replace: true,
    });
  const resetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
    dispatch(showToast({ message: "All filters reset", type: "info" }));
  };

  return (
    <>
      <div className="topbar">
        <div className="topbar-head">
          <h1>Records</h1>
          <RecordsFilter
            filters={filters}
            onSetFilter={setFilter}
            onReset={resetFilters}
          />
        </div>
        <div className="subtitle">
          Browse and export every record matching the current filters
        </div>
      </div>

      <div className="card col-12">
        <DataTable
          pageSize={25}
          filters={filters}
          onTotal={setTotal}
          toolbarLeft={
            <span className="badge-count">
              {total == null ? "…" : `${total.toLocaleString()} records`}
            </span>
          }
        />
      </div>

      <footer className="app-footer">
        © 2026 Made With <span className="heart">❤</span> By{" "}
        <span className="author">Mohd Ubaid</span>
      </footer>

      {loading && (
        <div className="loading-overlay">
          <div className="spinner" />
        </div>
      )}
    </>
  );
}
