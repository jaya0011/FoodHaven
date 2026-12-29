"use client";

import { motion } from "framer-motion";

/** Fades content up the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal>
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-muted">
        <span aria-hidden className="h-0.5 w-8 bg-primary" />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-3 text-3xl font-bold sm:text-5xl">{title}</h2>
      {children}
    </Reveal>
  );
}
