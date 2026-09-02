import { GraduationCap } from "lucide-react";
import profile from "@content/profile.json";
import Reveal from "./Reveal";

export default function About() {
  const { education } = profile;

  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          About
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-4 max-w-3xl">
        <p className="text-2xl leading-relaxed text-foreground sm:text-3xl">
          I&apos;m an Information Systems & Business Analytics student who wants to stay
          ahead of a field that&apos;s changing every semester — by actually building
          with AI, not just reading about it. I&apos;ve used Claude to reorganize an
          800-page knowledge base and prototype a working sales-intelligence tool inside
          a real internship, alongside the SQL, Excel, and Looker work that&apos;s the
          backbone of the job.
        </p>
      </Reveal>

      <Reveal delay={0.2} className="mt-12">
        <div className="gradient-border rounded-2xl bg-surface p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-background p-3 text-accent-violet">
              <GraduationCap size={22} />
            </div>
            <div>
              <p className="font-medium text-foreground">{education.school}</p>
              <p className="mt-1 text-sm text-muted">{education.degree}</p>
              <p className="mt-1 text-sm text-muted">
                Class of {education.classOf} &middot; GPA {education.gpa} &middot;{" "}
                {education.honors}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-surface-border px-3 py-1 text-xs text-muted"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
