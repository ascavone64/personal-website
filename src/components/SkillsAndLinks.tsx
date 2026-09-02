import { Download, ExternalLink, Mail } from "lucide-react";
import skills from "@content/skills.json";
import profile from "@content/profile.json";
import Reveal from "./Reveal";

export default function SkillsAndLinks() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          Skills
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-surface-border bg-surface p-6">
              <h3 className="font-display text-sm font-semibold text-foreground">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-surface-border bg-background px-3 py-1.5 text-xs text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-16">
        <div className="gradient-border flex flex-col items-center gap-6 rounded-2xl bg-surface px-6 py-12 text-center">
          <h3 className="font-display text-2xl font-semibold sm:text-3xl">
            Let&apos;s talk
          </h3>
          <p className="max-w-md text-sm text-muted">
            Reach out directly, or ask the chatbot at the bottom right of the page
            anything about my background first.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-violet to-accent-cyan px-6 py-3 text-sm font-semibold text-background transition-transform hover:scale-105"
            >
              <Mail size={16} />
              Email me
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-surface-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent-violet"
            >
              <ExternalLink size={16} />
              LinkedIn
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-surface-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent-violet"
            >
              <Download size={16} />
              Resume
            </a>
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-surface-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent-violet"
              >
                <ExternalLink size={16} />
                GitHub
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
