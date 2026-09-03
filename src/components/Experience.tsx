import experience from "@content/experience.json";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <SectionHeading label="Experience" />

      <div className="space-y-14">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.08}>
            <article className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-3">
                <p className="text-sm font-medium">
                  {job.start} – {job.end}
                </p>
                <p className="mt-1 text-sm text-muted">{job.location}</p>
              </div>

              <div className="border-l border-line pl-6 md:col-span-9 md:pl-10">
                <h3 className="text-xl font-semibold tracking-tight">{job.role}</h3>
                <p className="mt-1 text-brand">{job.company}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{job.summary}</p>

                <ul className="mt-5 space-y-3">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex max-w-2xl gap-3 text-sm leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/40" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
