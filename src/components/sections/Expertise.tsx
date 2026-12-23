import { motion } from "framer-motion";
import { Activity, Database, Layers, ShieldCheck, Sparkles, Zap, type LucideIcon } from "lucide-react";
import { expertise } from "../../data/resume";
import { TiltCard } from "../ui/TiltCard";

const icons: Record<(typeof expertise)[number]["icon"], LucideIcon> = {
  sparkles: Sparkles,
  zap: Zap,
  database: Database,
  layers: Layers,
  activity: Activity,
  shield: ShieldCheck,
};

const marquee = ["Go", "Java", "Python", "TypeScript", "React", "Kafka", "BigQuery", "GraphQL", "Kubernetes", "D3.js", "Redis", "PostgreSQL", "Next.js", "FastAPI", "Spring Boot", "AWS", "GCP", "Azure"];

export function Expertise() {
  return (
    <section className="relative py-16">
      {/* Infinite marquee */}
      <div className="relative mb-24 overflow-hidden border-y border-white/5 py-6 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <motion.div className="flex w-max gap-12" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, ease: "linear", repeat: Infinity }}>
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-12 whitespace-nowrap text-3xl font-bold text-zinc-700 md:text-5xl">
              {m}
              <span className="text-mint/40">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((e, i) => {
            const Icon = icons[e.icon];
            return (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="h-full p-7">
                  <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-mint/20 to-violet/20 text-mint transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{e.title}</h3>
                  <p className="mt-3 leading-relaxed text-zinc-400">{e.body}</p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
