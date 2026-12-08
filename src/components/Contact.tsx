import { ArrowUpRight, Download, Mail } from "lucide-react";
import profile from "@content/profile.json";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <SectionHeading label="Contact" />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-6">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Looking for full-time roles starting summer 2027.
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-muted">
            Data, analytics, BI, or anything that needs someone who actually builds
            with AI. Open to relocating. If that sounds like a role you&apos;re
            hiring for, I&apos;d like to hear about it.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="md:col-span-5 md:col-start-8">
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center justify-between gap-4 rounded-md bg-brand px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
            >
              <span className="flex items-center gap-3">
                <Mail size={16} />
                {profile.email}
              </span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 rounded-md border border-line bg-surface px-5 py-4 text-sm font-medium transition-colors hover:border-brand hover:text-brand"
            >
              LinkedIn
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 rounded-md border border-line bg-surface px-5 py-4 text-sm font-medium transition-colors hover:border-brand hover:text-brand"
              >
                GitHub
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
            <a
              href={profile.resumeUrl}
              download
              className="group flex items-center justify-between gap-4 rounded-md border border-line bg-surface px-5 py-4 text-sm font-medium transition-colors hover:border-brand hover:text-brand"
            >
              <span className="flex items-center gap-3">
                <Download size={16} />
                Resume (PDF)
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
