import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ openResumeModal }) {
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = (value, field) => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  return (
    <section id="top" className="pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-[var(--rule)]">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <p className="font-mono-label text-xs text-[var(--ink-muted)] mb-5">
          {personalInfo.location} · {personalInfo.tagline}
        </p>

        <h1
          id="main-content"
          tabIndex={-1}
          className="text-[clamp(2rem,1.45rem+2.5vw,3.35rem)] font-bold tracking-tight leading-[1.12] text-[var(--ink)] max-w-3xl [text-wrap:balance]"
        >
          Full Stack Java Developer building reliable REST APIs and responsive web applications.
        </h1>

        <p className="mt-6 max-w-[66ch] text-base sm:text-[17px] leading-[1.68] text-[var(--ink-muted)] [text-wrap:pretty]">
          {personalInfo.summary}
        </p>

        {/* Quiet Inline Action & Contact Links */}
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] rounded font-medium bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90 transition-opacity"
          >
            Contact me
          </a>

          <button
            type="button"
            onClick={openResumeModal}
            className="inline-flex items-center gap-1.5 py-2 min-h-[40px] font-medium text-[var(--ink)] editorial-link cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
            <span>View Resume</span>
          </button>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 py-2 min-h-[40px] font-medium text-[var(--ink)] editorial-link"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 py-2 min-h-[40px] font-medium text-[var(--ink)] editorial-link"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
          </a>
        </div>

        {/* Direct Copy Line */}
        <div className="mt-6 pt-6 border-t border-[var(--rule)] flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-label text-xs text-[var(--ink-muted)]">
          <button
            type="button"
            onClick={() => handleCopy(personalInfo.email, 'email')}
            className="inline-flex items-center gap-1.5 py-1 hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {copiedField === 'email' ? (
              <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copiedField === 'email' ? 'Copied email' : personalInfo.email}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(personalInfo.phone, 'phone')}
            className="inline-flex items-center gap-1.5 py-1 hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {copiedField === 'phone' ? (
              <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copiedField === 'phone' ? 'Copied phone' : personalInfo.phone}</span>
          </button>
        </div>

        <div role="status" aria-live="polite" className="visually-hidden">
          {copiedField === 'email' && `Copied ${personalInfo.email} to clipboard.`}
          {copiedField === 'phone' && `Copied ${personalInfo.phone} to clipboard.`}
        </div>
      </div>
    </section>
  );
}
