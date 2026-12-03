import type { CapabilityPillar, Locale, ProjectDossier, UiCopy } from '../data/types';

interface CapabilitiesSectionProps {
  locale: Locale;
  copy: UiCopy;
  pillars: readonly CapabilityPillar[];
  projects: readonly ProjectDossier[];
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

export function CapabilitiesSection({
  locale,
  copy,
  pillars,
  projects,
  onSelectProject,
}: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="capabilities-section"
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <div className="section-header">
          <h2 id="capabilities-heading" className="section-title">
            {copy.capabilitiesTitle}
          </h2>
          <p className="section-subtitle">{copy.capabilitiesSubtitle}</p>
        </div>

        <div className="capabilities-grid">
          {pillars.map((pillar) => (
            <article key={pillar.id} className="capability-card">
              <h3 className="capability-title">{pillar.title[locale]}</h3>
              <p className="capability-desc">{pillar.description[locale]}</p>

              <div className="capability-proof-row" aria-label={copy.capabilitiesProofLabel}>
                {pillar.projectSlugs.map((slug) => {
                  const project = projects.find((item) => item.slug === slug);
                  if (!project) return null;
                  return (
                    <button
                      key={slug}
                      type="button"
                      className="proof-btn"
                      onClick={(e) => onSelectProject(project.slug, e.currentTarget)}
                    >
                      {project.index} {project.name}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
