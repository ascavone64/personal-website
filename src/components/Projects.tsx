import projects from "@content/projects.json";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <SectionHeading label="Work" title="A few things I've built." />

      {featured && (
        <Reveal>
          <article className="grid grid-cols-1 gap-8 rounded-lg bg-brand-tint p-8 md:grid-cols-12 md:p-12">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                Featured
              </p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                {featured.name}
              </h3>
              <p className="mt-4 leading-relaxed text-muted">{featured.description}</p>
              <Tags tags={featured.tags} />
            </div>
            <div className="border-l border-brand/15 pl-6 md:col-span-4 md:col-start-9 md:pl-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                What happened
              </p>
              <p className="mt-3 text-sm leading-relaxed">{featured.impact}</p>
            </div>
          </article>
        </Reveal>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {rest.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.08} className="h-full">
            <article className="group flex h-full flex-col rounded-lg border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_12px_40px_-24px_rgba(19,69,107,0.5)]">
              <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed">
                {project.impact}
              </p>
              <Tags tags={project.tags} />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
