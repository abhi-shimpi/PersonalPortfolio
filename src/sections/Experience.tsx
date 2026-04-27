import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experience, type Experience, type ExperienceBulletKind } from "../data/content";
import { SectionTitle } from "../components/SectionTitle";
import { BarChart2, Box, Sparkles, Zap } from "lucide-react";
import { cn } from "../lib/cn";
import { AccentText } from "../components/AccentText";

const kindConfig: Record<
  ExperienceBulletKind,
  { label: string; Icon: typeof Zap; className: string }
> = {
  performance: {
    label: "Performance & quality",
    Icon: Zap,
    className: "text-amber-200/90 border-amber-500/20 bg-amber-500/10",
  },
  data: {
    label: "Data & visualization",
    Icon: BarChart2,
    className: "text-cyan-200/90 border-cyan-500/20 bg-cyan-500/10",
  },
  architecture: {
    label: "Architecture & platform",
    Icon: Box,
    className: "text-violet-200/90 border-violet-500/20 bg-violet-500/10",
  },
  product: {
    label: "Product & delivery",
    Icon: Sparkles,
    className: "text-fuchsia-200/90 border-fuchsia-500/20 bg-fuchsia-500/10",
  },
};

type PanelProps = {
  exp: Experience;
  panelId: string;
  labelledBy: string;
};

