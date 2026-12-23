import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "../../data/resume";
import { ParticleNetwork } from "../d3/ParticleNetwork";
import { Magnetic } from "../ui/Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

function SplitName({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block overflow-hidden pb-2">
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%", rotate: 8 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: delay + i * 0.045, ease }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  );
}

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative my-1 flex h-[1.35em] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.5, ease }}
          className="whitespace-nowrap text-mint"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const codeLines = [
  { t: "const", c: "text-violet" },
  { t: " engineer", c: "text-white" },
  { t: " = {", c: "text-zinc-500" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh items-center overflow-hidden">
      <ParticleNetwork />
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-mint/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-violet/10 blur-[140px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />

      <motion.div style={{ y, opacity, scale }} className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pt-24 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/5 px-4 py-1.5 font-mono text-xs text-mint"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            {profile.title} · 10+ yrs
          </motion.div>

          <h1 className="text-6xl font-extrabold leading-[0.95] tracking-tighter text-white sm:text-7xl md:text-8xl">
            <SplitName text={profile.firstName} delay={0.2} />
            <br />
            {/* background-clip:text can't paint through transformed children, so reveal the word as one unit */}
            <span className="inline-block overflow-hidden">
              <motion.span
                className="text-gradient inline-block pb-[0.14em] pr-[0.04em]"
                initial={{ y: "110%", rotate: 4 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 1, delay: 0.5, ease }}
              >
                {profile.lastName}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, ease }}
            className="mt-8 max-w-xl text-xl leading-relaxed text-zinc-400 md:text-2xl"
          >
            I design and build
            <RotatingRole />
            across fintech, healthcare and global commerce.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-mint"
              >
                View my work
                <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white transition hover:border-mint/60 hover:text-mint">
                Get in touch
              </a>
            </Magnetic>
            <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
              <MapPin size={14} /> {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Code card */}
        <motion.div
          initial={{ opacity: 0, x: 40, rotateY: -15 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ delay: 0.8, duration: 1.1, ease }}
          style={{ transformPerspective: 1000 }}
          className="glow-border hidden rounded-2xl lg:block"
        >
          <div className="glass rounded-2xl p-6 font-mono text-[13px] leading-7 shadow-2xl shadow-black/50">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-amber/70" />
              <span className="h-3 w-3 rounded-full bg-mint/70" />
              <span className="ml-3 text-xs text-zinc-500">aaron.ts</span>
            </div>
            <div>
              {codeLines.map((l, i) => (
                <span key={i} className={l.c}>
                  {l.t}
                </span>
              ))}
            </div>
            {[
              ["role", `"${profile.title}"`],
              ["now", `"Shopify Magic · AI"`],
              ["before", `["Teladoc", "Robinhood"]`],
              ["loves", `["Kafka", "Go", "React", "D3"]`],
              ["ships", `"systems for millions"`],
            ].map(([k, v], i) => (
              <motion.div key={k} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4 + i * 0.15 }} className="pl-5">
                <span className="text-sky-300">{k}</span>
                <span className="text-zinc-500">: </span>
                <span className="text-amber">{v}</span>
                <span className="text-zinc-500">,</span>
              </motion.div>
            ))}
            <div className="text-zinc-500">
              {"}"};
              <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-mint" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-zinc-500 hover:text-mint"
        aria-label="Scroll down"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
