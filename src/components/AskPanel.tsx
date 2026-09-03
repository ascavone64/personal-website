"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";
import { openChat } from "@/lib/chatEvents";

const EXAMPLES = [
  "Does Alex have Excel experience?",
  "What has he built with AI?",
  "What kind of roles is he looking for?",
];

export default function AskPanel() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 gap-8 rounded-lg border border-line bg-surface p-8 md:grid-cols-12 md:items-center md:p-10"
      >
        <div className="md:col-span-6">
          <div className="flex items-center gap-2 text-brand">
            <MessageSquare size={16} />
            <span className="text-xs font-semibold uppercase tracking-[0.14em]">
              Ask me anything
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight">
            Have a specific question?
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            There&apos;s a chatbot on this page that answers questions about my
            background, straight from my own notes. Try one of these.
          </p>
        </div>

        <div className="flex flex-col gap-2 md:col-span-5 md:col-start-8">
          {EXAMPLES.map((example, i) => (
            <motion.button
              key={example}
              onClick={() => openChat(example)}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="group flex items-center justify-between gap-4 rounded-md border border-line px-4 py-3 text-left text-sm transition-colors hover:border-brand hover:bg-brand-tint"
            >
              {example}
              <ArrowRight
                size={15}
                className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand"
              />
            </motion.button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
