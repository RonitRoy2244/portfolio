import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { skillsGroups } from '../data/portfolioData';

export default function SkillsSection() {
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLowerCase();

  const visibleGroups = skillsGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.toLowerCase().includes(normalizedQuery)
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section id="skills" className="py-16 sm:py-20 border-b border-[var(--rule)]">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-xs font-mono-label font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Technical Skills
            </h2>

            <search>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-1.5">
                <label
                  htmlFor="skill-filter"
                  className="block text-xs text-[var(--ink-muted)]"
                >
                  Filter skills
                </label>
                <div className="relative">
                  <Search
                    className="w-3.5 h-3.5 text-[var(--ink-muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="skill-filter"
                    name="q"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. Spring, JUnit"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    className="w-full min-h-[40px] pl-8 pr-2.5 py-1.5 rounded text-base sm:text-xs font-mono-label border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
                  />
                </div>
              </form>
            </search>
          </div>

          <div className="md:col-span-9">
            {visibleGroups.length > 0 ? (
              <dl className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
                {visibleGroups.map((group) => (
                  <div
                    key={group.id}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <dt className="sm:col-span-4 font-mono-label text-xs font-semibold text-[var(--accent)]">
                      {group.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm sm:text-[15px] leading-relaxed text-[var(--ink)]">
                      {group.items.join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="py-6 border-t border-b border-[var(--rule)] flex items-center justify-between gap-4">
                <p className="text-sm text-[var(--ink-muted)] font-mono-label">
                  No skills matched &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-mono-label text-[var(--ink)] editorial-link cursor-pointer"
                >
                  Clear filter
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
