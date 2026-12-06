import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import CredentialsSection from './components/CredentialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem('color-scheme');
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [storedScheme, setStoredScheme] = useState(getStoredScheme);
  const [systemScheme, setSystemScheme] = useState(getSystemScheme);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const effectiveTheme = storedScheme ?? systemScheme;

  const syncDocumentScheme = useCallback((override, resolved) => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.content = override ?? 'light dark';
    }
    document.documentElement.classList.toggle('dark', resolved === 'dark');
  }, []);

  useEffect(() => {
    syncDocumentScheme(storedScheme, effectiveTheme);
  }, [storedScheme, effectiveTheme, syncDocumentScheme]);

  // Listen to OS preference changes (never overwrite explicit user pin)
  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => setSystemScheme(e.matches ? 'dark' : 'light');
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  // Sync override across tabs
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === 'color-scheme') {
        setStoredScheme(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // 2-state toggle per dark-mode-toggle guidance: toggle opposite of currently rendered scheme;
  // remove stored override when returning to current system preference
  const handleToggleTheme = () => {
    const target = effectiveTheme === 'dark' ? 'light' : 'dark';
    const currentSystem = getSystemScheme();
    if (target === currentSystem) {
      try {
        localStorage.removeItem('color-scheme');
      } catch {
        // Ignore storage restrictions
      }
      setStoredScheme(null);
    } else {
      try {
        localStorage.setItem('color-scheme', target);
      } catch {
        // Ignore storage restrictions
      }
      setStoredScheme(target);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        effectiveTheme={effectiveTheme}
        onToggleTheme={handleToggleTheme}
        openResumeModal={() => setIsResumeOpen(true)}
      />

      <main className="flex-1">
        <Hero openResumeModal={() => setIsResumeOpen(true)} />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
