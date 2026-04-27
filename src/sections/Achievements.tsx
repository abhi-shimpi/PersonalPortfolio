import { motion } from "framer-motion";
import { achievements, certifications } from "../data/content";
import { SectionTitle } from "../components/SectionTitle";
import { Award, Sparkles ,ExternalLink} from "lucide-react";

export function Achievements() {
  return (
    <section id="achievements" className="px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionTitle eyebrow="Highlights" title="Achievements" />
        <ul className="space-y-4">
          {achievements.map((a:any, i) => (
            <motion.li
              key={a.label}
              initial={{ opacity: 0, x: -6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="glass flex gap-3 rounded-xl p-4"
            >
              <span className="mt-0.5 text-violet-300">
                <Sparkles className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="font-medium text-zinc-100">{a.label}</p>
                <p className="mt-0.5 text-sm text-zinc-400">{a.detail}</p>
                {a.link && (
                  <a href={a.link} target="_blank" rel="noreferrer" className="text-sm text-violet-500 inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-300">
                     {a.linkText} 
                     <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
        <div className="mt-10">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-500">Certifications</p>
          <ul className="space-y-2">
            {certifications.map((c, i) => (
              <motion.li
                key={c.name}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i, duration: 0.3 }}
                className="flex gap-2 rounded-lg border border-white/6 bg-white/[0.02] px-3 py-2.5 text-sm text-zinc-300"
              >
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/80" aria-hidden />
                {c.name}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
