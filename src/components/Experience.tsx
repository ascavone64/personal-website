import { Briefcase } from "lucide-react";
import experience from "@content/experience.json";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          Experience
        </h2>
      </Reveal>

      <div className="mt-10 space-y-6">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.1}>
            <div className="gradient-border rounded-2xl bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-background p-3 text-accent-violet">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{job.role}</h3>
                    <p className="text-sm text-muted">
                      {job.company} &middot; {job.location}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-surface-border px-3 py-1 text-xs text-muted">
                  {job.start} – {job.end}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 pl-1">
                {job.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-sm leading-relaxed text-muted"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
