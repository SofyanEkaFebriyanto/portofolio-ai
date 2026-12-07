import type { Locale, ProjectDossier, ProjectStatus, UiCopy } from '../data/types';

interface ProjectShowcaseProps {
  locale: Locale;
  copy: UiCopy;
  projects: readonly ProjectDossier[];
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

function statusTone(status: ProjectStatus): 'ok' | 'info' {
  return status === 'live' || status === 'active' ? 'ok' : 'info';
}

function renderSecondarySchematic(slug: string) {
  if (slug === 'noirstudio-content-engine') {
    return (
      <div className="schematic-bay" aria-hidden="true">
        <svg viewBox="0 0 540 120" className="schematic-svg">
          <line x1="126" y1="60" x2="152" y2="60" stroke="#78756C" strokeWidth="1.5" />
          <line x1="258" y1="60" x2="284" y2="60" stroke="#78756C" strokeWidth="1.5" />
          <line x1="398" y1="60" x2="424" y2="60" stroke="#78756C" strokeWidth="1.5" />

          <rect x="12" y="34" width="114" height="52" rx="3" fill="#FFFFFF" stroke="#C4390D" strokeWidth="1.5" />
          <text x="69" y="56" textAnchor="middle" fill="#141413" fontSize="10" fontWeight="600" fontFamily="Chivo Mono, monospace">NOIR APP</text>
          <text x="69" y="72" textAnchor="middle" fill="#52504A" fontSize="8.5" fontFamily="Chivo Mono, monospace">Voice Brief</text>

          <rect x="152" y="34" width="106" height="52" rx="3" fill="#FFFFFF" stroke="#136F3A" strokeWidth="1.5" />
          <text x="205" y="56" textAnchor="middle" fill="#141413" fontSize="10" fontWeight="600" fontFamily="Chivo Mono, monospace">LLM CORE</text>
          <text x="205" y="72" textAnchor="middle" fill="#52504A" fontSize="8.5" fontFamily="Chivo Mono, monospace">Architect</text>

          <rect x="284" y="34" width="114" height="52" rx="3" fill="#FFFFFF" stroke="#141413" strokeWidth="1.5" />
          <text x="341" y="56" textAnchor="middle" fill="#141413" fontSize="10" fontWeight="600" fontFamily="Chivo Mono, monospace">REMOTION</text>
          <text x="341" y="72" textAnchor="middle" fill="#52504A" fontSize="8.5" fontFamily="Chivo Mono, monospace">Script + VO</text>

          <rect x="424" y="34" width="104" height="52" rx="3" fill="#FFFFFF" stroke="#78756C" strokeWidth="1.5" />
          <text x="476" y="56" textAnchor="middle" fill="#141413" fontSize="10" fontWeight="600" fontFamily="Chivo Mono, monospace">MASTER</text>
          <text x="476" y="72" textAnchor="middle" fill="#52504A" fontSize="8.5" fontFamily="Chivo Mono, monospace">-16 LUFS Out</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="schematic-bay" aria-hidden="true">
      <svg viewBox="0 0 540 120" className="schematic-svg">
        <line x1="126" y1="60" x2="152" y2="60" stroke="#78756C" strokeWidth="1.5" />
        <line x1="262" y1="60" x2="288" y2="60" stroke="#78756C" strokeWidth="1.5" />
        <line x1="398" y1="60" x2="424" y2="60" stroke="#78756C" strokeWidth="1.5" />

        <rect x="12" y="34" width="114" height="52" rx="3" fill="#FFFFFF" stroke="#C4390D" strokeWidth="1.5" />
        <text x="69" y="56" textAnchor="middle" fill="#141413" fontSize="10" fontWeight="600" fontFamily="Chivo Mono, monospace">SCOPE</text>
        <text x="69" y="72" textAnchor="middle" fill="#52504A" fontSize="8.5" fontFamily="Chivo Mono, monospace">Noir / Target</text>

        <rect x="152" y="34" width="110" height="52" rx="3" fill="#FFFFFF" stroke="#136F3A" strokeWidth="1.5" />
        <text x="207" y="56" textAnchor="middle" fill="#141413" fontSize="10" fontWeight="600" fontFamily="Chivo Mono, monospace">LLM AUDIT</text>
        <text x="207" y="72" textAnchor="middle" fill="#52504A" fontSize="8.5" fontFamily="Chivo Mono, monospace">Vibe-Code</text>

        <rect x="288" y="34" width="110" height="52" rx="3" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
        <text x="343" y="56" textAnchor="middle" fill="#141413" fontSize="10" fontWeight="600" fontFamily="Chivo Mono, monospace">GO SCANNER</text>
        <text x="343" y="72" textAnchor="middle" fill="#52504A" fontSize="8.5" fontFamily="Chivo Mono, monospace">ARTEX Probes</text>

        <rect x="424" y="34" width="104" height="52" rx="3" fill="#FFFFFF" stroke="#78756C" strokeWidth="1.5" />
        <text x="476" y="56" textAnchor="middle" fill="#141413" fontSize="10" fontWeight="600" fontFamily="Chivo Mono, monospace">EVIDENCE</text>
        <text x="476" y="72" textAnchor="middle" fill="#52504A" fontSize="8.5" fontFamily="Chivo Mono, monospace">Postgres + UI</text>
      </svg>
    </div>
  );
}

export function ProjectShowcase({
  locale,
  copy,
  projects,
  onSelectProject,
}: ProjectShowcaseProps) {
  const featured = projects.filter((project) => project.previewImage);
  const secondary = projects.filter((project) => !project.previewImage);

  return (
    <section id="systems" className="work-section" aria-labelledby="work-heading">
      <div className="container">
        <div className="band-header">
          <h2 id="work-heading" className="band-title">
            {copy.workTitle}
          </h2>
          <p className="band-subtitle">{copy.workSubtitle}</p>
        </div>

        <div className="work-list">
          {featured.map((project, idx) => {
            const tone = statusTone(project.status);
            const liveLink = project.links.find((link) => link.kind === 'live');
            const repoLink = project.links.find((link) => link.kind === 'github');
            const preview = project.previewImage!;
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={project.slug}
                className={
                  isReversed
                    ? 'work-plate-featured work-plate-featured--reversed'
                    : 'work-plate-featured'
                }
              >
                <div className="work-plate-media">
                  <div className="viewport-bezel">
                    <img
                      src={preview.src}
                      width={preview.width}
                      height={preview.height}
                      alt={preview.alt[locale]}
                      loading="eager"
                      fetchPriority={idx === 0 ? 'high' : 'auto'}
                      className="viewport-img"
                    />
                    <div className="viewport-caption">
                      <span className="viewport-live-tag">
                        <span className="viewport-led" aria-hidden="true" />
                        <span>{preview.caption}</span>
                      </span>
                      <span>
                        {project.index} / {copy.domainLabels[project.domain]}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="work-plate-body">
                  <div className="plate-meta-row">
                    <span className="plate-index">
                      {project.index} / {copy.domainLabels[project.domain]}
                    </span>
                    <span className="status-inline" data-tone={tone}>
                      <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />
                      {copy.statusLabels[project.status]}
                    </span>
                  </div>

                  <h3 className="plate-title">{project.name}</h3>
                  <p className="plate-tagline">{project.tagline[locale]}</p>
                  <p className="plate-summary">{project.summary[locale]}</p>

                  <dl className="plate-specs">
                    <div className="plate-spec-row">
                      <dt className="plate-spec-key">{copy.plateComponentsLabel}</dt>
                      <dd className="plate-spec-val">{project.coreComponents[locale].join(' / ')}</dd>
                    </div>
                    <div className="plate-spec-row">
                      <dt className="plate-spec-key">{copy.plateStackLabel}</dt>
                      <dd className="plate-spec-val mono">{project.stack.join(', ')}</dd>
                    </div>
                  </dl>

                  <div className="plate-actions">
                    <button
                      type="button"
                      className="btn btn-ink"
                      aria-label={`${copy.inspectDossier}: ${project.name}`}
                      onClick={(e) => onSelectProject(project.slug, e.currentTarget)}
                    >
                      {copy.inspectDossier}
                    </button>
                    {liveLink && (
                      <a
                        href={liveLink.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                      >
                        {project.slug === 'kantor-ai' ? copy.openLiveOffice : copy.openLiveApp}
                      </a>
                    )}
                    {repoLink && (
                      <a
                        href={repoLink.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost"
                      >
                        {repoLink.label[locale]}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="work-pair">
          {secondary.map((project) => {
            const tone = statusTone(project.status);
            const repoLink = project.links.find((link) => link.kind === 'github');

            return (
              <article key={project.slug} className="work-plate-secondary">
                <div className="plate-meta-row">
                  <span className="plate-index">
                    {project.index} / {copy.controlledBadgeLabel}
                  </span>
                  <span className="status-inline" data-tone={tone}>
                    <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />
                    {copy.statusLabels[project.status]}
                  </span>
                </div>

                {renderSecondarySchematic(project.slug)}

                <h3 className="plate-title">{project.name}</h3>
                {project.status === 'fork-adaptation' && (
                  <p className="plate-attribution">{project.roleNote[locale]}</p>
                )}
                <p className="plate-tagline">{project.tagline[locale]}</p>
                <p className="plate-summary">{project.summary[locale]}</p>

                <dl className="plate-specs">
                  <div className="plate-spec-row">
                    <dt className="plate-spec-key">{copy.plateComponentsLabel}</dt>
                    <dd className="plate-spec-val">{project.coreComponents[locale].join(' / ')}</dd>
                  </div>
                  <div className="plate-spec-row">
                    <dt className="plate-spec-key">{copy.plateStackLabel}</dt>
                    <dd className="plate-spec-val mono">{project.stack.join(', ')}</dd>
                  </div>
                </dl>

                <div className="plate-actions">
                  <button
                    type="button"
                    className="btn btn-ink"
                    aria-label={`${copy.inspectDossier}: ${project.name}`}
                    onClick={(e) => onSelectProject(project.slug, e.currentTarget)}
                  >
                    {copy.inspectDossier}
                  </button>
                  {repoLink && (
                    <a
                      href={repoLink.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost"
                    >
                      {repoLink.label[locale]}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
