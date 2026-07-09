const CARDS = [
  { key: "totalRecords", label: "Total Records", icon: "📄", color: "var(--primary)", bg: "var(--primary-soft)" },
  { key: "avgIntensity", label: "Avg Intensity", icon: "⚡", color: "var(--warning)", bg: "rgba(255,159,67,0.12)" },
  { key: "avgLikelihood", label: "Avg Likelihood", icon: "🎯", color: "var(--info)", bg: "rgba(0,207,232,0.12)" },
  { key: "avgRelevance", label: "Avg Relevance", icon: "📈", color: "var(--success)", bg: "rgba(40,199,111,0.12)" },
  { key: "countryCount", label: "Countries", icon: "🌍", color: "var(--danger)", bg: "rgba(234,84,85,0.12)" },
  { key: "topicCount", label: "Topics", icon: "🏷️", color: "#9c8cfc", bg: "rgba(156,140,252,0.14)" },
];

export default function KpiCards({ kpis }) {
  return (
    <div className="kpi-grid">
      {CARDS.map((c) => (
        <div className="kpi" key={c.key}>
          <div className="icon" style={{ background: c.bg, color: c.color }}>
            {c.icon}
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
