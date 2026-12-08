"use client";

import { useLanguage } from "@/lib/i18n";
import { FaArrowUp, FaGithub, FaLinkedinIn } from "react-icons/fa6";

export default function Footer() {
  const { dict } = useLanguage();

  return (
    <footer className="border-t border-surface-border/50 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()}{" "}
          <span className="gradient-text font-semibold">Coday Awahmed</span>
        </p>

        <div className="flex items-center gap-4 text-muted">
          <a
            href="https://github.com/Coday-aw"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-primary transition-colors"
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/coday-awahmed-58783628b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-primary transition-colors"
          >
            <FaLinkedinIn className="w-5 h-5" />
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs hover:text-primary transition-colors"
          >
            {dict.footer.backToTop} <FaArrowUp className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
