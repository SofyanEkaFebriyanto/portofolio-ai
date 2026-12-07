import { useState } from 'react';
import type {
  CapabilityPillar,
  EcosystemTradeoff,
  Locale,
  ProjectDossier,
  UiCopy,
} from '../data/types';

interface SystemArchitectureProps {
  locale: Locale;
  copy: UiCopy;
  projects: readonly ProjectDossier[];
  pillars: readonly CapabilityPillar[];
  tradeoffs: EcosystemTradeoff;
  activeSlug: string | null;
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

const SATELLITE_COORDS: ReadonlyArray<{
  x: number;
  y: number;
  hubX: number;
  hubY: number;
  shortLabel: string;
}> = [
  { x: 180, y: 222, hubX: 340, hubY: 162, shortLabel: 'KANTOR AI' },
  { x: 420, y: 234, hubX: 420, hubY: 162, shortLabel: 'NOIR STUDIO' },
  { x: 660, y: 222, hubX: 500, hubY: 162, shortLabel: 'NOIRSKALA' },
];

export function SystemArchitecture({
  locale,
  copy,
  projects,
  pillars,
  tradeoffs,
  activeSlug,
  onSelectProject,
}: SystemArchitectureProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [focusedSlug, setFocusedSlug] = useState<string | null>(null);
  const focusSlug = hoveredSlug ?? focusedSlug ?? activeSlug;

  const hubProject = projects.find((project) => project.domain === 'hub') ?? projects[0];
  const satellites = projects.filter((project) => project.domain === 'controlled');
  const isHubActive = hubProject ? focusSlug === hubProject.slug : false;

  return (
    <section
      id="architecture"
      className="architecture-section"
      aria-labelledby="architecture-heading"
    >
      <div className="container">
        <div className="band-header">
          <h2 id="architecture-heading" className="band-title">
            {copy.architectureTitle}
          </h2>
          <p className="band-subtitle">{copy.architectureSubtitle}</p>
        </div>

        <div className="architecture-stack">
          <div className="topology-panel">
            <div className="topology-bar-header">
              <span className="topology-code">{copy.topologyTitle}</span>
              <span className="topology-hint">{copy.topologyHint}</span>
            </div>

            <div className="topology-bay" aria-hidden="true">
              <svg viewBox="0 0 840 276" className="topology-svg">
                {/* Non-interactive infrastructure links */}
                <line
                  x1={328}
                  y1={122}
                  x2={210}
                  y2={58}
                  stroke={isHubActive ? '#1D4ED8' : '#78756C'}
                  strokeWidth={isHubActive ? 2 : 1.25}
                  strokeDasharray="4 4"
                />
                <rect
                  x="86"
                  y="16"
                  width="210"
                  height="42"
                  rx="3"
                  fill="#F3F2EE"
                  stroke={isHubActive ? '#1D4ED8' : '#78756C'}
                  strokeWidth="1.25"
                  strokeDasharray="4 3"
                />
                <text
                  x="191"
                  y="34"
                  textAnchor="middle"
                  fill="#141413"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="Chivo Mono, monospace"
                >
                  OBSIDIAN MEMORY
                </text>
                <text
                  x="191"
                  y="48"
                  textAnchor="middle"
                  fill="#52504A"
                  fontSize="9"
                  fontFamily="Chivo Mono, monospace"
                >
                  Local Private Markdown Vault
                </text>

                <line
                  x1={512}
                  y1={122}
                  x2={630}
                  y2={58}
                  stroke={isHubActive ? '#136F3A' : '#78756C'}
                  strokeWidth={isHubActive ? 2 : 1.25}
                  strokeDasharray="4 4"
                />
                <rect
                  x="544"
                  y="16"
                  width="210"
                  height="42"
                  rx="3"
                  fill="#F3F2EE"
                  stroke={isHubActive ? '#136F3A' : '#78756C'}
                  strokeWidth="1.25"
                  strokeDasharray="4 3"
                />
                <text
                  x="649"
                  y="34"
                  textAnchor="middle"
                  fill="#141413"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="Chivo Mono, monospace"
                >
                  LAN / ROUTER
                </text>
                <text
                  x="649"
                  y="48"
                  textAnchor="middle"
                  fill="#52504A"
                  fontSize="9"
                  fontFamily="Chivo Mono, monospace"
                >
                  Same-Subnet Devices
                </text>

                {/* Outward controlled engine links */}
                {satellites.map((project, idx) => {
                  const pt = SATELLITE_COORDS[idx] ?? {
                    x: 420,
                    y: 234,
                    hubX: 420,
                    hubY: 162,
                    shortLabel: project.name.toUpperCase(),
                  };
                  const isHighlighted = focusSlug === project.slug || isHubActive;
                  const isDirectFocus = focusSlug === project.slug;
                  return (
                    <g key={project.slug}>
                      <line
                        x1={pt.hubX}
                        y1={pt.hubY}
                        x2={pt.x}
                        y2={pt.y - 11}
                        stroke={isHighlighted ? '#C4390D' : '#78756C'}
                        strokeWidth={isDirectFocus ? 2.25 : isHighlighted ? 1.75 : 1.25}
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isDirectFocus ? 9 : 7}
                        fill={isDirectFocus ? '#C4390D' : '#FFFFFF'}
                        stroke={isHighlighted ? '#C4390D' : '#141413'}
                        strokeWidth="1.75"
                      />
                      <text
                        x={pt.x}
                        y={pt.y + 24}
                        textAnchor="middle"
                        fill={isDirectFocus ? '#B8330A' : '#141413'}
                        fontSize="10.5"
                        fontWeight={isDirectFocus ? '600' : '500'}
                        fontFamily="Chivo Mono, monospace"
                      >
                        {project.index} {pt.shortLabel}
                      </text>
                    </g>
                  );
                })}

                {/* Center Hub Node */}
                <rect
                  x="316"
                  y="108"
                  width="208"
                  height="54"
                  rx="3"
                  fill="#FFFFFF"
                  stroke={isHubActive ? '#C4390D' : '#141413'}
                  strokeWidth={isHubActive ? '2.25' : '1.75'}
                />
                <text
                  x="420"
                  y="131"
                  textAnchor="middle"
                  fill="#141413"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Chivo Mono, monospace"
                >
                  {copy.topologyHubLabel}
                </text>
                <text
                  x="420"
                  y="148"
                  textAnchor="middle"
                  fill="#B8330A"
                  fontSize="9.5"
                  fontFamily="Chivo Mono, monospace"
                >
                  {copy.topologyHubSublabel}
                </text>
              </svg>
            </div>

            <div className="topology-selector-grid">
              {projects.map((project) => {
                const isActive = focusSlug === project.slug;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    className="topology-node-btn"
                    data-active={isActive}
                    onMouseEnter={() => setHoveredSlug(project.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    onFocus={() => setFocusedSlug(project.slug)}
                    onBlur={() => setFocusedSlug(null)}
                    onClick={(e) => onSelectProject(project.slug, e.currentTarget)}
                  >
                    <span className="topology-node-name">
                      <span className="topology-node-index">{project.index}</span>
                      <span>{project.name}</span>
                    </span>
                    <span className="topology-node-role">{copy.domainLabels[project.domain]}</span>
                  </button>
                );
              })}
            </div>

            <p className="topology-infra-note">{copy.topologyInfraSummary}</p>
          </div>

          <div className="tradeoffs-band">
            <div>
              <h3 className="tradeoffs-title">{copy.ecosystemTradeoffsTitle}</h3>
              <p className="band-subtitle">{copy.ecosystemTradeoffsSubtitle}</p>
            </div>

            <div className="tradeoffs-grid">
              <div className="tradeoffs-col">
                <h4 className="tradeoffs-heading" data-polarity="strength">
                  {copy.strengthsLabel}
                </h4>
                <ul className="tradeoffs-list">
                  {tradeoffs.strengths[locale].map((item) => (
                    <li key={item} className="tradeoffs-item">
                      <span className="tradeoffs-marker" data-polarity="strength" aria-hidden="true">
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="tradeoffs-col">
                <h4 className="tradeoffs-heading" data-polarity="limitation">
                  {copy.limitationsLabel}
                </h4>
                <ul className="tradeoffs-list">
                  {tradeoffs.limitations[locale].map((item) => (
                    <li key={item} className="tradeoffs-item">
                      <span
                        className="tradeoffs-marker"
                        data-polarity="limitation"
                        aria-hidden="true"
                      >
                        -
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="disciplines-band">
            <h3 className="tradeoffs-title">{copy.disciplinesTitle}</h3>
            <div className="disciplines-grid">
              {pillars.map((pillar) => (
                <div key={pillar.id} className="discipline-item">
                  <h4 className="discipline-title">{pillar.title[locale]}</h4>
                  <p className="discipline-desc">{pillar.description[locale]}</p>
                  <div className="discipline-proof-row" aria-label={copy.capabilitiesProofLabel}>
                    {pillar.projectSlugs.map((slug) => {
                      const project = projects.find((item) => item.slug === slug);
                      if (!project) return null;
                      return (
                        <button
                          key={slug}
                          type="button"
                          className="proof-link-btn"
                          onClick={(e) => onSelectProject(project.slug, e.currentTarget)}
                        >
                          {project.index} {project.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
