import { motion } from "framer-motion";
import { skills } from "../data/content";
import { SectionTitle } from "../components/SectionTitle";
import { Box, Braces, Database, Layers, Wrench } from "lucide-react";

const icons: Record<string, typeof Box> = {
  Frontend: Braces,
  "State & data": Layers,
  "Backend & databases": Database,
  "Tools & platform": Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          eyebrow="Stack"
          title="Skills"
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {(Object.keys(skills) as (keyof typeof skills)[]).map((category, i) => {
            const Icon = icons[category] ?? Box;
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="glass rounded-2xl p-5"
              >
                <div className="mb-4 flex items-center gap-2.5 text-zinc-100">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-violet-500/10 text-violet-200">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <h3 className="font-display text-sm font-semibold sm:text-base">{category}</h3>
                </div>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {skills[category].map((s) => (
                    <li
                      key={s}
                      className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/5 px-2.5 py-2 text-sm text-zinc-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400/80 to-violet-400/80" />
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
