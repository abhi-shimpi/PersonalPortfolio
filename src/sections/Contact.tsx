import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { cta, profile } from "../data/content";
import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { cn } from "../lib/cn";

const mailBase = `mailto:${profile.email}`;
const mailHire = `${mailBase}?subject=${encodeURIComponent("Frontend role — [Company]")}`;
const mailGeneral = mailBase;

function CtaButton({
  href,
  children,
  download,
  variant = "secondary",
  className,
  icon: Icon,
}: {
  href: string;
  children: ReactNode;
  download?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  icon?: typeof Mail;
}) {
  return (
    <motion.a
      href={href}
      download={download}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition",
        "focus:outline focus:outline-2 focus:outline-violet-400 focus:outline-offset-2",
        variant === "primary" &&
          "border border-fuchsia-400/30 bg-gradient-to-r from-violet-600/80 to-fuchsia-600/70 text-white shadow-lg shadow-violet-500/20 hover:shadow-xl hover:shadow-fuchsia-500/15",
        variant === "secondary" &&
          "border border-white/12 bg-white/5 text-zinc-100 hover:border-violet-400/35 hover:bg-white/10",
        variant === "ghost" && "border border-white/8 bg-white/[0.03] text-zinc-200 hover:border-cyan-500/30 hover:bg-cyan-500/10",
        className
      )}
    >
      {Icon && <Icon className="h-4 w-4 shrink-0 opacity-90" aria-hidden />}
      {children}
    </motion.a>
  );
}

const SECTION_ID = "contact";

export function Contact() {
  return (
    <section
      id={SECTION_ID}
      className="relative scroll-mt-20 px-4 py-20 sm:px-6"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 0.5, ease: [0.22, 0.8, 0.24, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/60 shadow-2xl shadow-violet-950/30"
        >
          {/* Highlighted background layers */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_50%_-20%,rgba(139,92,246,0.22),transparent_55%)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/12 via-transparent to-cyan-500/10"
            aria-hidden
          />
          <motion.div
            className="pointer-events-none absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl"
            aria-hidden
            animate={{ opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-fuchsia-500/10 blur-3xl"
            aria-hidden
            animate={{ opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative px-5 py-12 sm:px-10 sm:py-14">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <motion.p
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-emerald-200/95"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/50 opacity-50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {cta.availabilityLabel}
              </motion.p>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-zinc-200"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition group-hover:border-violet-500/30 group-hover:text-white">
                  <Github className="h-4 w-4" />
                </span>
                <span className="hidden sm:inline">GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" aria-hidden />
              </a>
            </div>

            <h2
              id="cta-heading"
              className="mt-6 max-w-3xl font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl"
            >
              {cta.headline}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {cta.valueProp}
            </p>

            <div
              className="mt-9 flex max-w-2xl flex-col gap-3 sm:flex-row sm:flex-wrap"
              role="group"
              aria-label="Contact actions"
            >
              <CtaButton href={mailHire} variant="primary" icon={Sparkles} className="min-w-[10rem]">
                Hire me
              </CtaButton>
              <CtaButton
                href={profile.resumePath}
                download
                variant="secondary"
                icon={FileText}
                className="min-w-[10rem]"
              >
                View resume
              </CtaButton>
              <CtaButton href={mailGeneral} variant="secondary" icon={Mail} className="min-w-[10rem]">
                Email me
              </CtaButton>
              <CtaButton
                href={profile.social.linkedin}
                variant="ghost"
                icon={Linkedin}
                className="min-w-[10rem]"
              >
                Connect on LinkedIn
              </CtaButton>
            </div>

            <p className="mt-10 text-sm font-medium text-violet-200/90">{cta.closingLine}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm text-zinc-500">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden />
                {profile.location}
              </span>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 text-zinc-500 transition hover:text-zinc-300"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden />
                {profile.phone}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
