import React, { useState, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

function ProjectTablist({ projectId, tabs, activeTab, onChange }) {
  const tabRefs = useRef([]);

  const handleKeyDown = (e, idx) => {
    let next = null;
    if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;

    if (next !== null) {
      e.preventDefault();
      onChange(tabs[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={`${projectId} views`}
      className="flex items-center gap-6 overflow-x-auto overflow-y-hidden border-b border-[var(--rule)] mb-6"
    >
      {tabs.map((tab, idx) => {
        const selected = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            id={`${projectId}-tab-${tab.id}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className="spec-tab flex-none py-2.5 text-xs font-mono-label font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

function CodeArenaDiagram() {
  return (
    <figure className="space-y-3">
      <div className="rounded border border-[var(--rule)] bg-[var(--surface)] p-4 sm:p-5 overflow-x-auto">
        <svg
          role="img"
          viewBox="0 0 760 220"
          className="w-full min-w-[560px] h-auto"
        >
          <title>CodeArena execution and security pipeline diagram</title>

          {/* Node 1: Client */}
          <rect x="12" y="44" width="140" height="76" rx="4" fill="var(--surface-tint)" stroke="var(--rule)" strokeWidth="1.2" />
          <text x="82" y="72" textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">React.js + Vite</text>
          <text x="82" y="92" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">Java / JS Editor</text>

          {/* Arrow 1 -> 2 */}
          <line x1="152" y1="82" x2="188" y2="82" stroke="var(--ink-muted)" strokeWidth="1.2" />
          <polygon points="186,78 194,82 186,86" fill="var(--ink-muted)" />

          {/* Node 2: Security & Limits */}
          <rect x="196" y="30" width="170" height="104" rx="4" fill="var(--surface-tint)" stroke="var(--rule)" strokeWidth="1.2" />
          <text x="281" y="56" textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Spring Boot API</text>
          <text x="281" y="76" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">JWT · BCrypt · RBAC</text>
          <text x="281" y="94" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="IBM Plex Mono, monospace">Rate Limit: 1 / 5s</text>
          <text x="281" y="112" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="IBM Plex Mono, monospace">Semaphore(3) cap</text>

          {/* Arrow 2 -> 3 */}
          <line x1="366" y1="82" x2="402" y2="82" stroke="var(--ink-muted)" strokeWidth="1.2" />
          <polygon points="400,78 408,82 400,86" fill="var(--ink-muted)" />

          {/* Node 3: Isolated OS Subprocess */}
          <rect x="410" y="30" width="180" height="104" rx="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="500" y="56" textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">OS Subprocess Runner</text>
          <text x="500" y="76" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">Isolated Java 17 / JS</text>
          <text x="500" y="94" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">Time Limit + Tree Kill</text>
          <text x="500" y="112" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="IBM Plex Mono, monospace">64 KB Output Cap</text>

          {/* Arrow 3 -> 4 */}
          <line x1="590" y1="82" x2="622" y2="82" stroke="var(--ink-muted)" strokeWidth="1.2" />
          <polygon points="620,78 628,82 620,86" fill="var(--ink-muted)" />

          {/* Node 4: MySQL & Server Verification */}
          <rect x="630" y="38" width="118" height="88" rx="4" fill="var(--surface-tint)" stroke="var(--rule)" strokeWidth="1.2" />
          <text x="689" y="64" textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">MySQL (4 Entities)</text>
          <text x="689" y="84" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">11 REST Endpoints</text>
          <text x="689" y="102" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">Server-only Tests</text>

          {/* Verification Base Strip */}
          <rect x="12" y="158" width="736" height="44" rx="4" fill="var(--surface-tint)" stroke="var(--rule)" strokeWidth="1" strokeDasharray="4 4" />
          <text x="380" y="184" textAnchor="middle" fill="var(--ink-muted)" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            25 automated tests (JUnit 5 + Spring MockMvc) verifying auth, problems, submissions &amp; code runner
          </text>
        </svg>
      </div>
      <figcaption className="font-mono-label text-xs text-[var(--ink-muted)]">
        Hidden test cases stay strictly on the server; timeouts terminate the full OS subprocess tree.
      </figcaption>
    </figure>
  );
}

function MeridianDiagram() {
  return (
    <figure className="space-y-3">
      <div className="rounded border border-[var(--rule)] bg-[var(--surface)] p-4 sm:p-5 overflow-x-auto">
        <svg
          role="img"
          viewBox="0 0 760 220"
          className="w-full min-w-[560px] h-auto"
        >
          <title>Meridian e-commerce flows and AWS deployment topology</title>

          {/* Top Row: 4 Core Flows */}
          <rect x="12" y="18" width="736" height="48" rx="4" fill="var(--surface-tint)" stroke="var(--rule)" strokeWidth="1" />
          <text x="380" y="46" textAnchor="middle" fill="var(--ink)" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            4 Core Flows:  01 User Registration   →   02 Product Browsing   →   03 Cart Management   →   04 Order Checkout
          </text>

          {/* Tier 1: Frontend */}
          <rect x="12" y="96" width="154" height="90" rx="4" fill="var(--surface-tint)" stroke="var(--rule)" strokeWidth="1.2" />
          <text x="89" y="128" textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">React.js UI</text>
          <text x="89" y="148" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">Bootstrap Responsive</text>
          <text x="89" y="166" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">HTTPS Client</text>

          <line x1="166" y1="141" x2="198" y2="141" stroke="var(--ink-muted)" strokeWidth="1.2" />
          <polygon points="196,137 204,141 196,145" fill="var(--ink-muted)" />

          {/* Tier 2: Nginx */}
          <rect x="206" y="96" width="144" height="90" rx="4" fill="var(--surface-tint)" stroke="var(--rule)" strokeWidth="1.2" />
          <text x="278" y="128" textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Nginx</text>
          <text x="278" y="148" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">Reverse Proxy</text>
          <text x="278" y="166" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">AWS EC2 Ingress</text>

          <line x1="350" y1="141" x2="382" y2="141" stroke="var(--ink-muted)" strokeWidth="1.2" />
          <polygon points="380,137 388,141 380,145" fill="var(--ink-muted)" />

          {/* Tier 3: Spring Boot on EC2 */}
          <rect x="390" y="96" width="182" height="90" rx="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="481" y="126" textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Spring Boot (EC2)</text>
          <text x="481" y="146" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">10+ RESTful Endpoints</text>
          <text x="481" y="164" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="IBM Plex Mono, monospace">JWT · BCrypt · JPA</text>

          <line x1="572" y1="141" x2="604" y2="141" stroke="var(--ink-muted)" strokeWidth="1.2" />
          <polygon points="602,137 610,141 602,145" fill="var(--ink-muted)" />

          {/* Tier 4: AWS RDS */}
          <rect x="612" y="96" width="136" height="90" rx="4" fill="var(--surface-tint)" stroke="var(--rule)" strokeWidth="1.2" />
          <text x="680" y="128" textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">AWS RDS</text>
          <text x="680" y="148" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">MySQL Database</text>
          <text x="680" y="166" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="IBM Plex Mono, monospace">Security Groups</text>
        </svg>
      </div>
      <figcaption className="font-mono-label text-xs text-[var(--ink-muted)]">
        Deployed on AWS EC2 and Amazon RDS behind Nginx with security-group isolation.
      </figcaption>
    </figure>
  );
}

function ProjectEntry({ project }) {
  const [activeTab, setActiveTab] = useState('summary');

  const tabs = [
    { id: 'summary', label: 'Summary' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'specs', label: 'Specifications' },
  ];

  return (
    <article className="pt-10 first:pt-0 border-t first:border-t-0 border-[var(--rule)]">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-[var(--ink)]">
            {project.title} — {project.subtitle}
          </h3>
          <p className="mt-1 font-mono-label text-xs text-[var(--ink-muted)]">
            {project.techStack.join(' · ')}
          </p>
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono-label text-xs text-[var(--ink)] editorial-link shrink-0"
        >
          <span>GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
        </a>
      </div>

      <ProjectTablist
        projectId={project.id}
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Tab 1: Summary */}
      <div
        role="tabpanel"
        aria-labelledby={`${project.id}-tab-summary`}
        hidden={activeTab !== 'summary'}
        tabIndex={activeTab === 'summary' ? 0 : undefined}
      >
        <ul className="space-y-2.5 text-sm sm:text-[15px] leading-[1.65] text-[var(--ink)] list-disc list-outside pl-4 marker:text-[var(--ink-muted)]">
          {project.highlights.map((item, idx) => (
            <li key={idx} className="pl-1 [text-wrap:pretty]">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Tab 2: Architecture Diagram */}
      <div
        role="tabpanel"
        aria-labelledby={`${project.id}-tab-architecture`}
        hidden={activeTab !== 'architecture'}
        tabIndex={activeTab === 'architecture' ? 0 : undefined}
      >
        {project.id === 'codearena' ? <CodeArenaDiagram /> : <MeridianDiagram />}
      </div>

      {/* Tab 3: Specifications Table */}
      <div
        role="tabpanel"
        aria-labelledby={`${project.id}-tab-specs`}
        hidden={activeTab !== 'specs'}
        tabIndex={activeTab === 'specs' ? 0 : undefined}
      >
        <div className="overflow-x-auto rounded border border-[var(--rule)] bg-[var(--surface)]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <caption className="px-4 py-3 text-left font-mono-label text-xs text-[var(--ink-muted)] border-b border-[var(--rule)]">
              {project.title} technical specifications and guarantees
            </caption>
            <thead>
              <tr className="border-b border-[var(--rule)] font-mono-label text-xs text-[var(--ink-muted)] bg-[var(--surface-tint)]">
                <th scope="col" className="py-2.5 px-4 font-medium">Component</th>
                <th scope="col" className="py-2.5 px-4 font-medium">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--rule)]">
              {project.id === 'codearena'
                ? project.specRows.map((row) => (
                    <tr key={row.component}>
                      <th scope="row" className="py-3 px-4 font-semibold text-[var(--ink)] whitespace-nowrap">
                        {row.component}
                      </th>
                      <td className="py-3 px-4 text-[var(--ink-muted)]">
                        <span className="font-mono-label text-[var(--ink)]">{row.specification}</span> — {row.verification}
                      </td>
                    </tr>
                  ))
                : project.coreFlows.map((flow) => (
                    <tr key={flow.step}>
                      <th scope="row" className="py-3 px-4 font-semibold text-[var(--ink)] whitespace-nowrap">
                        {flow.step}. {flow.title}
                      </th>
                      <td className="py-3 px-4 text-[var(--ink-muted)]">
                        <span className="font-mono-label text-[var(--ink)]">{flow.layer}</span> — {flow.detail}
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 sm:py-20 border-b border-[var(--rule)]">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <h2 className="text-xs font-mono-label font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Projects
            </h2>
          </div>

          <div className="md:col-span-9 space-y-10">
            {projectsData.map((project) => (
              <ProjectEntry key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
