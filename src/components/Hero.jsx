import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ openResumeModal }) {
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = (value, field) => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2200);
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--border)]">
      {/* Subtle Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid opacity-35 [mask-image:linear-gradient(to_bottom,#000_0%,transparent_85%)]"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 reveal-ready">
        {/* Status & Metadata Bar */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono-spec text-[var(--text-muted)] mb-8">
          <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]">
            <span className="w-2 h-2 rounded-full bg-[var(--success)]" aria-hidden="true" />
            <span>{personalInfo.status}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{personalInfo.location}</span>
          </span>
          <span>{personalInfo.tagline}</span>
        </div>

        {/* Main Editorial Heading */}
        <div className="max-w-4xl">
          <h1
            id="main-content"
            tabIndex={-1}
            className="text-[clamp(2.25rem,1.4rem+3.4vw,4.25rem)] font-bold tracking-tight leading-[1.08] text-[var(--text-primary)] [text-wrap:balance]"
          >
            {personalInfo.role} building{' '}
            <span className="font-display italic font-normal text-[var(--accent)]">
              secure REST APIs
            </span>{' '}
            and responsive web systems.
          </h1>

          {/* Verbatim Professional Summary */}
          <p className="mt-6 max-w-[68ch] text-base sm:text-lg leading-relaxed text-[var(--text-muted)] [text-wrap:pretty]">
            {personalInfo.summary}
          </p>
        </div>

        {/* Direct Action Row */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-md text-xs font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 transition-opacity"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Get in Touch</span>
          </a>

          <button
            type="button"
            onClick={openResumeModal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-md text-xs font-semibold border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>View Full Resume</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(personalInfo.email, 'email')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[40px] rounded-md text-xs font-mono-spec border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            {copiedField === 'email' ? (
              <Check className="w-3.5 h-3.5 text-[var(--success)]" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
            )}
            <span>{copiedField === 'email' ? 'Copied email' : personalInfo.email}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(personalInfo.phone, 'phone')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[40px] rounded-md text-xs font-mono-spec border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            {copiedField === 'phone' ? (
              <Check className="w-3.5 h-3.5 text-[var(--success)]" aria-hidden="true" />
            ) : (
              <Phone className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
            )}
            <span>{copiedField === 'phone' ? 'Copied phone' : personalInfo.phone}</span>
          </button>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[40px] rounded-md text-xs font-mono-spec border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[40px] rounded-md text-xs font-mono-spec border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
          >
            <LinkedinIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
          </a>
        </div>

        {/* Live Status Announcement for Copy Action */}
        <div role="status" aria-live="polite" className="visually-hidden">
          {copiedField === 'email' && `Copied email address ${personalInfo.email} to clipboard.`}
          {copiedField === 'phone' && `Copied phone number ${personalInfo.phone} to clipboard.`}
        </div>

        {/* 4-Column Architectural Index Ledger */}
        <dl className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--border)] bg-[var(--surface)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)] rounded-lg overflow-hidden">
          {personalInfo.indexMetrics.map((metric) => (
            <div key={metric.key} className="p-5 sm:p-6">
              <dt className="font-mono-spec text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {metric.key}
              </dt>
              <dd className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                {metric.value}
              </dd>
              <dd className="mt-1 text-xs text-[var(--text-muted)]">
                {metric.sub}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
