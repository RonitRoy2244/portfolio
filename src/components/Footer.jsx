import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-[var(--rule)] py-10 text-xs font-mono-label text-[var(--ink-muted)]">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span>© {CURRENT_YEAR} {personalInfo.name}</span>
          <span className="mx-2">·</span>
          <span>{personalInfo.location}</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link py-1"
          >
            GitHub
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link py-1"
          >
            LinkedIn
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 editorial-link py-1 cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
