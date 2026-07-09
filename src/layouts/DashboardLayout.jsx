import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import SearchModal from "@/components/SearchModal";
import Toast from "@/components/Toast";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { useIsMobile } from "@/hooks/useIsMobile";
import { closeSidebar, openSearch } from "@/slices";

/**
 * Dashboard layout.
 */
export default function DashboardLayout() {
  const dispatch = useAppDispatch();
  const sidebarOpen = useAppSelector((s) => s.ui.sidebarOpen);
  const isMobile = useIsMobile();

  // Keyboard shortcut: Ctrl+K opens the search palette.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dispatch(openSearch());
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dispatch]);

  // Prevent scrolling when the sidebar is open.
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  // Auto-close the drawer when resizing back up to desktop.
  useEffect(() => {
    if (!isMobile && sidebarOpen) dispatch(closeSidebar());
  }, [isMobile, sidebarOpen, dispatch]);

  return (
    <div className="app">
      <Sidebar />
      {sidebarOpen && (
        <div className="sidebar-backdrop" onClick={() => dispatch(closeSidebar())} />
      )}

      <main className="main">
        <Navbar />
        <Outlet />
      </main>

      <SearchModal />
      <Toast />
    </div>
  );
}
