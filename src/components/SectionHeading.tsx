"use client";

import { motion } from "framer-motion";

/** Small brand label with a rule that draws itself in on scroll. */
export default function SectionHeading({
  label,
  title,
}: {
  label: string;
  title?: string;
}) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-4">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
          {label}
        </span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="h-px flex-1 bg-line"
        />
      </div>
      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {title}
        </motion.h2>
      )}
    </div>
  );
}
