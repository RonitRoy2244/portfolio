import React, { useState, useRef } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Cloud, Database, Lock, Server, ShieldCheck } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';

function ProjectTabs({ projectId, tabs, activeTab, onChange }) {
  const tabRefs = useRef([]);

  const handleKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      onChange(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={`${projectId} architecture sections`}
      className="flex items-center gap-6 overflow-x-auto overflow-y-hidden border-b border-[var(--border)] px-6 sm:px-8"
    >
      {tabs.map((tab, idx) => {
        const isSelected = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            id={`${projectId}-tab-${tab.id}`}
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className="case-tab flex-none py-3.5 text-xs font-mono-spec font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

function CodeArenaCard({ project }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [activeStageIdx, setActiveStageIdx] = useState(2); // Default focus on Isolated OS Subprocess

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'pipeline', label: 'Execution Pipeline' },
    { id: 'specs', label: 'System Specs' },
  ];

  const activeStage = project.pipelineStages[activeStageIdx];

  return (
    <article className="rounded-lg border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
      {/* Header */}
      <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--border)]">
        <div>
          <span className="font-mono-spec text-xs text-[var(--accent)]">
            Case Study {project.number}
          </span>
          <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            {project.title} —{' '}
            <span className="font-display italic font-normal text-[var(--text-muted)]">
              {project.subtitle}
            </span>
          </h3>
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[36px] rounded-md text-xs font-mono-spec border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors shrink-0"
        >
          <GithubIcon className="w-3.5 h-3.5" />
          <span>RonitRoy2244/codearena</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
        </a>
      </div>

      {/* Accessible Tabs */}
      <ProjectTabs
        projectId="codearena"
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Tab Panel 1: Overview */}
      <div
        role="tabpanel"
        aria-labelledby="codearena-tab-overview"
        hidden={activeTab !== 'overview'}
        tabIndex={activeTab === 'overview' ? 0 : undefined}
      >
        <div className="p-6 sm:p-8 space-y-6">
          <ul className="space-y-3">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text-primary)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] mt-1 shrink-0" aria-hidden="true" />
                <span className="[text-wrap:pretty]">{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-[var(--border)] flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono-spec text-[11px] px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Panel 2: Execution & Concurrency Pipeline */}
      <div
        role="tabpanel"
        aria-labelledby="codearena-tab-pipeline"
        hidden={activeTab !== 'pipeline'}
        tabIndex={activeTab === 'pipeline' ? 0 : undefined}
      >
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-xs font-mono-spec text-[var(--text-muted)]">
            Select any pipeline stage to inspect CodeArena&apos;s security and concurrency safeguards:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {project.pipelineStages.map((stage, idx) => {
              const selected = activeStageIdx === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  aria-pressed={selected}
                  className={`p-4 rounded-md border text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-[var(--accent)] bg-[var(--surface-subtle)]'
                      : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text-muted)]'
                  }`}
                >
                  <div className="font-mono-spec text-[11px] text-[var(--accent)] font-semibold">
                    Stage {stage.step}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                    {stage.title}
                  </div>
                  <div className="mt-1 font-mono-spec text-[11px] text-[var(--text-muted)]">
                    {stage.mechanism}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-5 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono-spec font-semibold text-[var(--accent)]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                Stage {activeStage.step}: {activeStage.title} ({activeStage.mechanism})
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-primary)]">
              {activeStage.detail}
            </p>
          </div>
        </div>
      </div>

      {/* Tab Panel 3: System Specs Table */}
      <div
        role="tabpanel"
        aria-labelledby="codearena-tab-specs"
        hidden={activeTab !== 'specs'}
        tabIndex={activeTab === 'specs' ? 0 : undefined}
      >
        <div className="p-6 sm:p-8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <caption className="text-left font-mono-spec text-xs text-[var(--text-muted)] pb-4">
              CodeArena backend architecture, limits, and automated test coverage summary
            </caption>
            <thead>
              <tr className="border-b border-[var(--border)] font-mono-spec text-xs text-[var(--text-muted)]">
                <th scope="col" className="py-2.5 pr-4 font-medium">Layer</th>
                <th scope="col" className="py-2.5 pr-4 font-medium">Implementation</th>
                <th scope="col" className="py-2.5 font-medium">Safeguard / Coverage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {project.specRows.map((row) => (
                <tr key={row.component}>
                  <th scope="row" className="py-3.5 pr-4 font-semibold text-[var(--text-primary)] whitespace-nowrap">
                    {row.component}
                  </th>
                  <td className="py-3.5 pr-4 font-mono-spec text-xs text-[var(--accent)]">
                    {row.specification}
                  </td>
                  <td className="py-3.5 text-xs sm:text-sm text-[var(--text-muted)]">
                    {row.verification}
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

function MeridianCard({ project }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedFlowIdx, setSelectedFlowIdx] = useState(0);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'flows', label: '4 Core Flows' },
    { id: 'topology', label: 'AWS Topology' },
  ];

  const activeFlow = project.coreFlows[selectedFlowIdx];

  return (
    <article className="rounded-lg border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
      {/* Header */}
      <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--border)]">
        <div>
          <span className="font-mono-spec text-xs text-[var(--accent)]">
            Case Study {project.number}
          </span>
          <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            {project.title} —{' '}
            <span className="font-display italic font-normal text-[var(--text-muted)]">
              {project.subtitle}
            </span>
          </h3>
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[36px] rounded-md text-xs font-mono-spec border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors shrink-0"
        >
          <GithubIcon className="w-3.5 h-3.5" />
          <span>RonitRoy2244/meridian-ecommerce</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
        </a>
      </div>

      {/* Accessible Tabs */}
      <ProjectTabs
        projectId="meridian"
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Tab Panel 1: Overview */}
      <div
        role="tabpanel"
        aria-labelledby="meridian-tab-overview"
        hidden={activeTab !== 'overview'}
        tabIndex={activeTab === 'overview' ? 0 : undefined}
      >
        <div className="p-6 sm:p-8 space-y-6">
          <ul className="space-y-3">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text-primary)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] mt-1 shrink-0" aria-hidden="true" />
                <span className="[text-wrap:pretty]">{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-[var(--border)] flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono-spec text-[11px] px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Panel 2: 4 Core User Flows */}
      <div
        role="tabpanel"
        aria-labelledby="meridian-tab-flows"
        hidden={activeTab !== 'flows'}
        tabIndex={activeTab === 'flows' ? 0 : undefined}
      >
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {project.coreFlows.map((flow, idx) => {
              const selected = selectedFlowIdx === idx;
              return (
                <button
                  key={flow.step}
                  type="button"
                  onClick={() => setSelectedFlowIdx(idx)}
                  aria-pressed={selected}
                  className={`p-4 rounded-md border text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-[var(--accent)] bg-[var(--surface-subtle)]'
                      : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text-muted)]'
                  }`}
                >
                  <div className="font-mono-spec text-[11px] text-[var(--accent)] font-semibold">
                    Flow {flow.step}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                    {flow.title}
                  </div>
                  <div className="mt-1 font-mono-spec text-[11px] text-[var(--text-muted)]">
                    {flow.layer}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-5 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] space-y-1.5">
            <div className="font-mono-spec text-xs font-semibold text-[var(--accent)]">
              Flow {activeFlow.step}: {activeFlow.title}
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-primary)]">
              {activeFlow.detail}
            </p>
          </div>
        </div>
      </div>

      {/* Tab Panel 3: AWS Cloud Topology */}
      <div
        role="tabpanel"
        aria-labelledby="meridian-tab-topology"
        hidden={activeTab !== 'topology'}
        tabIndex={activeTab === 'topology' ? 0 : undefined}
      >
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.topologyNodes.map((item, idx) => {
              const Icons = [Lock, Server, Cloud, Database];
              const TierIcon = Icons[idx];
              return (
                <div
                  key={item.tier}
                  className="p-4 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-spec text-[11px] text-[var(--accent)] font-semibold">
                      {item.tier}
                    </span>
                    <TierIcon className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">
                      {item.node}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed">
                      {item.role}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono-spec text-[var(--text-muted)]">
            <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
            <span>
              Deployed on AWS (EC2, RDS) behind Nginx with security groups restricting database access.
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const codeArena = projectsData.find((p) => p.id === 'codearena');
  const meridian = projectsData.find((p) => p.id === 'meridian');

  return (
    <section id="projects" className="py-16 sm:py-20 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono-spec text-xs uppercase tracking-widest text-[var(--accent)] mb-2">
            Engineering Case Studies
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Full-stack systems engineered for security, concurrency, and scale.
          </h2>
        </div>

        <div className="space-y-10">
          <CodeArenaCard project={codeArena} />
          <MeridianCard project={meridian} />
        </div>
      </div>
    </section>
  );
}
