"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import profileImage from "../assets/profilePic.png"

export default function Hero() {
  const { dict } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 dot-pattern opacity-40" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <p className="inline-flex items-center gap-2 text-sm font-mono text-primary tracking-wide mb-5 animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {dict.hero.status}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-3 animate-fade-in-up delay-100">
              Coday <span className="gradient-text">Awahmed</span>
            </h1>
            <h2 className="text-xl sm:text-2xl text-foreground/90 font-medium mb-5 animate-fade-in-up delay-200">
              {dict.hero.role}
            </h2>
            <p className="text-lg text-muted leading-relaxed max-w-xl mb-6 mx-auto md:mx-0 animate-fade-in-up delay-200">
              {dict.hero.intro}
            </p>

            <ul className="flex flex-wrap gap-2 justify-center md:justify-start mb-8 animate-fade-in-up delay-300">
              {["React", "TypeScript", "C#", "ASP.NET Core", "Azure", "Docker"].map((tech) => (
                <li
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-mono border border-surface-border bg-surface-light/30 text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-center md:justify-start animate-fade-in-up delay-300">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white font-medium text-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
              >
                {dict.hero.viewWork}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-surface-border text-foreground font-medium text-sm transition-all duration-300 hover:border-primary/50 hover:bg-surface-light/50 hover:-translate-y-0.5"
              >
                {dict.hero.getInTouch}
              </a>
              <a
                href="/Coday_Awahmed_Resume.pdf"
                download
                className="text-sm text-muted hover:text-primary transition-colors underline-offset-4 hover:underline text-center"
              >
                {dict.hero.resume}
              </a>
            </div>

            <div className="flex gap-5 justify-center md:justify-start mt-8 text-sm text-muted animate-fade-in-up delay-400">
              <a
                href="https://github.com/Coday-aw"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/coday-awahmed-58783628b/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="shrink-0 animate-fade-in-up delay-200">
            <div className="relative">
              {/* Glowing ring */}
              <div className="absolute -inset-1 rounded-full gradient-border opacity-60 blur-sm animate-pulse-glow" />
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-surface-border animate-float hover:scale-105 transition-transform duration-300">
                <Image
                  src={profileImage}
                  alt={dict.hero.imageAlt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 640px) 224px, (max-width: 1024px) 288px, 320px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
