import type { Locale, ProjectDossier, ProjectStatus, UiCopy } from '../data/types';

interface FlagshipSpotlightProps {
  locale: Locale;
  copy: UiCopy;
  projects: readonly ProjectDossier[];
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

function statusTone(status: ProjectStatus): 'ok' | 'info' {
  return status === 'live' || status === 'active' ? 'ok' : 'info';
}

export function FlagshipSpotlight({
  locale,
  copy,
  projects,
  onSelectProject,
}: FlagshipSpotlightProps) {
  const lead = projects.find((project) => project.featured === 'lead') ?? projects[0];
  const companions = projects.filter((project) => project.featured === 'companion');

  if (!lead) return null;

  const leadLiveLink = lead.links.find((link) => link.kind === 'live');

  return (
    <section className="spotlight-section" aria-labelledby="spotlight-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="spotlight-heading" className="section-title">
            {copy.spotlightTitle}
          </h2>
          <p className="section-subtitle">{copy.spotlightSubtitle}</p>
        </div>

        <div className="spotlight-grid">
          <article className="spotlight-lead">
            <div className="spotlight-meta">
              <span className="spotlight-index">
                {lead.index} / {copy.domainLabels[lead.domain]}
              </span>
              <span className="status-label" data-tone={statusTone(lead.status)}>
                <span
                  className={`status-dot status-dot-${statusTone(lead.status)}`}
                  aria-hidden="true"
                />
                {copy.statusLabels[lead.status]}
              </span>
            </div>

            <h3 className="spotlight-title">{lead.name}</h3>
            <p className="spotlight-desc">{lead.summary[locale]}</p>

            <div className="spotlight-schematic" aria-hidden="true">
              <svg viewBox="0 0 560 92" className="arch-diagram-svg">
                <rect x="8" y="20" width="118" height="52" rx="5" fill="#121820" stroke="#E8B84B" />
                <text x="67" y="43" textAnchor="middle" fill="#E6EDF3" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  NL Command
                </text>
                <text x="67" y="59" textAnchor="middle" fill="#919CA8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  /api/commands
                </text>

                <line x1="126" y1="46" x2="152" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="152" y="20" width="128" height="52" rx="5" fill="#121820" stroke="#3FB950" />
                <text x="216" y="43" textAnchor="middle" fill="#E6EDF3" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  Dispatcher
                </text>
                <text x="216" y="59" textAnchor="middle" fill="#919CA8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  156+ Agents
                </text>

                <line x1="280" y1="46" x2="306" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="306" y="20" width="112" height="52" rx="5" fill="#121820" stroke="#657589" />
                <text x="362" y="43" textAnchor="middle" fill="#E6EDF3" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  State Feed
                </text>
                <text x="362" y="59" textAnchor="middle" fill="#919CA8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  18 Divisions
                </text>

                <line x1="418" y1="46" x2="444" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="444" y="20" width="108" height="52" rx="5" fill="#121820" stroke="#E8B84B" />
                <text x="498" y="43" textAnchor="middle" fill="#E6EDF3" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  3D / 2D Stage
                </text>
                <text x="498" y="59" textAnchor="middle" fill="#919CA8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  Three.js / PixiJS
                </text>
              </svg>
            </div>

            <div className="spotlight-actions">
              {leadLiveLink && (
                <a
                  href={leadLiveLink.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  {copy.openLiveOffice}
                </a>
              )}
              <button
                type="button"
                className="btn btn-surface"
                aria-label={`${copy.inspectDossier}: ${lead.name}`}
                onClick={(e) => onSelectProject(lead.slug, e.currentTarget)}
              >
                {copy.inspectDossier}
              </button>
            </div>
          </article>

          <div className="spotlight-companions">
            {companions.map((project) => {
              const tone = statusTone(project.status);
              return (
                <article key={project.slug} className="spotlight-companion">
                  <div className="spotlight-meta">
                    <span className="spotlight-index">
                      {project.index} / {copy.domainLabels[project.domain]}
                    </span>
                    <span className="status-label" data-tone={tone}>
                      <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />
                      {copy.statusLabels[project.status]}
                    </span>
                  </div>
                  <h3 className="spotlight-title">{project.name}</h3>
                  <p className="spotlight-desc">{project.summary[locale]}</p>
                  <div className="spotlight-actions">
                    <button
                      type="button"
                      className="btn btn-surface"
                      aria-label={`${copy.inspectDossier}: ${project.name}`}
                      onClick={(e) => onSelectProject(project.slug, e.currentTarget)}
                    >
                      {copy.inspectDossier}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
