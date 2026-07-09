/**
 * Reads the CSS variables for chart colors.
 */
export function axisColors() {
  const s = getComputedStyle(document.documentElement);
  const get = (name, fallback) => (s.getPropertyValue(name) || fallback).trim();
  return {
    grid: get("--chart-grid", "#ebe9f1"),
    text: get("--text-muted", "#a5a3ae"),
    label: get("--text", "#4b4b5a"),
    card: get("--card", "#ffffff"),
  };
}

// Shared categorical palette for every chart (Chart.js + D3). The first 12
// colours drive the top-N bar / doughnut / radial charts; the extra 6 cover the
// bubble chart's wider set of sectors.
export const PALETTE = [
  "#7367f0", "#28c76f", "#ff9f43", "#00cfe8", "#ea5455", "#9c8cfc",
  "#1fb86c", "#f6a13e", "#54c6e0", "#e77a7b", "#b8afff", "#66d99a",
  "#5b51d8", "#0f9b63", "#d98a2b", "#00a9c0", "#c93c3d", "#b5a8fd",
];
