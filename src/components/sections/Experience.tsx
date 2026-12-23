import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import { experiences, type Experience as Exp } from "../../data/resume";
import { SectionHeading } from "../ui/SectionHeading";

function ExperienceCard({ exp, index }: { exp: Exp; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const visible = open ? exp.highlights : exp.highlights.slice(0, 3);

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-9 md:pl-20"
    >
      {/* Timeline node */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.2 }}
        className="absolute left-[1px] top-2 h-4 w-4 rounded-full border-2 md:left-[25px]"
        style={{ borderColor: exp.color, background: "#07070d", boxShadow: `0 0 20px ${exp.color}` }}
      />

      <div className="group relative overflow-hidden rounded-3xl glass p-5 sm:p-7 md:p-10">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl transition-opacity duration-700 group-hover:opacity-40"
          style={{ background: exp.color }}
        />

        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: exp.color }}>
              {exp.domain}
            </div>
            <h3 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{exp.company}</h3>
            <div className="mt-1 text-lg text-zinc-300">{exp.role}</div>
          </div>
          <div className="rounded-full border border-white/10 px-4 py-1.5 font-mono text-xs text-zinc-400">{exp.period}</div>
        </div>

        <p className="relative mt-6 max-w-3xl text-base leading-relaxed text-zinc-400 md:text-lg">{exp.headline}</p>

        <motion.ul layout className="relative mt-8 grid gap-4 md:grid-cols-2">
          <AnimatePresence initial={false}>
            {visible.map((h, i) => (
              <motion.li
                layout
                key={h.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-colors hover:border-white/15"
              >
                <div className="mb-1.5 flex items-center gap-2 font-semibold text-white">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: exp.color }} />
                  {h.title}
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">{h.body}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {exp.highlights.length > 3 && (
          <button
            onClick={() => setOpen((o) => !o)}
            className="relative mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition hover:text-white"
          >
            {open ? "Show less" : `Show ${exp.highlights.length - 3} more`}
            <motion.span animate={{ rotate: open ? 180 : 0 }}>
              <ChevronDown size={14} />
            </motion.span>
          </button>
        )}

        <div className="relative mt-8 flex flex-wrap gap-2">
          {exp.stack.map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.03 }}
              whileHover={{ y: -3, borderColor: exp.color, color: "#fff" }}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-400"
            >
              {s}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title="A decade of high-stakes systems"
        subtitle="From real-time trading to national-scale telehealth to AI-powered commerce — owning complex platforms end-to-end."
      />
      <div ref={ref} className="relative space-y-12">
        <div className="absolute bottom-0 left-2 top-0 w-px bg-white/10 md:left-8" />
        <motion.div className="absolute bottom-0 left-2 top-0 w-px origin-top bg-gradient-to-b from-mint via-violet to-amber md:left-8" style={{ scaleY }} />
        {experiences.map((e, i) => (
          <ExperienceCard key={e.id} exp={e} index={i} />
        ))}
      </div>
    </section>
  );
}
