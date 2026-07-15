import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavRail from "@/components/NavRail";
import Navbar from "@/components/Navbar";
import FilterBar from "@/components/FilterBar";
import SearchModal from "@/components/SearchModal";
import Toast from "@/components/Toast";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { openSearch, toggleRail } from "@/slices";

/**
 * App layout for dashboard pages.
 */
export default function DashboardLayout() {
  const dispatch = useAppDispatch();
  const railExpanded = useAppSelector((s) => s.ui.railExpanded);
  const { pathname } = useLocation();
  const showTopFilters = !pathname.startsWith("/records");

  useEffect(() => {
    const onKey = (e) => {
      if (!(e.metaKey || e.ctrlKey)) return;
      const k = e.key.toLowerCase();
      if (k === "k") {
        e.preventDefault();
        dispatch(openSearch());
      } else if (k === "b") {
        e.preventDefault();
        dispatch(toggleRail());
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dispatch]);

  return (
    <div className={`app ${railExpanded ? "rail-expanded" : ""}`}>
      <NavRail />

      <main className="main">
        <Navbar />
        {showTopFilters && <FilterBar />}
        <Outlet />
      </main>

      <SearchModal />
      <Toast />
    </div>
  );
}
