import "./chartSetup";
import { PALETTE } from "./chartSetup";
import { Doughnut } from "react-chartjs-2";
import { axisColors } from "./theme";

/**
 * Doughnut distribution chart.
 */
export default function DoughnutChart({ rows, theme, onSelect }) {
  const { card, text } = axisColors();
  const labels = rows.map((r) => r.name);
  const data = {
    labels,
    datasets: [
      {
        data: rows.map((r) => r.count),
        backgroundColor: rows.map((_, i) => PALETTE[i % PALETTE.length]),
        borderWidth: 2,
        borderColor: card,
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "62%",
    onClick: (_evt, elements) => {
      if (onSelect && elements.length) onSelect(labels[elements[0].index]);
    },
    onHover: (evt, elements) => {
      if (evt.native) evt.native.target.style.cursor = elements.length ? "pointer" : "default";
    },
    plugins: {
      legend: { position: "right", labels: { padding: 12, color: text } },
      tooltip: {
        backgroundColor: "#2f2b3d",
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            const pct = ((ctx.parsed / total) * 100).toFixed(1);
            return ` ${ctx.label}: ${ctx.parsed} (${pct}%)`;
          },
        },
      },
    },
  };

  return <Doughnut data={data} options={options} />;
}
