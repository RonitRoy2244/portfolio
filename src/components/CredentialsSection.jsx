import React from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { educationData, certificationsData } from '../data/portfolioData';

export default function CredentialsSection() {
  return (
    <section id="credentials" className="py-16 sm:py-20 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono-spec text-xs uppercase tracking-widest text-[var(--accent)] mb-2">
            Education &amp; Certifications
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Academic foundation &amp; verified training.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education */}
          <div className="lg:col-span-7 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-[var(--border)]">
              <GraduationCap className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="font-mono-spec text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Academic History
              </h3>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {educationData.map((edu) => (
                <div key={edu.degree} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <div className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                      {edu.degree}
                    </div>
                    <div className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                      {edu.institution}
                    </div>
                  </div>
                  <div className="sm:text-right shrink-0 font-mono-spec text-xs">
                    <div className="font-semibold text-[var(--accent)]">{edu.score}</div>
                    <div className="text-[var(--text-muted)]">{edu.period}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-[var(--border)]">
                <Award className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <h3 className="font-mono-spec text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                  Certifications
                </h3>
              </div>

              <ul className="divide-y divide-[var(--border)]">
                {certificationsData.map((cert) => (
                  <li key={cert.name} className="py-4 first:pt-0 last:pb-0 space-y-1">
                    <div className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                      {cert.name}
                    </div>
                    <div className="font-mono-spec text-xs text-[var(--accent)]">
                      {cert.issuer}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 pt-4 border-t border-[var(--border)] font-mono-spec text-xs text-[var(--text-muted)]">
              AI-Assisted Development: Claude · Antigravity
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
