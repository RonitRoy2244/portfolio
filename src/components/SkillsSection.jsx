import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { skillsGroups } from '../data/portfolioData';

export default function SkillsSection() {
  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('all');

  const normalizedQuery = query.trim().toLowerCase();

  const visibleGroups = skillsGroups
    .filter((group) => selectedGroup === 'all' || group.id === selectedGroup)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.toLowerCase().includes(normalizedQuery)
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section id="skills" className="py-16 sm:py-20 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-spec text-xs uppercase tracking-widest text-[var(--accent)] mb-2">
              Technical Skills
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Stack, testing &amp; core engineering foundations.
            </h2>
          </div>

          {/* Semantic <search> landmark */}
          <search className="w-full lg:w-80">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-1.5"
            >
              <label
                htmlFor="skill-filter"
                className="font-mono-spec text-xs text-[var(--text-muted)]"
              >
                Filter skills by keyword
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="skill-filter"
                  name="q"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Spring Boot, JUnit, MySQL"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-md text-base sm:text-sm font-mono-spec border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>
            </form>
          </search>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Skill categories">
          <button
            type="button"
            onClick={() => setSelectedGroup('all')}
            aria-pressed={selectedGroup === 'all'}
            className={`px-3 py-1.5 min-h-[36px] rounded-md text-xs font-mono-spec border transition-colors cursor-pointer ${
              selectedGroup === 'all'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-semibold'
                : 'bg-[var(--surface)] text-[var(--text-muted)] border-[var(--border)] hover:text-[var(--text-primary)]'
            }`}
          >
            All Categories
          </button>
          {skillsGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroup(group.id)}
              aria-pressed={selectedGroup === group.id}
              className={`px-3 py-1.5 min-h-[36px] rounded-md text-xs font-mono-spec border transition-colors cursor-pointer ${
                selectedGroup === group.id
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-semibold'
                  : 'bg-[var(--surface)] text-[var(--text-muted)] border-[var(--border)] hover:text-[var(--text-primary)]'
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>

        {/* Skills Matrix Grid */}
        {visibleGroups.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 border border-[var(--border)] bg-[var(--surface)] rounded-lg overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
            {visibleGroups.map((group, idx) => (
              <div
                key={group.id}
                className={`p-6 ${
                  idx >= 2 ? 'border-t border-[var(--border)]' : ''
                } ${
                  visibleGroups.length % 2 === 1 && idx === visibleGroups.length - 1
                    ? 'md:col-span-2'
                    : ''
                }`}
              >
                <h3 className="font-mono-spec text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-4">
                  {group.label}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs sm:text-sm font-medium px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-center space-y-3">
            <p className="text-sm text-[var(--text-muted)] font-mono-spec">
              No skills matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedGroup('all');
              }}
              className="px-3.5 py-2 rounded-md text-xs font-mono-spec border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
            >
              Reset filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
