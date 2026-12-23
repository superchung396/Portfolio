import * as d3 from "d3";
import { useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { experiences, stackTimeline } from "../../data/resume";
import { useElementSize } from "../../hooks/useElementSize";

const byId = new Map(experiences.map((e) => [e.id, e]));
const now = new Date();
const NOW = now.getFullYear() + now.getMonth() / 12;

/** Swimlane chart: which technologies were used where, across the career timeline. */
export function StackEvolution() {
  const [wrapRef, { width }] = useElementSize<HTMLDivElement>();
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: true, margin: "-120px" });

  useEffect(() => {
    if (!width || !inView) return;
    const small = width < 640;
    const margin = { top: 56, right: 16, bottom: 36, left: small ? 128 : 160 };
    const rowH = small ? 24 : 28;
    const height = margin.top + margin.bottom + stackTimeline.length * rowH;
    const innerW = width - margin.left - margin.right;

    const svg = d3.select(svgRef.current!).attr("viewBox", `0 0 ${width} ${height}`).attr("height", height);
    svg.selectAll("*").remove();

    const x = d3.scaleLinear().domain([2017, Math.max(NOW, 2024)]).range([0, innerW]);
    const y = d3
      .scaleBand<string>()
      .domain(stackTimeline.map((d) => d.tech))
      .range([0, stackTimeline.length * rowH])
      .padding(0.32);

    const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

    // Company eras as background bands
    const eras = g.append("g");
    experiences.forEach((e, i) => {
      const x0 = x(e.start);
      const x1 = x(Math.min(e.end, NOW));
      eras
        .append("rect")
        .attr("x", x0)
        .attr("y", -margin.top + 8)
        .attr("width", 0)
        .attr("height", y.range()[1] + margin.top - 8)
        .attr("fill", e.color)
        .attr("opacity", 0.04)
        .transition()
        .delay(i * 150)
        .duration(900)
        .attr("width", x1 - x0);
      eras
        .append("text")
        .attr("x", (x0 + x1) / 2)
        .attr("y", -margin.top + 28)
        .attr("text-anchor", "middle")
        .attr("fill", e.color)
        .attr("font-family", "JetBrains Mono")
        .attr("font-size", small ? 9 : 11)
        .attr("font-weight", 700)
        .attr("letter-spacing", "0.1em")
        .attr("opacity", 0)
        .text(small && e.company.includes(" ") ? e.company.split(" ")[0].toUpperCase() : e.company.toUpperCase())
        .transition()
        .delay(400 + i * 150)
        .duration(600)
        .attr("opacity", 1);
      eras
        .append("line")
        .attr("x1", x0)
        .attr("x2", x0)
        .attr("y1", -margin.top + 8)
        .attr("y2", y.range()[1])
        .attr("stroke", "rgba(255,255,255,0.08)")
        .attr("stroke-dasharray", "3 4");
    });

    // Axis
    const axis = g
      .append("g")
      .attr("transform", `translate(0,${y.range()[1] + 8})`)
      .call(
        d3
          .axisBottom(x)
          .ticks(small ? 5 : 10)
          .tickFormat((d) => `'${String(d).slice(2)}`)
          .tickSize(0),
      );
    axis.select(".domain").remove();
    axis.selectAll("text").attr("fill", "#71717a").attr("font-family", "JetBrains Mono").attr("font-size", 10).attr("dy", "1.2em");

    // Row labels + guides
    const rows = g
      .append("g")
      .selectAll("g")
      .data(stackTimeline)
      .join("g")
      .attr("transform", (d) => `translate(0,${y(d.tech)})`);
    rows
      .append("line")
      .attr("x1", 0)
      .attr("x2", innerW)
      .attr("y1", y.bandwidth() / 2)
      .attr("y2", y.bandwidth() / 2)
      .attr("stroke", "rgba(255,255,255,0.04)");
    rows
      .append("text")
      .attr("x", -12)
      .attr("y", y.bandwidth() / 2)
      .attr("dy", "0.35em")
      .attr("text-anchor", "end")
      .attr("fill", "#a1a1aa")
      .attr("font-family", "JetBrains Mono")
      .attr("font-size", small ? 9.5 : 11.5)
      .text((d) => d.tech);

    // Bars
    const tooltip = d3.select("body").selectAll<HTMLDivElement, null>(".d3-tooltip.stack").data([null]).join("div").attr("class", "d3-tooltip stack").style("opacity", 0);

    type Seg = { tech: string; exp: (typeof experiences)[number]; row: number };
    const segs: Seg[] = stackTimeline.flatMap((t, row) => t.companies.map((c) => ({ tech: t.tech, exp: byId.get(c)!, row })));

    g.append("g")
      .selectAll("rect")
      .data(segs)
      .join("rect")
      .attr("x", (d) => x(d.exp.start) + 2)
      .attr("y", (d) => y(d.tech)!)
      .attr("height", y.bandwidth())
      .attr("rx", y.bandwidth() / 2)
      .attr("fill", (d) => d.exp.color)
      .attr("fill-opacity", 0.85)
      .attr("width", 0)
      .style("cursor", "pointer")
      .on("pointerenter", function (e, d) {
        d3.select(this).attr("fill-opacity", 1).attr("stroke", "#fff").attr("stroke-width", 1);
        tooltip
          .style("opacity", 1)
          .html(`<div style="color:${d.exp.color};font-weight:700">${d.tech}</div><div>${d.exp.company} · ${d.exp.period}</div>`)
          .style("left", `${e.clientX + 14}px`)
          .style("top", `${e.clientY + 14}px`);
      })
      .on("pointermove", (e) => tooltip.style("left", `${e.clientX + 14}px`).style("top", `${e.clientY + 14}px`))
      .on("pointerleave", function () {
        d3.select(this).attr("fill-opacity", 0.85).attr("stroke", null);
        tooltip.style("opacity", 0);
      })
      .transition()
      // Animate chronologically: oldest company first, then row by row
      .delay((d) => 200 + d.row * 40 + (experiences.length - 1 - experiences.indexOf(d.exp)) * 250)
      .duration(900)
      .ease(d3.easeCubicOut)
      .attr("width", (d) => Math.max(0, x(Math.min(d.exp.end, NOW)) - x(d.exp.start) - 4));

    // "Now" marker
    const nowG = g.append("g").attr("transform", `translate(${x(NOW)},0)`).attr("opacity", 0);
    nowG.append("line").attr("y1", -margin.top + 8).attr("y2", y.range()[1]).attr("stroke", "#7cf7d4").attr("stroke-width", 1).attr("stroke-dasharray", "2 3");
    nowG.append("circle").attr("cy", -margin.top + 8).attr("r", 3).attr("fill", "#7cf7d4");
    nowG.transition().delay(1400).duration(500).attr("opacity", 0.8);

    return () => {
      tooltip.style("opacity", 0);
    };
  }, [width, inView]);

  useEffect(() => () => void d3.selectAll(".d3-tooltip.stack").remove(), []);

  return (
    <div ref={wrapRef} className="w-full">
      <svg ref={svgRef} width="100%" role="img" aria-label="Chart of technologies used at each company over time" />
    </div>
  );
}
