import type { Locale, ProjectDossier, ProjectStatus, UiCopy } from '../data/types';

interface ControlHubSpotlightProps {
  locale: Locale;
  copy: UiCopy;
  projects: readonly ProjectDossier[];
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

function statusTone(status: ProjectStatus): 'ok' | 'info' {
  return status === 'live' || status === 'active' ? 'ok' : 'info';
}

export function ControlHubSpotlight({
  locale,
  copy,
  projects,
  onSelectProject,
}: ControlHubSpotlightProps) {
  const hub = projects.find((project) => project.domain === 'hub') ?? projects[0];
  const controlled = projects.filter((project) => project.domain === 'controlled');

  if (!hub) return null;

  const hubTone = statusTone(hub.status);
  const hubRepoLink = hub.links.find((link) => link.kind === 'github');

  return (
    <section id="architecture" className="spotlight-section" aria-labelledby="spotlight-heading">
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
                {hub.index} / {copy.domainLabels[hub.domain]}
              </span>
              <span className="status-label" data-tone={hubTone}>
                <span className={`status-dot status-dot-${hubTone}`} aria-hidden="true" />
                {copy.statusLabels[hub.status]}
              </span>
            </div>

            <h3 className="spotlight-title">{hub.name}</h3>
            <p className="spotlight-desc">{hub.summary[locale]}</p>

            <div>
              <h4 className="drawer-section-label">{copy.spotlightComponentsLabel}</h4>
              <ul className="hub-components-list">
                {hub.coreComponents[locale].map((component) => (
                  <li key={component} className="hub-component-item">
                    {component}
                  </li>
                ))}
              </ul>
            </div>

            <div className="spotlight-schematic" aria-hidden="true">
              <svg viewBox="0 0 560 92" className="arch-diagram-svg">
                <rect x="8" y="20" width="118" height="52" rx="5" fill="#121820" stroke="#E8B84B" />
                <text
                  x="67"
                  y="43"
                  textAnchor="middle"
                  fill="#E6EDF3"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Voice App
                </text>
                <text
                  x="67"
                  y="59"
                  textAnchor="middle"
                  fill="#919CA8"
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Web + Android
                </text>

                <line x1="126" y1="46" x2="152" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="152" y="20" width="128" height="52" rx="5" fill="#121820" stroke="#3FB950" />
                <text
                  x="216"
                  y="43"
                  textAnchor="middle"
                  fill="#E6EDF3"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  noir-brain
                </text>
                <text
                  x="216"
                  y="59"
                  textAnchor="middle"
                  fill="#919CA8"
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Armbian HG680P
                </text>

                <line x1="280" y1="46" x2="306" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="306" y="20" width="116" height="52" rx="5" fill="#121820" stroke="#79C0FF" />
                <text
                  x="364"
                  y="43"
                  textAnchor="middle"
                  fill="#E6EDF3"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  LLM + Obsidian
                </text>
                <text
                  x="364"
                  y="59"
                  textAnchor="middle"
                  fill="#919CA8"
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Local Memory
                </text>

                <line x1="422" y1="46" x2="444" y2="46" stroke="#657589" strokeWidth="1.5" />
                <rect x="444" y="20" width="108" height="52" rx="5" fill="#121820" stroke="#E8B84B" />
                <text
                  x="498"
                  y="43"
                  textAnchor="middle"
                  fill="#E6EDF3"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  LAN &amp; Engines
                </text>
                <text
                  x="498"
                  y="59"
                  textAnchor="middle"
                  fill="#919CA8"
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Devices + 3 AI
                </text>
              </svg>
            </div>

            <div className="spotlight-actions">
              <button
                type="button"
                className="btn btn-primary"
                aria-label={`${copy.inspectDossier}: ${hub.name}`}
                onClick={(e) => onSelectProject(hub.slug, e.currentTarget)}
              >
                {copy.inspectDossier}
              </button>
              {hubRepoLink && (
                <a
                  href={hubRepoLink.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-surface"
                >
                  {hubRepoLink.label[locale]}
                </a>
              )}
            </div>
          </article>

          <div className="routing-rail">
            <h3 className="routing-rail-heading">{copy.spotlightRoutingLabel}</h3>

            {controlled.map((engine) => {
              const tone = statusTone(engine.status);
              const liveLink = engine.links.find((link) => link.kind === 'live');
              return (
                <article key={engine.slug} className="routing-row">
                  <div className="spotlight-meta">
                    <span className="spotlight-index">{engine.index}</span>
                    <span className="status-label" data-tone={tone}>
                      <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />
                      {copy.statusLabels[engine.status]}
                    </span>
                  </div>
                  <div className="routing-row-main">
                    <h4 className="routing-row-title">{engine.name}</h4>
                    <p className="routing-row-desc">{engine.tagline[locale]}</p>
                  </div>
                  <div className="routing-row-actions">
                    {liveLink && (
                      <a
                        href={liveLink.url}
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
                      aria-label={`${copy.inspectDossier}: ${engine.name}`}
                      onClick={(e) => onSelectProject(engine.slug, e.currentTarget)}
                    >
                      {copy.inspectDossier}
                    </button>
                  </div>
                </article>
              );
            })}

            <div className="routing-row routing-row-static">
              <div className="spotlight-meta">
                <span className="controlled-tag">{copy.spotlightInfraTag}</span>
              </div>
              <div className="routing-row-main">
                <h4 className="routing-row-title">{copy.spotlightLanLabel}</h4>
                <p className="routing-row-desc">{copy.spotlightLanDetail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
