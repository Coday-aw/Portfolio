"use client";

import { useLanguage } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function About() {
  const { dict } = useLanguage();

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="relative max-w-3xl mx-auto px-6">
        <SectionHeader
          eyebrow={dict.about.eyebrow}
          title={dict.about.title}
          highlight={dict.about.highlight}
        />

        <Reveal>
        <div className="card-glow glass-card rounded-2xl p-6 sm:p-10 space-y-5 text-muted text-lg leading-relaxed">
          <p>{dict.about.p1}</p>
          <p>{dict.about.p2}</p>
          <p>{dict.about.p3}</p>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
