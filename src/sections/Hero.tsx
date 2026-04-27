import { motion } from "framer-motion";
import { ArrowRight, FileDown, Mail } from "lucide-react";
import { profile } from "../data/content";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[92vh] px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
      <div className="mx-auto max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-cyan-300/85 sm:text-sm"
        >
          Frontend · Product impact
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl"
        >
          <span className="text-gradient">{profile.name}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-4 text-lg text-zinc-200/95 sm:text-xl"
        >
          {profile.title}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          {profile.tagline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/20 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:border-violet-300/60 hover:bg-violet-500/30"
          >
            View projects
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </a>
          <a
            href={profile.resumePath}
            download
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 px-6 py-3 text-sm font-medium text-zinc-100 transition hover:border-white/20 hover:bg-white/10"
          >
            <FileDown className="h-4 w-4 text-violet-300" />
            Download resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/0 px-2 py-3 text-sm font-medium text-zinc-300 transition hover:text-white"
          >
            <Mail className="h-4 w-4" />
            Get in touch
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 h-px max-w-sm bg-gradient-to-r from-violet-500/50 via-cyan-400/30 to-transparent"
        />
      </div>
    </section>
  );
}
