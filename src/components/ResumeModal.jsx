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

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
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
      className="m-auto rounded border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] p-0 w-[94vw] max-w-4xl max-h-[90vh] shadow-xl"
    >
      <div className="no-print sticky top-0 z-20 px-6 py-3 border-b border-[var(--rule)] bg-[var(--surface)]/95 backdrop-blur-md flex items-center justify-between gap-4">
        <span className="font-mono-label text-xs font-medium text-[var(--ink-muted)]">
          Curriculum Vitae — {personalInfo.name}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded border border-[var(--rule)] bg-[var(--surface-tint)] text-xs font-mono-label text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>

          <form method="dialog">
            <button
              value="cancel"
              autoFocus
              aria-label="Close resume dialog"
              className="inline-flex items-center justify-center min-w-[34px] min-h-[34px] rounded border border-[var(--rule)] bg-[var(--surface-tint)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      <div className="p-6 sm:p-10 space-y-6 overflow-y-auto max-h-[calc(90vh-58px)] text-xs sm:text-[13px] leading-relaxed">
        <div className="text-center border-b border-[var(--rule)] pb-5 space-y-1">
          <h1 id="resume-title" className="text-2xl sm:text-3xl font-bold tracking-tight">
            {personalInfo.name.toUpperCase()}
          </h1>
          <p className="font-semibold text-[var(--accent)]">
            {personalInfo.role} | {personalInfo.tagline}
          </p>
          <p className="font-mono-label text-xs text-[var(--ink-muted)]">
            {personalInfo.email} | {personalInfo.phone} | github.com/{personalInfo.githubUsername} | {personalInfo.linkedinDisplay} | {personalInfo.location}
          </p>
        </div>

        <div>
          <h2 className="font-mono-label font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--rule)] pb-1 mb-2">
            Summary
          </h2>
          <p>{personalInfo.summary}</p>
        </div>

        <div>
          <h2 className="font-mono-label font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--rule)] pb-1 mb-2">
            Technical Skills
          </h2>
          <div className="space-y-1 font-mono-label text-xs">
            {skillsGroups.map((group) => (
              <div key={group.id}>
                <strong>{group.label}:</strong> {group.items.join(', ')}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-mono-label font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--rule)] pb-1 mb-2">
            Professional Experience
          </h2>
          {experienceData.map((exp, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold">
                <span>
                  {exp.role} | {exp.company}, {exp.location}
                </span>
                <span className="font-mono-label font-normal text-xs text-[var(--ink-muted)]">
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
        </div>

        <div className="space-y-4">
          <h2 className="font-mono-label font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--rule)] pb-1 mb-2">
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
                  className="font-mono-label font-normal text-xs text-[var(--accent)] underline"
                >
                  GitHub
                </a>
              </div>
              <p className="font-mono-label text-xs italic text-[var(--ink-muted)]">
                {proj.techStack.join(', ')}
              </p>
              <ul className="list-disc list-outside pl-5 space-y-1">
                {proj.highlights.map((h, hIdx) => (
                  <li key={hIdx}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <h2 className="font-mono-label font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--rule)] pb-1 mb-2">
            Education
          </h2>
          <div className="space-y-2">
            {educationData.map((edu) => (
              <div key={edu.degree} className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                <div>
                  <span className="font-bold">{edu.degree}</span>
                  <span className="text-[var(--ink-muted)]"> — {edu.institution} | {edu.score}</span>
                </div>
                <span className="font-mono-label text-xs text-[var(--ink-muted)]">{edu.period}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-mono-label font-bold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--rule)] pb-1 mb-2">
            Certifications
          </h2>
          <p>
            {certificationsData.map((c) => `${c.name}, ${c.issuer}`).join(' | ')}
          </p>
        </div>
      </div>
    </dialog>
  );
}
