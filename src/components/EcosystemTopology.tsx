import { useState } from 'react';
import type { ProjectDossier, UiCopy } from '../data/types';

interface EcosystemTopologyProps {
  projects: readonly ProjectDossier[];
  activeSlug: string | null;
  copy: UiCopy;
  onSelectProject: (slug: string, trigger: HTMLElement | null) => void;
}

const NODE_COORDS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 76, y: 44 },
  { x: 220, y: 34 },
  { x: 364, y: 44 },
  { x: 400, y: 122 },
  { x: 364, y: 200 },
  { x: 220, y: 210 },
  { x: 76, y: 200 },
  { x: 40, y: 122 },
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

  return (
    <div className="topology-frame">
      <div className="topology-header">
        <span className="topology-title">{copy.topologyTitle}</span>
        <span className="topology-hint">{copy.topologyHint}</span>
      </div>

      <div className="topology-svg-wrap" aria-hidden="true">
        <svg viewBox="0 0 440 244" className="topology-svg">
          {projects.map((project, idx) => {
            const pt = NODE_COORDS[idx] ?? { x: 220, y: 122 };
            const isHighlighted = focusSlug === project.slug;
            return (
              <g key={project.slug}>
                <line
                  x1={220}
                  y1={122}
                  x2={pt.x}
                  y2={pt.y}
                  stroke={isHighlighted ? '#E8B84B' : '#324052'}
                  strokeWidth={isHighlighted ? 2 : 1.25}
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHighlighted ? 8 : 6}
                  fill={isHighlighted ? '#E8B84B' : '#18202B'}
                  stroke={isHighlighted ? '#E8B84B' : '#657589'}
                  strokeWidth={1.5}
                />
                <text
                  x={pt.x}
                  y={pt.y - 12}
                  textAnchor="middle"
                  fill={isHighlighted ? '#E8B84B' : '#919CA8'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {project.index}
                </text>
              </g>
            );
          })}

          <rect
            x="164"
            y="102"
            width="112"
            height="40"
            rx="6"
            fill="#121820"
            stroke="#E8B84B"
            strokeWidth="1.5"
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
    </div>
  );
}
