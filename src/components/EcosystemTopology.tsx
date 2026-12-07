import { useState } from 'react';
import type { ProjectDossier, UiCopy } from '../data/types';

interface EcosystemTopologyProps {
  projects: readonly ProjectDossier[];
  activeSlug: string | null;
  copy: UiCopy;
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

const SATELLITE_COORDS: ReadonlyArray<{
  x: number;
  y: number;
  hubX: number;
  hubY: number;
  shortLabel: string;
}> = [
  { x: 76, y: 224, hubX: 176, hubY: 156, shortLabel: 'KANTOR AI' },
  { x: 220, y: 238, hubX: 220, hubY: 156, shortLabel: 'NOIR STUDIO' },
  { x: 364, y: 224, hubX: 264, hubY: 156, shortLabel: 'NOIRSKALA' },
];

export function EcosystemTopology({
  projects,
  activeSlug,
  copy,
  onSelectProject,
}: EcosystemTopologyProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [focusedSlug, setFocusedSlug] = useState<string | null>(null);
  const focusSlug = hoveredSlug ?? focusedSlug ?? activeSlug;

  const hubProject = projects.find((project) => project.domain === 'hub') ?? projects[0];
  const satellites = projects.filter((project) => project.domain === 'controlled');
  const isHubActive = hubProject ? focusSlug === hubProject.slug : false;

  return (
    <div className="topology-frame">
      <div className="topology-header">
        <span className="topology-title">{copy.topologyTitle}</span>
        <span className="topology-hint">{copy.topologyHint}</span>
      </div>

      <div className="topology-svg-wrap" aria-hidden="true">
        <svg viewBox="0 0 440 280" className="topology-svg">
          {/* Local Infrastructure Context Nodes (Non-interactive) */}
          <line
            x1={164}
            y1={114}
            x2={94}
            y2={54}
            stroke={isHubActive ? '#79C0FF' : '#324052'}
            strokeWidth={isHubActive ? 1.75 : 1.25}
            strokeDasharray="4 4"
          />
          <rect
            x="18"
            y="14"
            width="152"
            height="40"
            rx="5"
            fill="#121820"
            stroke={isHubActive ? '#79C0FF' : '#5A697B'}
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />
          <text
            x="94"
            y="32"
            textAnchor="middle"
            fill="#E6EDF3"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            OBSIDIAN MEMORY
          </text>
          <text
            x="94"
            y="45"
            textAnchor="middle"
            fill="#919CA8"
            fontSize="8.2"
            fontFamily="JetBrains Mono, monospace"
          >
            Local Private Vault
          </text>

          <line
            x1={276}
            y1={114}
            x2={346}
            y2={54}
            stroke={isHubActive ? '#3FB950' : '#324052'}
            strokeWidth={isHubActive ? 1.75 : 1.25}
            strokeDasharray="4 4"
          />
          <rect
            x="270"
            y="14"
            width="152"
            height="40"
            rx="5"
            fill="#121820"
            stroke={isHubActive ? '#3FB950' : '#5A697B'}
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />
          <text
            x="346"
            y="32"
            textAnchor="middle"
            fill="#E6EDF3"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            LAN / ROUTER
          </text>
          <text
            x="346"
            y="45"
            textAnchor="middle"
            fill="#919CA8"
            fontSize="8.2"
            fontFamily="JetBrains Mono, monospace"
          >
            Same-Subnet Devices
          </text>

          {/* Controlled Satellite Engines */}
          {satellites.map((project, idx) => {
            const pt = SATELLITE_COORDS[idx] ?? {
              x: 220,
              y: 238,
              hubX: 220,
              hubY: 156,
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
                  y2={pt.y - 10}
                  stroke={isHighlighted ? '#E8B84B' : '#324052'}
                  strokeWidth={isDirectFocus ? 2.25 : isHighlighted ? 1.75 : 1.25}
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isDirectFocus ? 9 : 7}
                  fill={isDirectFocus ? '#E8B84B' : '#18202B'}
                  stroke={isHighlighted ? '#E8B84B' : '#657589'}
                  strokeWidth={1.5}
                />
                <text
                  x={pt.x}
                  y={pt.y + 22}
                  textAnchor="middle"
                  fill={isDirectFocus ? '#E8B84B' : '#919CA8'}
                  fontSize="9.5"
                  fontWeight={isDirectFocus ? '600' : '500'}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {project.index} {pt.shortLabel}
                </text>
              </g>
            );
          })}

          {/* Center Control Hub: 01 Noir App */}
          <rect
            x="140"
            y="104"
            width="160"
            height="52"
            rx="6"
            fill="#121820"
            stroke={isHubActive ? '#E8B84B' : '#B78A1F'}
            strokeWidth={isHubActive ? '2.25' : '1.5'}
          />
          <text
            x="220"
            y="126"
            textAnchor="middle"
            fill="#E6EDF3"
            fontSize="11"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            {copy.topologyHubLabel}
          </text>
          <text
            x="220"
            y="142"
            textAnchor="middle"
            fill="#E8B84B"
            fontSize="8.8"
            fontFamily="JetBrains Mono, monospace"
          >
            {copy.topologyHubSublabel}
          </text>
        </svg>
      </div>

      <div className="topology-node-grid">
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
              <span>
                <span className="topology-node-index">{project.index}</span>
                {project.name}
              </span>
              <span className="topology-node-domain">{copy.domainLabels[project.domain]}</span>
            </button>
          );
        })}
      </div>

      <div className="topology-infra-row">
        <span className="topology-infra-pill">{copy.topologyObsidianLabel}</span>
        <span className="topology-infra-pill">{copy.topologyLanLabel}</span>
      </div>
    </div>
  );
}
