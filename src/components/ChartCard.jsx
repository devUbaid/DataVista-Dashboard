import { useRef } from "react";
import { toPng } from "html-to-image";

/**
 * Wrapper component for a chart.
 */
export default function ChartCard({
  title,
  hint,
  lib,
  span = "col-6",
  tall,
  boxClass = "",
  hasData = true,
  control,
  children,
}) {
  const boxRef = useRef(null);
  const meta = control || (hint ? <span className="hint">{hint}</span> : null);

  const handleDownload = async () => {
    if (!boxRef.current) return;
    const bg =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--card")
        .trim() || "#ffffff";
    const dataUrl = await toPng(boxRef.current, { backgroundColor: bg, pixelRatio: 2 });
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${title.replace(/\s+/g, "-").toLowerCase()}.png`;
    a.click();
  };

  return (
    <div className={`card ${span}`}>
      <div className="card-head">
        <div className="card-head-top">
          <h3>{title}</h3>
          <div className="card-head-tags">
            {lib === "d3" && <span className="tag-d3">D3.js</span>}
            {lib === "chartjs" && <span className="tag-cjs">Chart.js</span>}
            {hasData && (
              <button
                className="chart-dl"
                onClick={handleDownload}
                title="Download as PNG"
                aria-label={`Download ${title} as PNG`}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </button>
            )}
          </div>
        </div>
        {meta && <div className="card-head-meta">{meta}</div>}
      </div>
      <div ref={boxRef} className={`chart-box ${tall ? "tall" : ""} ${boxClass}`}>
        {hasData ? children : <div className="empty-state">No data for the current filters</div>}
      </div>
    </div>
  );
}
