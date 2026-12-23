import { motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import { useState } from "react";
import { experiences, skillGroups } from "../../data/resume";
import { SkillGraph } from "../d3/SkillGraph";
import { StackEvolution } from "../d3/StackEvolution";
import { SectionHeading } from "../ui/SectionHeading";

export function Skills() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionHeading
        index="04"
        eyebrow="Skills"
        title="A full-stack, polyglot toolkit"
        subtitle="Ten languages, every layer of the stack, three clouds. Drag the nodes, hover to trace connections, or filter by category."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <FilterChip label="All" color="#ffffff" active={active === null} onClick={() => setActive(null)} />
        {skillGroups.map((g) => (
          <FilterChip key={g.group} label={g.group} color={g.color} active={active === g.group} onClick={() => setActive((a) => (a === g.group ? null : g.group))} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-3xl glass"
      >
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute left-5 top-5 z-10 flex items-center gap-2 font-mono text-[11px] text-zinc-500">
          <MousePointer2 size={12} /> drag · hover · explore
        </div>
        <SkillGraph activeGroup={active} />
      </motion.div>

      <div className="mt-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white md:text-3xl">Stack evolution</h3>
            <p className="mt-2 max-w-xl text-zinc-400">Core technologies across each chapter of my career — hover a bar for details.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            {[...experiences].reverse().map((e) => (
              <span key={e.id} className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: e.color }} />
                {e.company}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-3xl glass p-4 md:p-8">
          <StackEvolution />
        </div>
      </div>
    </section>
  );
}

function FilterChip({ label, color, active, onClick }: { label: string; color: string; active: boolean; onClick: () => void }) {
  return (
    <motion.button
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      className={`relative rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${active ? "text-ink" : "border-white/10 text-zinc-400 hover:text-white"}`}
      style={{ borderColor: active ? color : undefined }}
    >
      {active && <motion.span layoutId="skill-chip" className="absolute inset-0 rounded-full" style={{ background: color }} transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
      <span className="relative inline-flex items-center gap-2">
        {!active && <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />}
        {label}
      </span>
    </motion.button>
  );
}
