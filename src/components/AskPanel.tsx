"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquare, Send } from "lucide-react";
import { openChat } from "@/lib/chatEvents";

const EXAMPLES = [
  "Does Alex have Excel experience?",
  "What has he built with AI?",
  "What kind of roles is he looking for?",
];

export default function AskPanel() {
  const [question, setQuestion] = useState("");

  function submit(text: string) {
    const trimmed = text.trim();
    if (!trimmed) {
      openChat();
      return;
    }
    openChat(trimmed);
    setQuestion("");
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 gap-8 rounded-lg border border-line bg-surface p-8 md:grid-cols-12 md:items-center md:p-10"
      >
        <div className="md:col-span-5">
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
            Ask the chatbot anything about my background. It answers straight from my
            own notes.
          </p>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(question);
            }}
            className="flex items-center gap-2"
          >
            <label htmlFor="ask-input" className="sr-only">
              Ask a question about Alex
            </label>
            <input
              id="ask-input"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Type your question here…"
              className="flex-1 rounded-md border border-line bg-paper px-4 py-3.5 text-sm outline-none transition-colors placeholder:text-muted focus:border-brand"
            />
            <button
              type="submit"
              aria-label="Ask"
              className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-md bg-brand text-white transition-colors hover:bg-brand-hover"
            >
              <Send size={17} />
            </button>
          </form>

          <p className="mt-5 text-xs font-medium uppercase tracking-[0.12em] text-muted">
            Or try one of these
          </p>
          <div className="mt-3 flex flex-col gap-2">
            {EXAMPLES.map((example, i) => (
              <motion.button
                key={example}
                onClick={() => submit(example)}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="group flex items-center justify-between gap-4 rounded-md border border-line px-4 py-2.5 text-left text-sm transition-colors hover:border-brand hover:bg-brand-tint"
              >
                {example}
                <ArrowRight
                  size={15}
                  className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
