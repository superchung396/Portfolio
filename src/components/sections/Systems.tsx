import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { SectionHeading } from "../ui/SectionHeading";

/**
 * Animated architecture diagram of the kind of event-driven AI pipeline described in the
 * resume (Shopify Magic): sources → streams → feature pipelines → AI services → APIs → apps.
 * Data "packets" travel along the edges with Framer Motion.
 */

type N = { id: string; x: number; y: number; label: string; sub: string; color: string };

const nodes: N[] = [
  { id: "src", x: 110, y: 90, label: "Commerce data", sub: "products · events", color: "#fbbf24" },
  { id: "db", x: 110, y: 290, label: "PostgreSQL / S3", sub: "OLTP + object store", color: "#fbbf24" },
  { id: "stream", x: 360, y: 190, label: "Kafka · Pub/Sub", sub: "event streams", color: "#60a5fa" },
  { id: "etl", x: 610, y: 90, label: "Feature pipelines", sub: "Python · SQL · BigQuery", color: "#a78bfa" },
  { id: "dq", x: 610, y: 290, label: "Data quality", sub: "schema · lineage", color: "#a78bfa" },
  { id: "ai", x: 860, y: 190, label: "AI services", sub: "Go · Java · Ruby · Node", color: "#7cf7d4" },
  { id: "jobs", x: 860, y: 370, label: "Async jobs", sub: "Redis queues", color: "#7cf7d4" },
  { id: "api", x: 1100, y: 120, label: "GraphQL / REST", sub: "AI workflow APIs", color: "#f472b6" },
  { id: "ui", x: 1100, y: 290, label: "Merchant apps", sub: "React · Next.js", color: "#f472b6" },
];

const edges: [string, string][] = [
  ["src", "stream"],
  ["db", "stream"],
  ["stream", "etl"],
  ["stream", "dq"],
  ["dq", "etl"],
  ["etl", "ai"],
  ["ai", "jobs"],
  ["ai", "api"],
  ["api", "ui"],
  ["jobs", "ui"],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
const W = 1210;
const H = 440;

const path = (a: N, b: N) => {
  const mx = (a.x + b.x) / 2;
  return `M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`;
};

export function Systems() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-150px" });
  const [hover, setHover] = useState<string | null>(null);

  const isLit = (a: string, b: string) => !hover || hover === a || hover === b;

  return (
    <section id="systems" className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionHeading
        index="03"
        eyebrow="Systems"
        title="How I think about platforms"
        subtitle="A simplified view of the event-driven AI pipelines I architect: streaming ingestion, feature engineering, validated data, and AI services exposed through APIs into product. Hover a node to trace its flow."
      />

      <div ref={ref} className="relative overflow-x-auto rounded-3xl glass p-4 md:p-8">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <svg viewBox={`0 0 ${W} ${H}`} className="relative min-w-[860px]" role="img" aria-label="Architecture diagram of an event-driven AI data platform">
          <defs>
            {/* userSpaceOnUse: bounding-box gradients vanish on perfectly vertical paths */}
            <linearGradient id="edge" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
              <stop offset="0%" stopColor="#7cf7d4" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.7" />
            </linearGradient>
          </defs>

          {edges.map(([a, b], i) => {
            const d = path(byId[a], byId[b]);
            const lit = isLit(a, b);
            return (
              <g key={`${a}-${b}`}>
                <motion.path
                  d={d}
                  fill="none"
                  stroke="url(#edge)"
                  strokeWidth={lit ? 1.8 : 1}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={inView ? { pathLength: 1, opacity: lit ? 1 : 0.15 } : {}}
                  transition={{ pathLength: { duration: 1.2, delay: 0.2 + i * 0.12 }, opacity: { duration: 0.3 } }}
                />
                {inView && (
                  <g style={{ opacity: lit ? 1 : 0, transition: "opacity 0.3s" }}>
                    <circle r={3.5} fill={byId[b].color} opacity={0} style={{ filter: `drop-shadow(0 0 6px ${byId[b].color})` }}>
                      <animateMotion dur="2.4s" begin={`${1.5 + i * 0.25}s`} repeatCount="indefinite" path={d} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1" />
                      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur="2.4s" begin={`${1.5 + i * 0.25}s`} repeatCount="indefinite" />
                    </circle>
                  </g>
                )}
              </g>
            );
          })}

          {nodes.map((n, i) => {
            const lit = !hover || hover === n.id || edges.some(([a, b]) => (a === hover && b === n.id) || (b === hover && a === n.id));
            return (
              <motion.g
                key={n.id}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={inView ? { opacity: lit ? 1 : 0.25, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: inView && !hover ? i * 0.1 : 0 }}
                style={{ transformOrigin: `${n.x}px ${n.y}px`, cursor: "pointer" }}
                onPointerEnter={() => setHover(n.id)}
                onPointerLeave={() => setHover(null)}
              >
                <rect x={n.x - 100} y={n.y - 30} width={200} height={60} rx={14} fill="#0d0d18" stroke={n.color} strokeOpacity={hover === n.id ? 0.9 : 0.35} />
                <circle cx={n.x - 80} cy={n.y} r={4} fill={n.color}>
                  <animate attributeName="opacity" values="1;0.3;1" dur="2s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
                </circle>
                <text x={n.x - 66} y={n.y - 4} fill="#fff" fontSize={14} fontWeight={600} fontFamily="Inter">
                  {n.label}
                </text>
                <text x={n.x - 66} y={n.y + 14} fill="#71717a" fontSize={10.5} fontFamily="JetBrains Mono">
                  {n.sub}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["Idempotent by default", "Retries, failure isolation and exactly-once thinking — lessons from trading systems under market volatility."],
          ["Observable everywhere", "Structured logging, distributed tracing and Datadog/Grafana dashboards before the first incident, not after."],
          ["Ship safely, learn fast", "Feature flags, A/B pipelines and CI/CD balance experimentation speed with long-term platform stability."],
        ].map(([t, b], i) => (
          <motion.div
            key={t}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
          >
            <div className="font-mono text-xs text-mint">0{i + 1}</div>
            <div className="mt-2 font-semibold text-white">{t}</div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{b}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
