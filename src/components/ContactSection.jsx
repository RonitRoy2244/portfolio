import React, { useState, useRef } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const msgRef = useRef(null);

  const handleCopy = (val, key) => {
    navigator.clipboard.writeText(val);
    setCopiedField(key);
    setStatusMessage(`Copied ${key} to clipboard.`);
    setTimeout(() => setCopiedField(''), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      nameRef.current?.focus();
      return;
    }
    if (!email.trim()) {
      emailRef.current?.focus();
      return;
    }
    if (!message.trim()) {
      msgRef.current?.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setStatusMessage('Opening your email client to send the message.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono-spec text-xs uppercase tracking-widest text-[var(--accent)] mb-2">
                Contact
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                Let&apos;s connect.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-muted)] [text-wrap:pretty]">
                Available for Full Stack Java Developer roles, Spring Boot backend engineering, and modern React web development.
              </p>
            </div>

            <dl className="border-t border-[var(--border)] divide-y divide-[var(--border)] font-mono-spec text-xs">
              <div className="py-3.5 flex items-center justify-between gap-3">
                <dt className="text-[var(--text-muted)]">Email</dt>
                <dd className="flex items-center gap-2">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalInfo.email, 'email')}
                    aria-label="Copy email address"
                    className="p-1.5 rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-[var(--success)]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </dd>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-3">
                <dt className="text-[var(--text-muted)]">Phone</dt>
                <dd className="flex items-center gap-2">
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalInfo.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="p-1.5 rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-[var(--success)]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </dd>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-3">
                <dt className="text-[var(--text-muted)]">GitHub</dt>
                <dd>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>github.com/{personalInfo.githubUsername}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-3">
                <dt className="text-[var(--text-muted)]">LinkedIn</dt>
                <dd>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>{personalInfo.linkedinDisplay}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-3">
                <dt className="text-[var(--text-muted)]">Location</dt>
                <dd className="text-[var(--text-primary)]">{personalInfo.location}</dd>
              </div>
            </dl>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <h3 id="contact-form-title" className="text-lg font-bold text-[var(--text-primary)] mb-1">
              Send a Direct Note
            </h3>
            <p className="text-xs text-[var(--text-muted)] mb-6">
              Required fields are marked with <span aria-hidden="true">*</span>.
            </p>

            <form
              aria-labelledby="contact-form-title"
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-spec text-xs font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="field-input w-full min-h-[48px] px-3.5 py-2.5 rounded-md text-base border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-spec text-xs font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <span id="contact-email-hint" className="block text-xs text-[var(--text-muted)] mb-1.5">
                  I will reply directly to this address.
                </span>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-describedby="contact-email-hint"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field-input w-full min-h-[48px] px-3.5 py-2.5 rounded-md text-base border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-spec text-xs font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  ref={msgRef}
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="field-input w-full px-3.5 py-2.5 rounded-md text-base border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[48px] rounded-md text-xs font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>

                <div role="status" aria-live="polite" className="text-xs font-mono-spec text-[var(--success)]">
                  {statusMessage}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
