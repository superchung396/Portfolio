import * as d3 from "d3";
import { useEffect, useRef } from "react";

type P = d3.SimulationNodeDatum & { r: number; hue: number; vxBias: number; vyBias: number };

/**
 * A canvas-rendered "data network": nodes are driven by a d3-force simulation,
 * neighbours are found with a d3 quadtree and linked, and the cursor pushes nodes away.
 */
export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    const LINK = 130;

    let nodes: P[] = [];
    const sim = d3.forceSimulation<P>().alphaDecay(0).velocityDecay(0.08).stop();

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(140, Math.max(45, (width * height) / 11000)));
      nodes = d3.range(count).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.6,
        hue: Math.random(),
        vxBias: (Math.random() - 0.5) * 0.25,
        vyBias: (Math.random() - 0.5) * 0.25,
      }));
      sim.nodes(nodes);
    };

    // Custom forces: gentle drift, cursor repulsion, soft wrap-around.
    sim
      .force("collide", d3.forceCollide<P>().radius(14).strength(0.05))
      .force("drift", () => {
        for (const n of nodes) {
          n.vx = (n.vx ?? 0) * 0.96 + n.vxBias * 0.04;
          n.vy = (n.vy ?? 0) * 0.96 + n.vyBias * 0.04;
        }
      })
      .force("mouse", () => {
        if (!mouse.active) return;
        for (const n of nodes) {
          const dx = n.x! - mouse.x;
          const dy = n.y! - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 160 * 160 && d2 > 1) {
            const f = (1 - Math.sqrt(d2) / 160) * 0.9;
            n.vx! += (dx / Math.sqrt(d2)) * f;
            n.vy! += (dy / Math.sqrt(d2)) * f;
          }
        }
      });

    const color = (t: number, a: number) => {
      const c = d3.color(d3.interpolateRgb("#7cf7d4", "#a78bfa")(t))!;
      c.opacity = a;
      return c.formatRgb();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const n of nodes) {
        if (n.x! < -20) n.x = width + 20;
        if (n.x! > width + 20) n.x = -20;
        if (n.y! < -20) n.y = height + 20;
        if (n.y! > height + 20) n.y = -20;
      }

      const qt = d3.quadtree<P>().x((d) => d.x!).y((d) => d.y!).addAll(nodes);
      ctx.lineWidth = 0.6;
      for (const a of nodes) {
        qt.visit((quad, x0, y0, x1, y1) => {
          if (!("length" in quad)) {
            let q: d3.QuadtreeLeaf<P> | undefined = quad;
            do {
              const b = q.data;
              if (b !== a && a.index! < b.index!) {
                const d = Math.hypot(a.x! - b.x!, a.y! - b.y!);
                if (d < LINK) {
                  ctx.strokeStyle = color((a.hue + b.hue) / 2, (1 - d / LINK) * 0.35);
                  ctx.beginPath();
                  ctx.moveTo(a.x!, a.y!);
                  ctx.lineTo(b.x!, b.y!);
                  ctx.stroke();
                }
              }
            } while ((q = q.next));
          }
          return x0 > a.x! + LINK || x1 < a.x! - LINK || y0 > a.y! + LINK || y1 < a.y! - LINK;
        });
      }

      // Links from cursor to nearby nodes
      if (mouse.active) {
        for (const n of nodes) {
          const d = Math.hypot(n.x! - mouse.x, n.y! - mouse.y);
          if (d < 200) {
            ctx.strokeStyle = color(n.hue, (1 - d / 200) * 0.5);
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x!, n.y!);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = color(n.hue, 0.9);
        ctx.beginPath();
        ctx.arc(n.x!, n.y!, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    let timer: d3.Timer | null = null;
    if (reduced) {
      draw();
    } else {
      timer = d3.timer(() => {
        sim.tick();
        draw();
      });
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = mouse.y >= 0 && mouse.y <= r.height;
    };
    const onLeave = () => (mouse.active = false);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });
    ro.observe(canvas.parentElement!);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);

    return () => {
      timer?.stop();
      sim.stop();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0" />;
}
