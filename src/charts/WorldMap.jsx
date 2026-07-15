import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { feature } from "topojson-client";
import worldData from "world-atlas/countries-110m.json";
import { axisColors } from "./theme";

/**
 * World Map
 */
const WORLD = feature(worldData, worldData.objects.countries);

export default function WorldMap({ rows = [], theme, onSelect }) {
  const wrapRef = useRef(null);
  const tipRef = useRef(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const draw = () => {
      const width = wrap.clientWidth;
      const height = wrap.clientHeight;
      if (!width || !height) return;

      d3.select(wrap).select("svg").remove();

      const { grid, card, text } = axisColors();
      const counts = new Map(rows.map((r) => [r.name, r.count]));
      const maxCount = d3.max(rows, (r) => r.count) || 1;
      const color = d3
        .scaleLinear()
        .domain([0, maxCount])
        .range(["#e9e6fd", "#5e50ee"])
        .clamp(true);

      const svg = d3
        .select(wrap)
        .append("svg")
        .attr("width", width)
        .attr("height", height);

      const projection = d3.geoNaturalEarth1().fitSize([width, height], WORLD);
      const path = d3.geoPath(projection);
      const tip = d3.select(tipRef.current);

      svg
        .append("g")
        .selectAll("path")
        .data(WORLD.features)
        .join("path")
        .attr("d", path)
        .attr("fill", (d) => {
          const c = counts.get(d.properties.name);
          return c ? color(c) : grid;
        })
        .attr("stroke", card)
        .attr("stroke-width", 0.5)
        .style("cursor", (d) => (counts.get(d.properties.name) ? "pointer" : "default"))
        .on("mouseover", function (event, d) {
          const c = counts.get(d.properties.name) || 0;
          d3.select(this).attr("stroke", "#2f2b3d").attr("stroke-width", 1).raise();
          tip
            .style("opacity", 1)
            .html(
              `<strong>${d.properties.name}</strong><br/>Records: <strong>${c}</strong>`
            );
        })
        .on("mousemove", (event) => {
          tip
            .style("left", event.clientX + 14 + "px")
            .style("top", event.clientY + 14 + "px");
        })
        .on("mouseout", function () {
          d3.select(this).attr("stroke", card).attr("stroke-width", 0.5);
          tip.style("opacity", 0);
        })
        .on("click", (_event, d) => {
          const c = counts.get(d.properties.name);
          if (c && onSelectRef.current) onSelectRef.current(d.properties.name);
        });

      // Legend (gradient bar).
      const lw = 130;
      const lh = 8;
      const defs = svg.append("defs");
      const grad = defs
        .append("linearGradient")
        .attr("id", "map-legend-grad");
      grad.append("stop").attr("offset", "0%").attr("stop-color", color(0));
      grad.append("stop").attr("offset", "100%").attr("stop-color", color(maxCount));

      const legend = svg
        .append("g")
        .attr("transform", `translate(14, ${height - 30})`);
      legend
        .append("rect")
        .attr("width", lw)
        .attr("height", lh)
        .attr("rx", 3)
        .attr("fill", "url(#map-legend-grad)");
      legend
        .append("text")
        .attr("y", lh + 13)
        .attr("font-size", 10)
        .attr("fill", text)
        .text("Fewer");
      legend
        .append("text")
        .attr("x", lw)
        .attr("y", lh + 13)
        .attr("text-anchor", "end")
        .attr("font-size", 10)
        .attr("fill", text)
        .text("More");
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
  }, [rows, theme]);

  return (
    <>
      <div ref={wrapRef} style={{ width: "100%", height: "100%" }} />
      <div ref={tipRef} className="d3-tooltip" />
    </>
  );
}