function ExperiencePanel({ exp, panelId, labelledBy }: PanelProps) {
  return (
    <motion.div
      key={exp.id}
      id={panelId}
      role="tabpanel"
      aria-labelledby={labelledBy}
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.3, ease: [0.22, 0.8, 0.24, 1] }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-950/90 via-slate-950/50 to-violet-950/20 p-5 shadow-2xl shadow-violet-950/30 sm:p-7"
    >
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-violet-500/5 blur-3xl" />
      <div className="relative flex flex-col gap-1 border-b border-white/10 pb-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex items-start gap-3">
          {exp.logo ? (
            <img
              src={exp.logo}
              alt=""
              className="h-12 w-12 rounded-xl border border-white/10 object-cover"
            />
          ) : (
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-violet-500/15 text-sm font-semibold text-violet-100"
              aria-hidden
            >
              {exp.company.slice(0, 1)}
            </div>
          )}
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
              {exp.role}
            </h3>
            <p className="text-sm font-medium text-violet-200/95">{exp.company}</p>
            {exp.location && <p className="text-xs text-zinc-500">{exp.location}</p>}
            <p className="mt-1 text-xs text-zinc-400">
              {exp.start} <span className="text-zinc-600">—</span> {exp.end}
            </p>
          </div>
        </div>
      </div>
      <p className="relative mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">{exp.context}</p>
      {exp.metrics.length > 0 && (
        <div
          className="relative mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2"
          aria-label="Key metrics"
        >
          {exp.metrics.map((m) => (
            <div
              key={m.value + m.label}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5"
            >
              <p className="font-display text-lg font-bold tracking-tight text-cyan-200/95 sm:text-xl">
                {m.value}
              </p>
              <p className="text-xs leading-snug text-zinc-500">{m.label}</p>
            </div>
          ))}
        </div>
      )}
      <ul className="relative mt-5 space-y-3">
        {exp.highlights.map((item, index) => {
          const { Icon, className: kindClass, label: kindLabel } = kindConfig[item.kind];
          return (
            <li key={index}>
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * index, duration: 0.3 }}
                className="group flex gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3 transition hover:border-violet-500/15 hover:bg-violet-500/[0.04] sm:gap-3"
              >
                <span
                  className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border", kindClass)}
                  title={kindLabel}
                >
                  <Icon className="h-4 w-4" strokeWidth={2} aria-hidden />
                </span>
                <p className="text-sm leading-relaxed text-zinc-300 sm:text-[0.95rem]">
                  <AccentText text={item.text} />
                </p>
              </motion.div>
            </li>
          );
        })}
      </ul>
      <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4" aria-label="Technologies">
        {exp.tech.map((t) => (
          <span
            key={t}
            className="inline-flex items-center rounded-md border border-violet-500/20 bg-violet-500/5 px-2.5 py-0.5 text-xs font-medium text-violet-100/95"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

const SECTION_HEADING_ID = "work-experience-heading";
const PANEL_ID = "work-experience-panel";

export function Experience() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const current = experience[active];
  const tabId = (i: number) => `${String(baseId)}-tab-${i}`;

  return (
    <section
      className="px-4 py-20 sm:px-6"
      id="experience"
      aria-labelledby={SECTION_HEADING_ID}
    >
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          eyebrow="The proof"
          id={SECTION_HEADING_ID}
          title="Work experience"
        >
          <span className="text-zinc-400">
            Real ownership in telecom, fintech, L&amp;D, and public sites—skim the metrics, then the impact bullets.
          </span>
        </SectionTitle>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="relative lg:col-span-4">
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-500 max-lg:sr-only">
              Select role
            </p>
            <p className="mb-2 text-xs text-zinc-500 lg:sr-only">Choose a company to view impact.</p>
            <div className="relative">
              <div
                className="pointer-events-none absolute left-5 top-2 bottom-2 hidden w-px bg-gradient-to-b from-violet-500/45 via-violet-500/20 to-violet-500/5 lg:block"
                aria-hidden
              />
            <ol
              className="relative z-[1] flex max-lg:gap-2 max-lg:overflow-x-auto max-lg:pb-1 max-lg:[-ms-overflow-style:none] max-lg:[scrollbar-width:none] max-lg:[&::-webkit-scrollbar]:hidden lg:mr-0 lg:block lg:space-y-4"
              role="tablist"
              aria-label="Work experience roles"
            >
              {experience.map((exp, i) => {
                const isActive = i === active;
                return (
                  <li key={exp.id} className="relative z-[1] min-w-0 max-lg:shrink-0">
                    <button
                      type="button"
                      id={tabId(i)}
                      role="tab"
                      tabIndex={isActive ? 0 : -1}
                      aria-selected={isActive}
                      aria-controls={PANEL_ID}
                      onClick={() => setActive(i)}
                      className={cn(
                        "w-full text-left",
                        isActive
                          ? "max-lg:rounded-full max-lg:border max-lg:border-violet-400/50 max-lg:bg-violet-500/20 max-lg:px-3 max-lg:py-1.5"
                          : "max-lg:rounded-full max-lg:border max-lg:border-white/10 max-lg:bg-white/5 max-lg:px-3 max-lg:py-1.5"
                      )}
                    >
                      <span className="flex w-full max-lg:min-w-0 max-lg:items-center">
                        <span
                          className={cn(
                            "mr-3 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 text-xs font-semibold max-lg:sr-only",
                            isActive
                              ? "border-violet-400/50 bg-slate-950/80 ring-1 ring-violet-400/20"
                              : "border-white/10 bg-white/5"
                          )}
                        >
                          {exp.logo ? (
                            <img src={exp.logo} alt="" className="h-10 w-10 object-cover" />
                          ) : (
                            <span className="text-violet-200/80" aria-hidden>
                              {i + 1}
                            </span>
                          )}
                        </span>
                        <span
                          className={cn(
                            "min-w-0 flex-1 max-lg:py-0.5 max-lg:pl-0.5 lg:rounded-2xl lg:border lg:p-3",
                            isActive
                              ? "text-white max-lg:font-medium lg:border-violet-500/25 lg:bg-violet-500/[0.08] lg:shadow-lg lg:shadow-violet-500/5"
                              : "text-zinc-400 max-lg:font-medium lg:border-white/5 lg:bg-white/[0.02] hover:lg:border-white/15"
                          )}
                        >
                          <span className="line-clamp-1 font-medium leading-tight text-white/95 max-lg:max-w-[9.5rem] sm:max-lg:max-w-[12rem] lg:max-w-none">
                            <span className="max-lg:font-medium lg:sr-only">{exp.tabLabel}</span>
                            <span className="max-lg:sr-only">{exp.role}</span>
                          </span>
                          <span className="mt-0.5 line-clamp-1 text-sm text-violet-200/85 max-lg:sr-only">
                            {exp.company}
                          </span>
                          <p className="mt-0.5 text-xs text-zinc-500 max-lg:sr-only sm:whitespace-nowrap sm:text-zinc-500">
                            {exp.start} – {exp.end}
                          </p>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-snug text-zinc-500 max-lg:sr-only" title={exp.context}>
                            {exp.context}
                          </p>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            </div>
          </div>

          <div className="min-h-[min(24rem,70vh)] lg:col-span-8">
            <div className="mb-2 hidden items-center justify-between text-xs text-zinc-500 lg:flex">
              <span>Details</span>
              <span className="text-zinc-600">Select a role to read impact</span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              {current && (
                <ExperiencePanel
                  key={current.id}
                  exp={current}
                  panelId={PANEL_ID}
                  labelledBy={tabId(active)}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
