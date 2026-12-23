import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type Props = { index: string; eyebrow: string; title: string; subtitle?: string };

export function SectionHeading({ index, eyebrow, title, subtitle }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div className="mb-14 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-mint"
      >
        <span className="text-zinc-500">{index}</span>
        <motion.span
          className="h-px bg-mint/60"
          initial={{ width: 0 }}
          whileInView={{ width: 40 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
        {eyebrow}
      </motion.div>
      {/* Observe the (unclipped) h2, not the translated span — a span pushed outside an
          overflow-hidden parent never intersects, so whileInView on it would never fire. */}
      <h2 ref={ref} className="overflow-hidden pb-1 text-4xl font-bold tracking-tight text-white md:text-5xl">
        <motion.span
          className="block"
          initial={{ y: "110%" }}
          animate={inView ? { y: 0 } : undefined}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.span>
      </h2>
      {subtitle && (
        <motion.p
          className="mt-5 text-lg leading-relaxed text-zinc-400"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
