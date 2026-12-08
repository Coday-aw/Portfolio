"use client";


import { timeline } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Timeline() {
  const { dict, t } = useLanguage();

  return (
    <section id="timeline" className="relative py-28 overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/2 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />

      <div className="relative max-w-4xl mx-auto px-6">
        <SectionHeader
          eyebrow={dict.timeline.eyebrow}
          title={dict.timeline.title}
          highlight={dict.timeline.highlight}
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-0.5 h-full bg-linear-to-b from-primary via-accent to-transparent" />

          {/* Timeline Items */}
          <div className="space-y-10 md:space-y-0">
            {timeline.map((item, index) => (
              <div key={index} className={`relative ${index > 0 ? "md:-mt-20" : ""}`}>
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 -translate-y-1/2 md:top-0">
                  <div className="relative w-4 h-4">
                    {/* Outer glow */}
                    <div
                      className={`absolute -inset-2 rounded-full blur-md ${
                        item.type === "experience" ? "bg-accent/40" : "bg-primary/40"
                      }`}
                    />
                    {/* Dot */}
                    <div
                      className={`relative w-4 h-4 rounded-full border-4 border-background ${
                        item.type === "experience" ? "bg-accent" : "bg-primary"
                      }`}
                    />
                  </div>
                </div>

                {/* Content Card */}
                <div className={`pl-12 md:pl-0 md:w-1/2 ${index % 2 === 0 ? "md:mr-auto md:pr-16" : "md:ml-auto md:pl-16"}`}>
                  <Reveal>
                  <div className="card-glow glass-card rounded-xl p-6 transition-all duration-300 group hover:-translate-y-1">
                    {/* Icon and Type Badge */}
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{item.icon}</span>
                      <span
                        className={`text-xs font-mono font-bold uppercase tracking-wider px-2 py-1 rounded-full ${
                          item.type === "experience"
                            ? "bg-accent/20 text-accent"
                            : "bg-primary/20 text-primary"
                        }`}
                      >
                        {dict.timeline[item.type as "experience" | "education"]}
                      </span>
                    </div>

                    {/* Title and Company */}
                    <h3 className="text-lg font-bold mb-1 group-hover:text-primary-light transition-colors">
                      {t(item.title)}
                    </h3>
                    <p className="text-sm text-primary mb-3">{item.company}</p>

                    {/* Date */}
                    <p className="text-xs font-mono text-muted mb-3">{t(item.date)}</p>

                    {/* Description */}
                    <p className="text-sm text-muted leading-relaxed">{t(item.description)}</p>
                  </div>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
