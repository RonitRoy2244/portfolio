import React from 'react';
import { experienceData } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20 border-b border-[var(--rule)]">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <h2 className="text-xs font-mono-label font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Experience
            </h2>
          </div>

          <div className="md:col-span-9 space-y-10">
            {experienceData.map((exp, idx) => (
              <article key={idx} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--ink)]">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-[var(--accent)]">
                      {exp.company}
                    </p>
                  </div>

                  <div className="font-mono-label text-xs text-[var(--ink-muted)] sm:text-right">
                    <div>{exp.period}</div>
                    <div>{exp.location}</div>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm sm:text-[15px] leading-[1.65] text-[var(--ink)] list-disc list-outside pl-4 marker:text-[var(--ink-muted)]">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="pl-1 [text-wrap:pretty]">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
