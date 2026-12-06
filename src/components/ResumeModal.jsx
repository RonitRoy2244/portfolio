import React, { useEffect, useRef } from 'react';
import { X, Printer } from 'lucide-react';
import {
  personalInfo,
  skillsGroups,
  experienceData,
  projectsData,
  educationData,
  certificationsData,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any"> (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e) => {
      pressedOutsideRef.current = isOutside(e);
    };

    const handlePointerUp = (e) => {
      if (pressedOutsideRef.current && isOutside(e)) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <dialog
      ref={dialogRef}
      id="resume-modal"
      aria-labelledby="resume-title"
      closedby="any"
      onClose={handleClose}
      className="m-auto rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] p-0 w-[94vw] max-w-4xl max-h-[90vh] shadow-2xl"
    >
      {/* Top Modal Bar */}
      <div className="no-print sticky top-0 z-20 px-6 py-3.5 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md flex items-center justify-between gap-4">
        <span className="font-mono-spec text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Curriculum Vitae
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded border border-[var(--border)] bg-[var(--surface-subtle)] text-xs font-mono-spec text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>

          <form method="dialog">
            <button
              value="cancel"
              autoFocus
              aria-label="Close resume dialog"
              className="inline-flex items-center justify-center min-w-[34px] min-h-[34px] rounded border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      {/* Verbatim Resume Document */}
      <div className="p-6 sm:p-10 space-y-6 overflow-y-auto max-h-[calc(90vh-60px)] text-xs sm:text-[13px] leading-relaxed">
        {/* Header */}
        <div className="text-center border-b border-[var(--border)] pb-5 space-y-1">
          <h1 id="resume-title" className="text-2xl sm:text-3xl font-bold tracking-tight">
            {personalInfo.name.toUpperCase()}
          </h1>
          <p className="font-semibold text-[var(--accent)]">
            {personalInfo.role} | {personalInfo.tagline}
          </p>
          <p className="font-mono-spec text-xs text-[var(--text-muted)]">
            {personalInfo.email} | {personalInfo.phone} | github.com/{personalInfo.githubUsername} | {personalInfo.linkedinDisplay} | {personalInfo.location}
          </p>
        </div>

        {/* Summary */}
        <section>
          <h2 className="font-mono-spec font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-2">
            Summary
          </h2>
          <p>{personalInfo.summary}</p>
        </section>

        {/* Technical Skills */}
        <section>
          <h2 className="font-mono-spec font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-2">
            Technical Skills
          </h2>
          <div className="space-y-1 font-mono-spec text-xs">
            {skillsGroups.map((group) => (
              <div key={group.id}>
                <strong>{group.label}:</strong> {group.items.join(', ')}
              </div>
            ))}
          </div>
        </section>

        {/* Professional Experience */}
        <section>
          <h2 className="font-mono-spec font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-2">
            Professional Experience
          </h2>
          {experienceData.map((exp, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold">
                <span>
                  {exp.role} | {exp.company}, {exp.location}
                </span>
                <span className="font-mono-spec font-normal text-xs text-[var(--text-muted)]">
                  {exp.period}
                </span>
              </div>
              <ul className="list-disc list-outside pl-5 space-y-1">
                {exp.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Projects */}
        <section className="space-y-4">
          <h2 className="font-mono-spec font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-2">
            Projects
          </h2>
          {projectsData.map((proj) => (
            <div key={proj.id} className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold">
                <span>
                  {proj.title} – {proj.subtitle}
                </span>
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-spec font-normal text-xs text-[var(--accent)] underline"
                >
                  GitHub
                </a>
              </div>
              <p className="font-mono-spec text-xs italic text-[var(--text-muted)]">
                {proj.techStack.join(', ')}
              </p>
              <ul className="list-disc list-outside pl-5 space-y-1">
                {proj.highlights.map((h, hIdx) => (
                  <li key={hIdx}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Education */}
        <section>
          <h2 className="font-mono-spec font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-2">
            Education
          </h2>
          <div className="space-y-2">
            {educationData.map((edu) => (
              <div key={edu.degree} className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                <div>
                  <span className="font-bold">{edu.degree}</span>
                  <span className="text-[var(--text-muted)]"> — {edu.institution} | {edu.score}</span>
                </div>
                <span className="font-mono-spec text-xs text-[var(--text-muted)]">{edu.period}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section>
          <h2 className="font-mono-spec font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-2">
            Certifications
          </h2>
          <p>
            {certificationsData.map((c) => `${c.name}, ${c.issuer}`).join(' | ')}
          </p>
        </section>
      </div>
    </dialog>
  );
}
