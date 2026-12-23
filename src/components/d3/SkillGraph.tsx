import * as d3 from "d3";
import { useEffect, useRef } from "react";
import { skillGroups } from "../../data/resume";
import { useElementSize } from "../../hooks/useElementSize";

type Node = d3.SimulationNodeDatum & {
  id: string;
  label: string;
  group: string;
  color: string;
  kind: "core" | "hub" | "skill";
  r: number;
};
type Link = d3.SimulationLinkDatum<Node> & { kind: "core" | "skill" };

/** Draggable, force-directed graph: you → skill categories → individual skills. */
export function SkillGraph({ activeGroup }: { activeGroup: string | null }) {
  const [wrapRef, { width }] = useElementSize<HTMLDivElement>();
  const svgRef = useRef<SVGSVGElement>(null);
  const activeRef = useRef(activeGroup);
  const height = width < 640 ? 720 : 640;

  useEffect(() => {
    if (!width) return;
    const small = width < 640;
    const nodes: Node[] = [{ id: "core", label: "AC", group: "core", color: "#ffffff", kind: "core", r: small ? 26 : 34 }];
    const links: Link[] = [];

    for (const g of skillGroups) {
      const hubId = `hub-${g.group}`;
      nodes.push({ id: hubId, label: g.group, group: g.group, color: g.color, kind: "hub", r: small ? 9 : 12 });
      links.push({ source: "core", target: hubId, kind: "core" });
      for (const s of g.items) {
        const id = `${g.group}-${s}`;
        nodes.push({ id, label: s, group: g.group, color: g.color, kind: "skill", r: small ? 3.5 : 4.5 });
        links.push({ source: hubId, target: id, kind: "skill" });
      }
    }

    const groupIndex = new Map(skillGroups.map((g, i) => [g.group, i]));
    const rx = width * (small ? 0.28 : 0.33);
    const ry = height * (small ? 0.36 : 0.32);
    const anchor = (d: Node) => {
      if (d.kind === "core") return { x: width / 2, y: height / 2 };
      const a = (groupIndex.get(d.group)! / skillGroups.length) * Math.PI * 2 - Math.PI / 2;
      return { x: width / 2 + Math.cos(a) * rx, y: height / 2 + Math.sin(a) * ry };
    };
    // Seed positions near anchors for a calmer initial layout
    for (const n of nodes) {
      const p = anchor(n);
      n.x = p.x + (Math.random() - 0.5) * 40;
      n.y = p.y + (Math.random() - 0.5) * 40;
    }

    const svg = d3.select(svgRef.current!).attr("viewBox", `0 0 ${width} ${height}`);
    svg.selectAll("*").remove();

    const defs = svg.append("defs");
    const glow = defs.append("filter").attr("id", "glow").attr("x", "-50%").attr("y", "-50%").attr("width", "200%").attr("height", "200%");
    glow.append("feGaussianBlur").attr("stdDeviation", 4).attr("result", "b");
    const merge = glow.append("feMerge");
    merge.append("feMergeNode").attr("in", "b");
    merge.append("feMergeNode").attr("in", "SourceGraphic");

    const g = svg.append("g");

    const sim = d3
      .forceSimulation<Node>(nodes)
      .force(
        "link",
        d3
          .forceLink<Node, Link>(links)
          .id((d) => d.id)
          .distance((l) => (l.kind === "core" ? (small ? 110 : 160) : small ? 42 : 60))
          .strength((l) => (l.kind === "core" ? 0.05 : 0.7)),
      )
      .force("charge", d3.forceManyBody<Node>().strength((d) => (d.kind === "skill" ? -60 : -500)))
      .force("collide", d3.forceCollide<Node>().radius((d) => (d.kind === "skill" ? (small ? 22 : 30) : d.r + 18)))
      .force("center", d3.forceCenter(width / 2, height / 2))
      // Anchor each category hub to its own slot on an ellipse so clusters don't tangle
      .force("x", d3.forceX<Node>((d) => anchor(d).x).strength((d) => (d.kind === "hub" ? 0.5 : d.kind === "core" ? 0.3 : 0.02)))
      .force("y", d3.forceY<Node>((d) => anchor(d).y).strength((d) => (d.kind === "hub" ? 0.5 : d.kind === "core" ? 0.3 : 0.03)));

    const link = g
      .append("g")
      .selectAll<SVGLineElement, Link>("line")
      .data(links)
      .join("line")
      .attr("stroke", (l) => (l.target as Node).color ?? "#fff")
      .attr("stroke-opacity", (l) => (l.kind === "core" ? 0.35 : 0.18))
      .attr("stroke-width", (l) => (l.kind === "core" ? 1.4 : 0.8));

    const node = g
      .append("g")
      .selectAll<SVGGElement, Node>("g")
      .data(nodes)
      .join("g")
      .attr("cursor", "grab")
      .attr("opacity", 0);

    node.transition().delay((_, i) => i * 12).duration(600).attr("opacity", 1);

    node
      .filter((d) => d.kind !== "skill")
      .append("circle")
      .attr("r", (d) => d.r + 10)
      .attr("fill", (d) => d.color)
      .attr("opacity", 0.12)
      .attr("filter", "url(#glow)");

    node
      .append("circle")
      .attr("class", "dot")
      .attr("r", (d) => d.r)
      .attr("fill", (d) => (d.kind === "core" ? "#0d0d18" : d.color))
      .attr("stroke", (d) => (d.kind === "core" ? "#7cf7d4" : "none"))
      .attr("stroke-width", 1.5);

    node
      .append("text")
      .text((d) => d.label)
      .attr("text-anchor", "middle")
      .attr("dy", (d) => (d.kind === "core" ? "0.35em" : d.kind === "hub" ? -d.r - 10 : d.r + 13))
      .attr("fill", (d) => (d.kind === "core" ? "#7cf7d4" : d.kind === "hub" ? "#fff" : "#a1a1aa"))
      .attr("font-family", (d) => (d.kind === "hub" ? "Inter" : "JetBrains Mono"))
      .attr("font-weight", (d) => (d.kind === "skill" ? 400 : 700))
      .attr("font-size", (d) => (d.kind === "core" ? (small ? 14 : 18) : d.kind === "hub" ? (small ? 11 : 13) : small ? 9 : 10.5))
      .style("pointer-events", "none")
      .style("user-select", "none");

    // Hover: highlight a node and its neighbours
    const neighbours = new Map<string, Set<string>>();
    for (const l of links) {
      const s = typeof l.source === "string" ? l.source : (l.source as Node).id;
      const t = typeof l.target === "string" ? l.target : (l.target as Node).id;
      if (!neighbours.has(s)) neighbours.set(s, new Set());
      if (!neighbours.has(t)) neighbours.set(t, new Set());
      neighbours.get(s)!.add(t);
      neighbours.get(t)!.add(s);
    }

    const applyFocus = (focus: ((n: Node) => boolean) | null) => {
      node.transition().duration(250).attr("opacity", (d) => (!focus || focus(d) ? 1 : 0.12));
      link
        .transition()
        .duration(250)
        .attr("stroke-opacity", (l) => {
          const t = l.target as Node;
          const s = l.source as Node;
          if (!focus) return l.kind === "core" ? 0.35 : 0.18;
          return focus(t) && focus(s) ? 0.7 : 0.04;
        });
    };
    const groupFocus = () => (activeRef.current ? (n: Node) => n.group === activeRef.current || n.kind === "core" : null);

    node
      .on("pointerenter", (_, d) => {
        const set = neighbours.get(d.id)!;
        applyFocus((n) => n.id === d.id || set.has(n.id) || (d.kind === "skill" && n.kind === "core"));
        d3.select(_.currentTarget as SVGGElement).select(".dot").transition().duration(200).attr("r", d.r * 1.6);
      })
      .on("pointerleave", (e, d) => {
        applyFocus(groupFocus());
        d3.select(e.currentTarget as SVGGElement).select(".dot").transition().duration(200).attr("r", d.r);
      });

    node.call(
      d3
        .drag<SVGGElement, Node>()
        .on("start", (e, d) => {
          if (!e.active) sim.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (e, d) => {
          d.fx = e.x;
          d.fy = e.y;
        })
        .on("end", (e, d) => {
          if (!e.active) sim.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        }),
    );

    // Keep nodes (and their centred labels) inside the canvas
    const padX = small ? 46 : 40;
    const padY = 30;
    sim.on("tick", () => {
      for (const n of nodes) {
        n.x = Math.max(padX, Math.min(width - padX, n.x!));
        n.y = Math.max(padY, Math.min(height - padY, n.y!));
      }
      link
        .attr("x1", (l) => (l.source as Node).x!)
        .attr("y1", (l) => (l.source as Node).y!)
        .attr("x2", (l) => (l.target as Node).x!)
        .attr("y2", (l) => (l.target as Node).y!);
      node.attr("transform", (d) => `translate(${d.x},${d.y})`);
    });

    // Expose focus function for the activeGroup effect
    (svgRef.current as SVGSVGElement & { __focus?: () => void }).__focus = () => applyFocus(groupFocus());
    applyFocus(groupFocus());

    return () => {
      sim.stop();
    };
  }, [width, height]);

  useEffect(() => {
    activeRef.current = activeGroup;
    (svgRef.current as (SVGSVGElement & { __focus?: () => void }) | null)?.__focus?.();
  }, [activeGroup]);

  return (
    <div ref={wrapRef} className="w-full">
      <svg ref={svgRef} width="100%" height={height} role="img" aria-label="Interactive graph of technical skills grouped by category" />
    </div>
  );
}
