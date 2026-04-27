import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/content";
import { motion, AnimatePresence } from "framer-motion";

const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Highlights", href: "#achievements" },
  { label: "Connect", href: "#contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-slate-950/80 shadow-lg shadow-black/20 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2 font-display text-sm font-semibold text-white/95 sm:text-base"
        >
          <span className="h-2 w-2 rounded-full bg-violet-400/90 shadow-[0_0_12px_2px_rgba(167,139,250,0.45)] transition group-hover:scale-110" />
          {profile.name.split(" ")[0]}
        </a>

        <nav className="hidden items-center gap-1 text-sm text-zinc-300/95 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 transition hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={profile.resumePath}
          download
          className="hidden rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-zinc-100 transition hover:border-violet-400/50 hover:bg-white/10 sm:inline"
        >
          Resume
        </a>

        <button
          type="button"
          className="inline-flex rounded-lg p-2 text-zinc-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-b border-white/10 bg-slate-950/95 px-4 py-3 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 text-sm text-zinc-200">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={profile.resumePath}
                download
                className="mt-1 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-center"
                onClick={() => setOpen(false)}
              >
                Download resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
