import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "./redux";
import { fetchFilterOptions, fetchStats } from "@/slices";

/**
 * Hook to fetch dashboard data.
 */
export function useDashboardData() {
  const dispatch = useAppDispatch();
  const { stats, filters, loading, error } = useAppSelector((s) => s.dashboard);

  useEffect(() => {
    dispatch(fetchFilterOptions());
  }, [dispatch]);

  const debounceRef = useRef();
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => dispatch(fetchStats(filters)), 250);
    return () => clearTimeout(debounceRef.current);
  }, [dispatch, filters]);

  return { stats, filters, loading, error };
}
