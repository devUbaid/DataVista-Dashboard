import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { axisColors, PALETTE } from "./theme";

/**
 * D3 radial (circular) bar chart.
 */
export default function RadialBarChart({ rows = [], theme, onSelect }) {
  const wrapRef = useRef(null);
  const tipRef = useRef(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || rows.length === 0) return;

    const draw = () => {
      const width = wrap.clientWidth;
      const height = wrap.clientHeight;
      if (!width || !height) return;

      d3.select(wrap).select("svg").remove();

      const size = Math.min(width, height);
      const inner = size * 0.16;
      const outer = size * 0.46;

      const svg = d3
        .select(wrap)
        .append("svg")
        .attr("width", width)
        .attr("height", height);

      const g = svg
        .append("g")
        .attr("transform", `translate(${width / 2},${height / 2})`);

      const data = rows.slice(0, 12);

      const x = d3
        .scaleBand()
        .domain(data.map((d) => d.name))
        .range([0, 2 * Math.PI])
        .padding(0.08);

      const y = d3
        .scaleRadial()
        .domain([0, d3.max(data, (d) => d.count) || 1])
        .range([inner, outer]);

      const arc = d3
        .arc()
        .innerRadius(inner)
        .outerRadius((d) => y(d.count))
        .startAngle((d) => x(d.name))
        .endAngle((d) => x(d.name) + x.bandwidth())
        .padAngle(0.02)
        .padRadius(inner);

      const tip = d3.select(tipRef.current);

      g.selectAll("path")
        .data(data)
        .join("path")
        .attr("fill", (_, i) => PALETTE[i % PALETTE.length])
        .attr("fill-opacity", 0.85)
        .style("cursor", "pointer")
        .on("mouseover", function (event, d) {
          d3.select(this).attr("fill-opacity", 1);
          tip
            .style("opacity", 1)
            .html(
              `<strong>${d.name}</strong><br/>` +
                `Records: <strong>${d.count}</strong><br/>` +
                `Avg Intensity: <strong>${d.avgIntensity ?? "—"}</strong>`
            );
        })
        .on("mousemove", (event) => {
          tip
            .style("left", event.clientX + 14 + "px")
            .style("top", event.clientY + 14 + "px");
        })
        .on("mouseout", function () {
          d3.select(this).attr("fill-opacity", 0.85);
          tip.style("opacity", 0);
        })
        .on("click", (_event, d) => {
          if (onSelectRef.current) onSelectRef.current(d.name);
        })
        .transition()
        .duration(700)
        .attrTween("d", function (d) {
          const i = d3.interpolate(0, d.count);
          return (t) => arc({ ...d, count: i(t) });
        });

      // Labels around the ring
      g.selectAll("text.label")
        .data(data)
        .join("text")
        .attr("class", "label")
        .attr("text-anchor", (d) =>
          (x(d.name) + x.bandwidth() / 2 + Math.PI / 2) % (2 * Math.PI) < Math.PI
            ? "start"
            : "end"
        )
        .attr("transform", (d) => {
          const angle = ((x(d.name) + x.bandwidth() / 2) * 180) / Math.PI - 90;
          const flip =
            (x(d.name) + x.bandwidth() / 2 + Math.PI / 2) % (2 * Math.PI) <
            Math.PI
              ? 0
              : 180;
          return `rotate(${angle}) translate(${outer + 6},0) rotate(${flip})`;
        })
        .attr("font-size", 10)
        .attr("fill", axisColors().label)
        .attr("dy", "0.35em")
        .text((d) => (d.name.length > 16 ? d.name.slice(0, 15) + "…" : d.name));
    };

    draw();
    let t;
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(draw, 120);
    });
    ro.observe(wrap);
    return () => {
      clearTimeout(t);
      ro.disconnect();
    };
  }, [rows]);

  // Theme change: recolour the ring labels only (no re-animation).
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const svg = d3.select(wrap).select("svg");
    if (svg.empty()) return;
    svg.selectAll("text.label").attr("fill", axisColors().label);
  }, [theme]);

  return (
    <>
      <div ref={wrapRef} style={{ width: "100%", height: "100%" }} />
      <div ref={tipRef} className="d3-tooltip" />
    </>
  );
}
