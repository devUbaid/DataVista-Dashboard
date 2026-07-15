import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { axisColors, PALETTE } from "./theme";

/**
 * D3 bubble chart.
 */
export default function BubbleChart({ points = [], theme, onSelect }) {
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
      if (!width || !height || !points.length) {
        d3.select(wrap).select("svg").remove();
        return;
      }

      d3.select(wrap).select("svg").remove();

      const { grid: gridC, text: textC } = axisColors();
      const margin = { top: 16, right: 16, bottom: 44, left: 48 };
      const iw = width - margin.left - margin.right;
      const ih = height - margin.top - margin.bottom;

      const svg = d3
        .select(wrap)
        .append("svg")
        .attr("width", width)
        .attr("height", height);

      const g = svg
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

      // Scales
      const likelihoods = Array.from(
        new Set(points.map((d) => d.likelihood))
      ).sort((a, b) => a - b);
      const lMin = d3.min(likelihoods);
      const lMax = d3.max(likelihoods);

      const x = d3
        .scaleLinear()
        .domain([lMin - 0.5, lMax + 0.5])
        .range([0, iw]);
      const y = d3
        .scaleLinear()
        .domain([0, (d3.max(points, (d) => d.intensity) || 10) * 1.05])
        .range([ih, 0]);
      const r = d3
        .scaleSqrt()
        .domain([0, d3.max(points, (d) => d.relevance) || 7])
        .range([2.5, 12]);

      const sectors = Array.from(new Set(points.map((d) => d.sector || "N/A")));
      const color = d3.scaleOrdinal().domain(sectors).range(PALETTE);

      // Axis
      g.append("g")
        .attr("transform", `translate(0,${ih})`)
        .call(
          d3
            .axisBottom(x)
            .tickValues(likelihoods)
            .tickFormat(d3.format("d"))
            .tickSize(-ih)
            .tickPadding(8)
        )
        .call((sel) => sel.selectAll(".tick line").attr("stroke", gridC))
        .call((sel) => sel.select(".domain").attr("stroke", gridC))
        .call((sel) => sel.selectAll("text").attr("fill", textC));

      g.append("g")
        .call(d3.axisLeft(y).ticks(6).tickSize(-iw).tickPadding(8))
        .call((sel) => sel.selectAll(".tick line").attr("stroke", gridC))
        .call((sel) => sel.select(".domain").attr("stroke", gridC))
        .call((sel) => sel.selectAll("text").attr("fill", textC));

      // Axis labels
      svg
        .append("text")
        .attr("x", margin.left + iw / 2)
        .attr("y", height - 6)
        .attr("text-anchor", "middle")
        .attr("font-size", 11)
        .attr("fill", textC)
        .text("Likelihood →");

      svg
        .append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -(margin.top + ih / 2))
        .attr("y", 14)
        .attr("text-anchor", "middle")
        .attr("font-size", 11)
        .attr("fill", textC)
        .text("Intensity →");

      const tip = d3.select(tipRef.current);

      // Data
      const nodes = points.map((d) => ({
        ...d,
        rad: r(d.relevance),
        x: x(d.likelihood),
        y: y(d.intensity),
      }));

      const halfBand = iw / (likelihoods.length * 2);

      const sim = d3
        .forceSimulation(nodes)
        .force("x", d3.forceX((d) => x(d.likelihood)).strength(0.35))
        .force("y", d3.forceY((d) => y(d.intensity)).strength(0.9))
        .force(
          "collide",
          d3.forceCollide((d) => d.rad + 0.8).strength(0.9)
        )
        .stop();

      for (let i = 0; i < 160; i++) sim.tick();

      // Draw
      nodes.forEach((d) => {
        const cx = x(d.likelihood);
        d.x = Math.max(cx - halfBand + d.rad, Math.min(cx + halfBand - d.rad, d.x));
        d.x = Math.max(d.rad, Math.min(iw - d.rad, d.x));
        d.y = Math.max(d.rad, Math.min(ih - d.rad, d.y));
      });

      g.selectAll("circle")
        .data(nodes)
        .join("circle")
        .attr("cx", (d) => d.x)
        .attr("cy", (d) => d.y)
        .attr("r", 0)
        .attr("fill", (d) => color(d.sector || "N/A"))
        .attr("fill-opacity", 0.6)
        .attr("stroke", "#fff")
        .attr("stroke-width", 0.6)
        .style("cursor", "pointer")
        .on("mouseover", function (event, d) {
          d3.select(this)
            .attr("fill-opacity", 0.95)
            .attr("stroke", "#2f2b3d")
            .attr("stroke-width", 1.5)
            .raise();
          tip
            .style("opacity", 1)
            .html(
              `<strong>${d.sector || "N/A"}</strong><br/>` +
                `${d.topic ? `Topic: ${d.topic}<br/>` : ""}` +
                `${d.country ? `Country: ${d.country}<br/>` : ""}` +
                `Intensity: <strong>${d.intensity}</strong><br/>` +
                `Likelihood: <strong>${d.likelihood}</strong><br/>` +
                `Relevance: <strong>${d.relevance}</strong>`
            );
        })
        .on("mousemove", (event) => {
          tip
            .style("left", event.clientX + 14 + "px")
            .style("top", event.clientY + 14 + "px");
        })
        .on("mouseout", function () {
          d3.select(this)
            .attr("fill-opacity", 0.6)
            .attr("stroke", "#fff")
            .attr("stroke-width", 0.6);
          tip.style("opacity", 0);
        })
        .on("click", (_event, d) => {
          if (onSelectRef.current && d.sector) onSelectRef.current(d.sector);
        })
        .transition()
        .duration(500)
        .delay((_, i) => Math.min(i * 0.6, 300))
        .attr("r", (d) => d.rad);
    };

    draw();
    // Debounce resize so a container-width transition doesn't re-run the
    // (expensive) force layout on every animation frame.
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
  }, [points]);

  // Theme change
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const svg = d3.select(wrap).select("svg");
    if (svg.empty()) return;
    const { grid, text } = axisColors();
    svg.selectAll(".tick line").attr("stroke", grid);
    svg.selectAll(".domain").attr("stroke", grid);
    svg.selectAll("text").attr("fill", text);
  }, [theme]);

  return (
    <>
      <div ref={wrapRef} style={{ width: "100%", height: "100%" }} />
      <div ref={tipRef} className="d3-tooltip" />
    </>
  );
}
