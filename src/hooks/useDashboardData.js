import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "./redux";
import { fetchFilterOptions, fetchStats } from "@/slices";

// Used to skip duplicate fetches.
let lastStatsKey = null;

/**
 * Fetches the dashboard data when the filters change (debounced)
 * (or the first load).
 */
export function useDashboardData() {
  const dispatch = useAppDispatch();
  const { stats, options, filters, loading, error } = useAppSelector(
    (s) => s.dashboard
  );

  // Filter options never change — fetch them once.
  useEffect(() => {
    if (!options || Object.keys(options).length === 0) {
      dispatch(fetchFilterOptions());
    }
  }, [dispatch, options]);

  const debounceRef = useRef();
  useEffect(() => {
    const key = JSON.stringify(filters);
    if (stats && key === lastStatsKey) return; // already have this data
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      lastStatsKey = key;
      dispatch(fetchStats(filters));
    }, 250);
    return () => clearTimeout(debounceRef.current);
  }, [dispatch, filters, stats]);

  return { stats, filters, loading, error };
}
