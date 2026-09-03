import profile from "@content/profile.json";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 pb-20 pt-14 md:pb-28 md:pt-20">
      <SectionHeading label="About" />

      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-7">
          {profile.about.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="mb-6 text-xl leading-relaxed tracking-tight sm:text-2xl">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="md:col-span-4 md:col-start-9">
          <dl className="space-y-5 border-l border-line pl-6">
            {profile.quickFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
