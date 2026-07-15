import "./chartSetup";
import { PALETTE } from "./chartSetup";
import { Bar } from "react-chartjs-2";
import { axisColors } from "./theme";

/**
 * Bar chart.
 */
export default function BarChart({
  rows,
  valueKey = "count",
  label = "Count",
  horizontal = false,
  color = "#7367f0",
  theme,
  onSelect,
}) {
  const { grid, text } = axisColors();
  const labels = rows.map((r) => r.name);
  const values = rows.map((r) => r[valueKey]);

  const backgroundColor =
    color === "multi" ? labels.map((_, i) => PALETTE[i % PALETTE.length]) : color;

  const data = {
    labels,
    datasets: [
      {
        label,
        data: values,
        backgroundColor,
        borderRadius: 6,
        borderSkipped: false,
        maxBarThickness: 34,
      },
    ],
  };

  const options = {
    indexAxis: horizontal ? "y" : "x",
    responsive: true,
    maintainAspectRatio: false,
    onClick: (_evt, elements) => {
      if (onSelect && elements.length) onSelect(labels[elements[0].index]);
    },
    onHover: (evt, elements) => {
      if (evt.native) evt.native.target.style.cursor = elements.length ? "pointer" : "default";
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#2f2b3d",
        padding: 10,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: horizontal, color: grid },
        ticks: {
          color: text,
          maxRotation: horizontal ? 0 : 40,
          minRotation: 0,
          autoSkip: true,
        },
      },
      y: {
        grid: { display: !horizontal, color: grid },
        ticks: { color: text },
        beginAtZero: true,
      },
    },
  };

  return <Bar data={data} options={options} />;
}
