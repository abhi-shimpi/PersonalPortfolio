import { profile } from "../data/content";
import { ArrowUp } from "lucide-react";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-zinc-500 sm:flex-row sm:px-6">
        <p>© {year} {profile.name}. Built with React, TypeScript & Tailwind.</p>
        <a
          href="#top"
          className="inline-flex items-center gap-1 text-zinc-400 transition hover:text-white"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
