"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { projects } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Projects() {
  const { dict, t } = useLanguage();

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeader
          eyebrow={dict.projects.eyebrow}
          title={dict.projects.title}
          highlight={dict.projects.highlight}
        />

        {/* Projects Grid */}
        <div className="grid gap-10 lg:gap-12">
          {projects.map((project, index) => (
            <Reveal key={project.name}>
            <article className="card-glow glass-card rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1 group">
              <div
                className={`flex flex-col lg:flex-row ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
              >
                {/* Project Image */}
                <div className="relative w-full lg:w-1/2 h-64 sm:h-72 lg:min-h-[26rem] overflow-hidden bg-surface">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    placeholder="blur"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-linear-to-t from-surface/60 via-transparent to-transparent lg:bg-linear-to-r lg:from-transparent lg:via-transparent lg:to-surface/30" />
                </div>

                {/* Project Info */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center">
                  <p className="text-xs font-mono text-primary/80 tracking-widest mb-2">
                    {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3 group-hover:text-primary-light transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-muted leading-relaxed mb-5 text-sm sm:text-base">
                    {t(project.description)}
                  </p>
                  
                  {/* Challenge & Solution */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 p-4 bg-surface-light/20 rounded-lg border border-accent/10">
                    <div>
                      <p className="text-xs font-mono text-accent uppercase tracking-wider mb-1">🎯 {dict.projects.challenge}</p>
                      <p className="text-sm text-muted leading-relaxed">{t(project.challenge)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-mono text-primary uppercase tracking-wider mb-1">💡 {dict.projects.solution}</p>
                      <p className="text-sm text-muted leading-relaxed">{t(project.solution)}</p>
                    </div>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-mono rounded-full bg-primary/10 text-primary-light border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-surface-border text-sm font-medium text-foreground hover:border-primary/50 hover:bg-surface-light/50 transition-all duration-300"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      {dict.projects.github}
                    </a>
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-4 h-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                        />
                      </svg>
                      {dict.projects.liveDemo}
                    </a>
                  </div>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
