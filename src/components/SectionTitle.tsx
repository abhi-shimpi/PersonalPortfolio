import { type ReactNode } from "react";
import { motion } from "framer-motion";

type Props = {
  eyebrow?: string;
  title: string;
  id?: string;
  children?: ReactNode;
};

export function SectionTitle({ eyebrow, title, id, children }: Props) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-12">
      {eyebrow && (
        <p className="mb-1 text-xs font-medium uppercase tracking-[0.2em] text-violet-300/90">{eyebrow}</p>
      )}
      <motion.h2
        id={id}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.5 }}
        className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
      >
        {title}
      </motion.h2>
      {children && <div className="mt-3 text-sm text-zinc-400 sm:text-base">{children}</div>}
    </div>
  );
}
