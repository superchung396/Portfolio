import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { useRef, useState } from "react";
import { profile } from "../../data/resume";
import { Magnetic } from "../ui/Magnetic";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(h2Ref, { once: true, margin: "-60px" });

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-mint/10 via-violet/10 to-amber/5 blur-[120px]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-mint"
        >
          05 — Contact
        </motion.div>
        <h2 ref={h2Ref} className="text-5xl font-extrabold tracking-tighter text-white md:text-7xl">
          {["Let's", "build", "something"].map((w, i) => (
            <span key={w} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span
                className="mr-[0.25em] inline-block"
                initial={{ y: "110%" }}
                animate={inView ? { y: 0 } : undefined}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
          <br />
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="text-gradient inline-block pb-[0.14em]"
              initial={{ y: "110%" }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              that scales.
            </motion.span>
          </span>
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-8 max-w-xl text-lg text-zinc-400"
        >
          Open to Staff and Principal engineering roles working on AI platforms, real-time systems, and products used by millions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.55 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-semibold text-ink transition-colors hover:bg-mint"
            >
              <Mail size={20} /> Say hello
              <ArrowUpRight size={20} className="transition-transform group-hover:rotate-45" />
            </a>
          </Magnetic>
          <button
            onClick={copy}
            className="inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-4 font-mono text-sm text-zinc-300 transition hover:border-mint/50 hover:text-white"
          >
            {profile.email}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={copied ? "y" : "n"} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 90 }}>
                {copied ? <Check size={16} className="text-mint" /> : <Copy size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </motion.div>

        <div className="mt-8 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
          <MapPin size={13} /> {profile.location} · open to remote
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 font-mono text-xs text-zinc-600">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React · TypeScript · Vite · D3 · Framer Motion</span>
      </div>
    </footer>
  );
}
