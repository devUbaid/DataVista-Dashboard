// Feather-style icons — stroke inherits the card's color via `currentColor`.
const svg = (children) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const ICONS = {
  records: svg(
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </>
  ),
  zap: svg(<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />),
  target: svg(
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  trend: svg(
    <>
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </>
  ),
  globe: svg(
    <>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </>
  ),
  tag: svg(
    <>
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </>
  ),
};

const CARDS = [
  { key: "totalRecords", label: "Total Records", icon: "records", color: "var(--primary)", bg: "var(--primary-soft)" },
  { key: "avgIntensity", label: "Avg Intensity", icon: "zap", color: "var(--warning)", bg: "rgba(255,159,67,0.12)" },
  { key: "avgLikelihood", label: "Avg Likelihood", icon: "target", color: "var(--info)", bg: "rgba(0,207,232,0.12)" },
  { key: "avgRelevance", label: "Avg Relevance", icon: "trend", color: "var(--success)", bg: "rgba(40,199,111,0.12)" },
  { key: "countryCount", label: "Countries", icon: "globe", color: "var(--danger)", bg: "rgba(234,84,85,0.12)" },
  { key: "topicCount", label: "Topics", icon: "tag", color: "#9c8cfc", bg: "rgba(156,140,252,0.14)" },
];

export default function KpiCards({ kpis }) {
  return (
    <div className="kpi-grid">
      {CARDS.map((c) => (
        <div className="kpi" key={c.key}>
          <div className="icon" style={{ background: c.bg, color: c.color }}>
            {ICONS[c.icon]}
          </div>
          <div>
            <div className="value">
              {kpis ? (kpis[c.key] ?? 0).toLocaleString() : "—"}
            </div>
            <div className="label">{c.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
