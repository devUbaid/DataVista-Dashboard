import "./chartSetup";
import { Line } from "react-chartjs-2";
import { axisColors } from "./theme";

/**
 * Year-trend line chart with two lines: record count and average intensity.
 */
export default function LineChart({ rows, theme }) {
  const { grid, text } = axisColors();
  const labels = rows.map((r) => r.year);

  const data = {
    labels,
    datasets: [
      {
        label: "Records",
        data: rows.map((r) => r.count),
        borderColor: "#7367f0",
        backgroundColor: (ctx) => {
          const { ctx: c, chartArea } = ctx.chart;
          if (!chartArea) return "rgba(115,103,240,0.15)";
          const g = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          g.addColorStop(0, "rgba(115,103,240,0.35)");
          g.addColorStop(1, "rgba(115,103,240,0.02)");
          return g;
        },
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: "#7367f0",
        yAxisID: "y",
      },
      {
        label: "Avg Intensity",
        data: rows.map((r) => r.avgIntensity),
        borderColor: "#ff9f43",
        backgroundColor: "#ff9f43",
        fill: false,
        tension: 0.4,
        pointRadius: 3,
        borderDash: [5, 4],
        yAxisID: "y1",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { display: true, position: "top", align: "end" },
      tooltip: { backgroundColor: "#2f2b3d", padding: 10, cornerRadius: 8 },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: text } },
      y: {
        position: "left",
        beginAtZero: true,
        grid: { color: grid },
        ticks: { color: text },
        title: { display: true, text: "Records", color: text },
      },
      y1: {
        position: "right",
        beginAtZero: true,
        grid: { drawOnChartArea: false },
        ticks: { color: text },
        title: { display: true, text: "Avg Intensity", color: text },
      },
    },
  };

  return <Line data={data} options={options} />;
}
