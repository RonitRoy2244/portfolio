import React from 'react';
import { ArrowRight } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono-spec text-xs uppercase tracking-widest text-[var(--accent)] mb-2">
            Professional Experience
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Client-facing web engineering & optimization.
          </h2>
        </div>

        <div className="space-y-8">
          {experienceData.map((exp, idx) => (
            <article
              key={idx}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Role Metadata */}
                <div className="lg:col-span-4 space-y-2 border-b lg:border-b-0 lg:border-r border-[var(--border)] pb-6 lg:pb-0 lg:pr-6">
                  <span className="inline-block font-mono-spec text-xs px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)]">
                    {exp.period}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--text-primary)] pt-2">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-semibold text-[var(--accent)]">
                    {exp.company}
                  </p>
                  <p className="font-mono-spec text-xs text-[var(--text-muted)]">
                    {exp.location}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="lg:col-span-8 space-y-6">
                  <ul className="space-y-3">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text-primary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="font-mono-spec text-xs font-semibold text-[var(--accent)] mt-1 shrink-0"
                        >
                          0{bIdx + 1}
                        </span>
                        <span className="[text-wrap:pretty]">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Delivery Pipeline Strip */}
                  <div className="pt-5 border-t border-[var(--border)]">
                    <p className="font-mono-spec text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-3">
                      Production Delivery Workflow
                    </p>
                    <ol className="flex flex-wrap items-center gap-2 font-mono-spec text-xs">
                      {exp.workflowSteps.map((step, sIdx) => (
                        <React.Fragment key={step}>
                          <li className="px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)]">
                            {step}
                          </li>
                          {sIdx < exp.workflowSteps.length - 1 && (
                            <li aria-hidden="true" className="text-[var(--text-muted)]">
                              <ArrowRight className="w-3.5 h-3.5" />
                            </li>
                          )}
                        </React.Fragment>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
