import React from 'react';
import { educationData, certificationsData } from '../data/portfolioData';

export default function CredentialsSection() {
  return (
    <section id="credentials" className="py-16 sm:py-20 border-b border-[var(--rule)]">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <h2 className="text-xs font-mono-label font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Education
            </h2>
          </div>

          <div className="md:col-span-9 space-y-12">
            {/* Academic Degrees */}
            <div className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
              {educationData.map((edu) => (
                <div
                  key={edu.degree}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5"
                >
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-[var(--ink)]">
                      {edu.degree}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="font-mono-label text-xs sm:text-right shrink-0">
                    <span className="font-semibold text-[var(--accent)]">{edu.score}</span>
                    <span className="mx-2 text-[var(--rule)]">·</span>
                    <span className="text-[var(--ink-muted)]">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-xs font-mono-label font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-4">
                Certifications
              </h3>
              <ul className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
                {certificationsData.map((cert) => (
                  <li
                    key={cert.name}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                  >
                    <span className="text-sm sm:text-base font-medium text-[var(--ink)]">
                      {cert.name}
                    </span>
                    <span className="font-mono-label text-xs text-[var(--accent)] shrink-0">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
