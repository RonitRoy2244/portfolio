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
    setTimeout(() => setCopiedField(''), 2000);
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
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <h2 className="text-xs font-mono-label font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Contact
            </h2>
          </div>

          <div className="md:col-span-9 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink)] [text-wrap:pretty]">
                Open to Full Stack Java Developer opportunities, backend engineering roles, and web projects.
              </p>

              <dl className="border-t border-[var(--rule)] divide-y divide-[var(--rule)] font-mono-label text-xs">
                <div className="py-3 flex items-center justify-between gap-2">
                  <dt className="text-[var(--ink-muted)]">Email</dt>
                  <dd className="flex items-center gap-2">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-[var(--ink)] editorial-link"
                    >
                      {personalInfo.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(personalInfo.email, 'email')}
                      aria-label="Copy email address"
                      className="p-1 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                    >
                      {copiedField === 'email' ? (
                        <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-2">
                  <dt className="text-[var(--ink-muted)]">Phone</dt>
                  <dd className="flex items-center gap-2">
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="text-[var(--ink)] editorial-link"
                    >
                      {personalInfo.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(personalInfo.phone, 'phone')}
                      aria-label="Copy phone number"
                      className="p-1 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-2">
                  <dt className="text-[var(--ink-muted)]">GitHub</dt>
                  <dd>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink)] editorial-link"
                    >
                      <span>{personalInfo.githubUsername}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-2">
                  <dt className="text-[var(--ink-muted)]">LinkedIn</dt>
                  <dd>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink)] editorial-link"
                    >
                      <span>ronit-roy</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-2">
                  <dt className="text-[var(--ink-muted)]">Location</dt>
                  <dd className="text-[var(--ink)]">{personalInfo.location}</dd>
                </div>
              </dl>
            </div>

            {/* Clean Contact Form */}
            <div className="lg:col-span-7">
              <form
                aria-labelledby="contact-form-heading"
                onSubmit={handleSubmit}
                className="space-y-4 rounded border border-[var(--rule)] bg-[var(--surface)] p-6"
              >
                <h3 id="contact-form-heading" className="text-sm font-semibold text-[var(--ink)]">
                  Send a message
                </h3>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-label text-xs text-[var(--ink-muted)] mb-1.5"
                  >
                    Name <span aria-hidden="true">*</span>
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
                    className="field-control w-full min-h-[48px] px-3 py-2 rounded text-base border border-[var(--rule)] bg-[var(--bg)] text-[var(--ink)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-label text-xs text-[var(--ink-muted)] mb-1"
                  >
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <span id="contact-email-hint" className="block text-xs text-[var(--ink-muted)] mb-1.5">
                    Used solely to reply to your note.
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
                    className="field-control w-full min-h-[48px] px-3 py-2 rounded text-base border border-[var(--rule)] bg-[var(--bg)] text-[var(--ink)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-label text-xs text-[var(--ink-muted)] mb-1.5"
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
                    className="field-control w-full px-3 py-2 rounded text-base border border-[var(--rule)] bg-[var(--bg)] text-[var(--ink)]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[48px] rounded text-xs font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </button>

                  <div role="status" aria-live="polite" className="font-mono-label text-xs text-[var(--accent)]">
                    {statusMessage}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
