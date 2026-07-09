import { useEffect, useMemo, useState } from "react";
import ChartCard from "./ChartCard";
import LineChart from "../charts/LineChart";
import YearDropdown from "./YearDropdown";

/**
 * The "Trend by year" card.
 */
const CalIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

export default function TrendYearCard({ rows = [], span = "col-8", theme }) {
  const years = useMemo(
    () =>
      rows
        .map((r) => r.year)
        .filter((y) => y != null)
        .sort((a, b) => a - b),
    [rows]
  );
  const minY = years[0];
  const maxY = years[years.length - 1];

  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);

  // Reset the range to full whenever the available set of years changes.
  const sig = years.join(",");
  useEffect(() => {
    setFrom(minY ?? null);
    setTo(maxY ?? null);
  }, [sig]); 

  const lo = from ?? minY;
  const hi = to ?? maxY;
  const filtered = rows.filter((r) => r.year >= lo && r.year <= hi);

  const control =
    years.length > 1 ? (
      <div className="year-range">
        <span className="year-cal">
          <CalIcon />
        </span>
        <YearDropdown
          value={lo}
          options={years.filter((y) => y <= hi)}
          onChange={setFrom}
          ariaLabel="From year"
        />
        <span className="year-sep">→</span>
        <YearDropdown
          value={hi}
          options={years.filter((y) => y >= lo)}
          onChange={setTo}
          ariaLabel="To year"
        />
      </div>
    ) : null;

  return (
    <ChartCard
      title="Trend by End Year"
      lib="chartjs"
      span={span}
      hasData={filtered.length > 0}
      control={control}
    >
      <LineChart rows={filtered} theme={theme} />
    </ChartCard>
  );
}
