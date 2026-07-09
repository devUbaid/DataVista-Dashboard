// Register only the Chart.js components we need.
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

// Customize default styles.
ChartJS.defaults.font.family =
  '"Public Sans", "Inter", -apple-system, "Segoe UI", sans-serif';
ChartJS.defaults.color = "#a5a3ae";
ChartJS.defaults.plugins.legend.labels.usePointStyle = true;
ChartJS.defaults.plugins.legend.labels.boxWidth = 8;

export { PALETTE } from "./theme";

export default ChartJS;
