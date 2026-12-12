import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Header({ effectiveTheme, onToggleTheme, openResumeModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#credentials', label: 'Education' },
    { href: '#contact', label: 'Contact' },
  ];

  const isDark = effectiveTheme === 'dark';

  return (
    <header
      className={`no-print sticky top-0 z-40 ${
        scrolled
          ? 'bg-[var(--bg)]/92 backdrop-blur-md border-b border-[var(--rule)]'
          : 'bg-[var(--bg)] border-b border-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 px-4 py-2 rounded text-xs font-medium bg-[var(--accent)] text-[var(--accent-contrast)]"
      >
        Skip to main content
      </a>

      <div className="max-w-5xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-[var(--ink)] hover:text-[var(--accent)] transition-colors shrink-0"
        >
          {personalInfo.name}
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openResumeModal}
            className="text-[13px] font-medium text-[var(--ink)] editorial-link py-1 px-1 cursor-pointer"
          >
            Resume
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light color scheme' : 'Switch to dark color scheme'}
            className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] rounded text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center min-w-[36px] min-h-[36px] rounded border border-[var(--rule)] text-[var(--ink)] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="md:hidden border-t border-[var(--rule)] bg-[var(--bg)] px-6 py-4"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
