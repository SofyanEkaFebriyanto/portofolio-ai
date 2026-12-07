import type { ProjectDossier, UiCopy } from '../data/types';
import { EcosystemTopology } from './EcosystemTopology';

interface HeroProps {
  copy: UiCopy;
  projects: readonly ProjectDossier[];
  activeSlug: string | null;
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

export function Hero({ copy, projects, activeSlug, onSelectProject }: HeroProps) {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">{copy.heroTitle}</h1>
          <p className="hero-role">{copy.heroRole}</p>
          <p className="hero-summary">{copy.heroSummary}</p>

          <p className="hero-availability">
            <span className="status-dot status-dot-ok" aria-hidden="true" />
            <span>{copy.availabilityFull}</span>
          </p>

          <div className="hero-cta-row">
            <a href="#systems" className="btn btn-primary">
              {copy.heroPrimaryCta}
            </a>
            <a
              href="https://github.com/SofyanEkaFebriyanto"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              {copy.heroSecondaryCta}
            </a>
          </div>
        </div>

        <EcosystemTopology
          projects={projects}
          activeSlug={activeSlug}
          copy={copy}
          onSelectProject={onSelectProject}
        />
      </div>
    </section>
  );
}
