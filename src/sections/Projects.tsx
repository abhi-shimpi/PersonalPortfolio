import { useCallback, useEffect, useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ChevronDown, Code2, ExternalLink, Github, Rocket, Wrench } from "lucide-react";
import { projects, type Project } from "../data/content";
import { SectionTitle } from "../components/SectionTitle";
import { AccentText } from "../components/AccentText";
import { cn } from "../lib/cn";

const HEADING_ID = "projects-section-heading";

function ProjectLinks({ github, live }: { github: string; live: string }) {
  const isPrivate = live === "#";
  return (
    <div className="mt-1 flex flex-wrap gap-2 pt-1">
      <a
        href={github}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-violet-400/40 hover:bg-white/10"
      >
        <Github className="h-3.5 w-3.5" />
        Code
      </a>
      {isPrivate ? (
        <span
          className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-white/5 bg-white/5 px-2.5 py-1.5 text-xs text-zinc-500"
          title="Demo is private or NDA"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Live (private)
        </span>
      ) : (
        <a
          href={live}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1.5 text-xs font-medium text-cyan-200/90 transition hover:border-cyan-400/40"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Live demo
        </a>
      )}
    </div>
  );
}

function DetailBlock({
  icon: Icon,
  title,
  tone,
  children,
}: {
  icon: typeof AlertCircle;
  title: string;
  tone: "amber" | "violet" | "emerald";
  children: ReactNode;
}) {
  const ring =
    tone === "amber"
      ? "from-amber-500/20 to-amber-500/5"
      : tone === "violet"
        ? "from-violet-500/20 to-violet-500/5"
        : "from-emerald-500/20 to-emerald-500/5";
  const iconC =
    tone === "amber"
      ? "text-amber-200/90 border-amber-500/25"
      : tone === "violet"
        ? "text-violet-200/90 border-violet-500/25"
        : "text-emerald-200/90 border-emerald-500/25";
  return (
    <div className={cn("relative overflow-hidden rounded-xl border border-white/8 p-3 sm:p-3.5", "bg-gradient-to-br", ring)}>
      <div className="flex items-start gap-2.5">
        <span
          className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-white/5", iconC)}
          aria-hidden
        >
          <Icon className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">{title}</p>
          <div className="mt-1.5 text-sm leading-relaxed text-zinc-300 sm:text-[0.95rem]">{children}</div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index, isOpen, onToggle }: { project: Project; index: number; isOpen: boolean; onToggle: () => void }) {
  const base = useId();
  const headId = `${base}-head`;
  const panelId = `${base}-panel`;
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      id={`project-card-${project.id}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-white/10",
        "bg-slate-950/40 shadow-xl shadow-black/20 backdrop-blur-xl",
        "transition-[box-shadow,transform] duration-300",
        isOpen
          ? "z-[2] border-violet-500/30 shadow-2xl shadow-violet-900/20 ring-1 ring-violet-500/20"
          : "hover:-translate-y-0.5 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5"
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/[0.04] via-transparent to-cyan-500/[0.04] opacity-0 transition group-hover:opacity-100"
        aria-hidden
      />
      <button
        type="button"
        id={headId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="relative w-full p-4 text-left sm:p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span
                className="font-mono text-xs font-medium tabular-nums text-violet-300/80"
                aria-hidden
              >
                {num}
              </span>
              <h3 className="font-display text-base font-semibold text-white sm:text-lg">{project.name}</h3>
            </div>
            <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400">{project.oneLiner}</p>
            <ul className="mt-3 flex max-w-full flex-wrap gap-1.5" aria-label="Technologies (preview)">
              {project.stack.map((s) => (
                <li key={s}>
                  <span className="inline-block rounded-md border border-cyan-500/20 bg-cyan-500/5 px-1.5 py-0.5 text-[0.7rem] font-medium uppercase tracking-wide text-cyan-200/80">
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <span
            className={cn(
              "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition",
              isOpen && "border-violet-500/30 bg-violet-500/15 text-violet-200"
            )}
            aria-hidden
          >
            <ChevronDown className={cn("h-4 w-4 transition", isOpen && "rotate-180")} />
          </span>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          {isOpen ? "Click to collapse" : "Click to expand—problem, build, impact, and links."}
        </p>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={headId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 0.8, 0.24, 1] }}
            className="overflow-hidden border-t border-white/8"
          >
            <div className="space-y-3 p-4 pt-3 sm:p-5 sm:pt-3">
              <DetailBlock icon={AlertCircle} title="Problem" tone="amber">
                <AccentText text={project.problem} />
              </DetailBlock>
              <DetailBlock icon={Wrench} title="What I built" tone="violet">
                <AccentText text={project.built} />
              </DetailBlock>
              <DetailBlock icon={Rocket} title="Impact" tone="emerald">
                <AccentText text={project.impact} />
              </DetailBlock>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-medium text-zinc-500">Stack</p>
                  <ul className="mt-1 flex flex-wrap gap-1.5" aria-label="Full stack">
                    {project.stack.map((s) => (
                      <li key={s}>
                        <span className="rounded-md border border-violet-500/20 bg-violet-500/10 px-2 py-0.5 text-xs text-violet-100/90">
                          {s}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="shrink-0 sm:text-right">
                  <p className="text-xs text-zinc-500">Links</p>
                  <ProjectLinks github={project.github} live={project.live} />
                </div>
              </div>
              <p className="text-[0.65rem] text-zinc-600 sm:text-xs">
                <Code2 className="mr-1 inline h-3 w-3 align-text-bottom" aria-hidden />
                Swap in public demo links when you can share them; GitHub can stay profile or a public repo slice.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="projects" className="px-4 py-20 sm:px-6" aria-labelledby={HEADING_ID}>
      <div className="mx-auto max-w-3xl">
        <SectionTitle eyebrow="Selected work" id={HEADING_ID} title="Projects">
          <span className="text-zinc-400">
            Four high-signal product slices—expand a card to see problem, build, and impact. Built under real delivery constraints.
          </span>
        </SectionTitle>

        {/* Clickable step strip — quick jump + visual rhythm */}
        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          role="list"
          aria-label="Jump to project"
        >
          {projects.map((p, i) => {
            const active = openId === p.id;
            return (
              <div key={p.id} className="flex min-w-0 flex-1 basis-[3rem] flex-col items-stretch sm:basis-0" role="listitem">
                <button
                  type="button"
                  onClick={() => setOpenId((prev) => (prev === p.id ? null : p.id))}
                  className="group/seg w-full"
                  aria-pressed={active}
                  aria-label={active ? `Collapse: ${p.name}` : `Expand: ${p.name}`}
                >
                  <div
                    className={cn(
                      "h-1.5 w-full overflow-hidden rounded-full border transition",
                      active
                        ? "border-cyan-400/40 bg-gradient-to-r from-violet-500/60 to-cyan-400/50"
                        : "border-white/5 bg-zinc-800/90 group-hover/seg:border-violet-500/25"
                    )}
                  />
                </button>
                <p className="mt-1 text-center font-mono text-[0.65rem] text-zinc-500">{String(i + 1).padStart(2, "0")}</p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-4">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              isOpen={openId === p.id}
              onToggle={() => toggle(p.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
