import { useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { DomainKey, Locale, ProjectDossier, ProjectStatus, UiCopy } from '../data/types';

interface SystemsLedgerProps {
  locale: Locale;
  copy: UiCopy;
  projects: readonly ProjectDossier[];
  domainCounts: Record<DomainKey, number>;
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

const DOMAIN_ORDER: readonly DomainKey[] = ['all', 'hub', 'controlled'];

function statusTone(status: ProjectStatus): 'ok' | 'info' {
  return status === 'live' || status === 'active' ? 'ok' : 'info';
}

export function SystemsLedger({
  locale,
  copy,
  projects,
  domainCounts,
  onSelectProject,
}: SystemsLedgerProps) {
  const [activeDomain, setActiveDomain] = useState<DomainKey>('all');
  const [query, setQuery] = useState('');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (activeDomain !== 'all' && project.domain !== activeDomain) {
        return false;
      }
      if (!normalized) return true;
      const haystack = [
        project.name,
        project.tagline[locale],
        project.roleNote[locale],
        ...project.coreComponents[locale],
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [activeDomain, locale, projects, query]);

  const handleTabKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % DOMAIN_ORDER.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + DOMAIN_ORDER.length) % DOMAIN_ORDER.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = DOMAIN_ORDER.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const nextDomain = DOMAIN_ORDER[nextIndex];
    setActiveDomain(nextDomain);
    tabRefs.current[nextIndex]?.focus();
  };

  const resetFilters = () => {
    setActiveDomain('all');
    setQuery('');
  };

  return (
    <section id="systems" className="ledger-section" aria-labelledby="ledger-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="ledger-heading" className="section-title">
            {copy.ledgerTitle}
          </h2>
          <p className="section-subtitle">{copy.ledgerSubtitle}</p>
        </div>

        <div className="ledger-controls">
          <div className="filter-tablist" role="tablist" aria-label={copy.ledgerTitle}>
            {DOMAIN_ORDER.map((domain, index) => {
              const selected = activeDomain === domain;
              return (
                <button
                  key={domain}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  className="filter-tab"
                  onClick={() => setActiveDomain(domain)}
                  onKeyDown={(e) => handleTabKeyDown(index, e)}
                >
                  <span className="filter-tab-text">
                    {copy.domainLabels[domain]} ({domainCounts[domain]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="search-field">
            <label htmlFor="system-search" className="search-label">
              {copy.searchLabel}
            </label>
            <div className="search-input-wrap">
              <input
                id="system-search"
                type="search"
                className="search-input"
                value={query}
                placeholder={copy.searchPlaceholder}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query.length > 0 && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setQuery('')}
                  aria-label={copy.clearSearchLabel}
                >
                  {copy.clearSearchLabel}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="ledger-status-bar" aria-live="polite" aria-atomic="true">
          <span>
            {copy.countPrefix} {filteredProjects.length} {copy.countMiddle} {projects.length}{' '}
            {copy.countSuffix}
          </span>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-text">
              {copy.emptyStatePrefix} &ldquo;{query.trim()}&rdquo; {copy.emptyStateMiddle}{' '}
              <strong>{copy.domainLabels[activeDomain]}</strong>.
            </p>
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              {copy.resetFiltersLabel}
            </button>
          </div>
        ) : (
          <ul className="ledger-list">
            {filteredProjects.map((project) => {
              const tone = statusTone(project.status);
              return (
                <li key={project.slug} className="ledger-row">
                  <div className="ledger-row-main">
                    <span className="ledger-index">{project.index}</span>
                    <div className="ledger-title-group">
                      <span className="ledger-name">{project.name}</span>
                      <span className="ledger-tagline">{project.tagline[locale]}</span>
                      {(project.controlledByNoirApp || project.status === 'fork-adaptation') && (
                        <div className="ledger-flags-row">
                          {project.controlledByNoirApp && (
                            <span className="controlled-tag">{copy.controlledBadgeLabel}</span>
                          )}
                          {project.status === 'fork-adaptation' && (
                            <span className="ledger-role-note">{project.roleNote[locale]}</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="ledger-meta-group">
                    <span className="status-label" data-tone={tone}>
                      <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />
                      {copy.statusLabels[project.status]}
                    </span>
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="stack-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="ledger-action">
                    <button
                      type="button"
                      className="btn btn-surface"
                      aria-label={`${copy.inspectDossier}: ${project.name}`}
                      onClick={(e) => onSelectProject(project.slug, e.currentTarget)}
                    >
                      {copy.inspectDossier}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
