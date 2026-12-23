import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile, stats, type Stat } from "../../data/resume";
import { SectionHeading } from "../ui/SectionHeading";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toString());
  const [scrambled, setScrambled] = useState(stat.text ? stat.text.replace(/./g, "·") : "");

  useEffect(() => {
    if (!inView) return;
    if (stat.value !== undefined) {
      const c = animate(mv, stat.value, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });
      return () => c.stop();
    }
    // Text "decode" effect
    const target = stat.text!;
    let frame = 0;
    const id = setInterval(() => {
      frame++;
      setScrambled(
        target
          .split("")
          .map((ch, i) => (i < frame / 3 ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (frame / 3 >= target.length) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [inView, stat, mv]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {stat.value !== undefined ? (
        <>
          <motion.span>{rounded}</motion.span>
          {stat.suffix}
        </>
      ) : (
        scrambled
      )}
    </span>
  );
}

const words = profile.summary.split(" ");

export function About() {
  const pRef = useRef<HTMLParagraphElement>(null);
  const inView = useInView(pRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionHeading index="01" eyebrow="About" title="Engineer. Architect. Owner." />

      <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p ref={pRef} className="text-2xl font-medium leading-relaxed text-zinc-500 md:text-[1.7rem]">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ color: "#52525b" }}
                animate={inView ? { color: "#e4e4e7" } : {}}
                transition={{ delay: i * 0.025, duration: 0.4 }}
                className="mr-[0.25em] inline-block"
              >
                {w}
              </motion.span>
            ))}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 inline-flex items-center gap-4 rounded-2xl glass px-5 py-4"
          >
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-violet/15 text-violet">
              <GraduationCap size={22} />
            </div>
            <div>
              <div className="font-semibold text-white">{profile.education.school}</div>
              <div className="font-mono text-xs text-zinc-500">
                {profile.education.degree} · {profile.education.period}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-4 self-start">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl glass p-6"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-mint/10 blur-2xl transition-all duration-500 group-hover:bg-mint/25" />
              <div className={`font-bold text-white ${s.text ? "text-3xl" : "text-5xl"}`}>
                <Counter stat={s} />
              </div>
              <div className="mt-3 text-sm leading-snug text-zinc-400">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
