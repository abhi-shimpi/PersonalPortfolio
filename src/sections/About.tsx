import { motion } from "framer-motion";
import { aboutSummary } from "../data/content";
import { SectionTitle } from "../components/SectionTitle";

export function About() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionTitle eyebrow="At a glance" title="Professional summary" />
        <ul className="space-y-4 text-base leading-relaxed text-zinc-300">
          {aboutSummary.map((line, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="flex gap-3"
            >
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-violet-400/80" />
              {line}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
