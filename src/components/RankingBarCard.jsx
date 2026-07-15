import { useState } from "react";
import ChartCard from "./ChartCard";
import SegmentToggle from "./SegmentToggle";
import BarChart from "../charts/BarChart";

/**
 * A card with a bar chart.
 */
const MEASURES = [
  { key: "count", label: "Count", axis: "Records" },
  { key: "avgIntensity", label: "Intensity", axis: "Avg Intensity" },
  { key: "avgRelevance", label: "Relevance", axis: "Avg Relevance" },
];

export default function RankingBarCard({
  title,
  rows = [],
  span = "col-6",
  horizontal = false,
  color = "#7367f0",
  theme,
  defaultMetric = "count",
  filterKey,
  onSelect,
}) {
  const [metric, setMetric] = useState(defaultMetric);
  const measure = MEASURES.find((m) => m.key === metric) || MEASURES[0];

  const sorted = [...rows].sort((a, b) => (b[metric] ?? 0) - (a[metric] ?? 0));

  return (
    <ChartCard
      title={title}
      lib="chartjs"
      span={span}
      hasData={rows.length > 0}
      hint={filterKey ? "click a bar to filter" : undefined}
      control={
        <SegmentToggle options={MEASURES} value={metric} onChange={setMetric} />
      }
    >
      <BarChart
        rows={sorted}
        valueKey={metric}
        label={measure.axis}
        horizontal={horizontal}
        color={color}
        theme={theme}
        onSelect={
          filterKey && onSelect ? (value) => onSelect(filterKey, value) : undefined
        }
      />
    </ChartCard>
  );
}
