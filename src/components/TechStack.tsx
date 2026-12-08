"use client";

import { skills } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function TechStack() {
  const { dict, t } = useLanguage();

  return (
    <section id="skills" className="relative py-28 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeader
          eyebrow={dict.skills.eyebrow}
          title={dict.skills.title}
          highlight={dict.skills.highlight}
        />

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((group, groupIndex) => (
            <Reveal key={group.category.en} delay={groupIndex * 120} className="h-full">
              <div className="card-glow glass-card h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-foreground">{t(group.category)}</h3>
                  <p className="text-sm text-muted mt-1">{t(group.description)}</p>
                  <div className="mt-4 h-px bg-linear-to-r from-primary/60 via-accent/40 to-transparent" />
                </div>

                <ul className="grid grid-cols-2 gap-3">
                  {group.items.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <li
                        key={skill.name}
                        className="group flex items-center gap-3 px-3 py-3 rounded-xl bg-surface/80 border border-surface-border/50 text-sm text-muted hover:text-foreground hover:bg-surface-light/60 hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200"
                      >
                        <Icon
                          className="w-5 h-5 shrink-0 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-200"
                          style={{ color: skill.color }}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
