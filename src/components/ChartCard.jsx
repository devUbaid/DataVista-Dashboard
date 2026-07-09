/**
 * Wrapper for a chart.
 */
export default function ChartCard({ title, hint, lib, span = "col-6", tall, hasData = true, control, children }) {
  const meta = control || (hint ? <span className="hint">{hint}</span> : null);
  return (
    <div className={`card ${span}`}>
      <div className="card-head">
        <div className="card-head-top">
          <h3>{title}</h3>
          {lib === "d3" && <span className="tag-d3">D3.js</span>}
          {lib === "chartjs" && <span className="tag-cjs">Chart.js</span>}
        </div>
        {meta && <div className="card-head-meta">{meta}</div>}
      </div>
      <div className={`chart-box ${tall ? "tall" : ""}`}>
        {hasData ? children : <div className="empty-state">No data for the current filters</div>}
      </div>
    </div>
  );
}
