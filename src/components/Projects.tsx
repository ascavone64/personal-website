import projects from "@content/projects.json";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          Projects
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.08}>
            <div className="group h-full gradient-border rounded-2xl bg-surface p-6 transition-transform hover:-translate-y-1">
              <h3 className="font-display text-lg font-semibold">{project.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                <span className="font-medium text-accent-cyan">Impact: </span>
                {project.impact}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-surface-border px-3 py-1 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
