import { useId } from 'react';
import type { ArchitectureGraph } from '../data/types';

interface ArchitectureDiagramProps {
  graph: ArchitectureGraph;
  title: string;
  diagramLabel?: string;
}

function toneStroke(tone?: 'accent' | 'ok' | 'info' | 'default'): string {
  switch (tone) {
    case 'accent':
      return '#C4390D';
    case 'ok':
      return '#136F3A';
    case 'info':
      return '#1D4ED8';
    default:
      return '#78756C';
  }
}

export function ArchitectureDiagram({
  graph,
  title,
  diagramLabel = 'architecture diagram',
}: ArchitectureDiagramProps) {
  const markerId = useId();
  const colWidth = 172;
  const rowHeight = 76;
  const boxW = 148;
  const boxH = 54;
  const padX = 16;
  const padY = 16;

  const svgWidth = Math.max(320, padX * 2 + (graph.cols - 1) * colWidth + boxW);
  const svgHeight = Math.max(88, padY * 2 + (graph.rows - 1) * rowHeight + boxH);

  const nodePos = new Map<string, { x: number; y: number }>();
  for (const node of graph.nodes) {
    nodePos.set(node.id, {
      x: padX + node.col * colWidth,
      y: padY + node.row * rowHeight,
    });
  }

  return (
    <div className="arch-diagram-box">
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="arch-diagram-svg"
        role="img"
        aria-label={`${title} ${diagramLabel}`}
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#78756C" />
          </marker>
        </defs>

        {graph.edges.map((edge) => {
          const from = nodePos.get(edge.from);
          const to = nodePos.get(edge.to);
          if (!from || !to) return null;

          const sameRow = from.y === to.y;
          let x1: number;
          let y1: number;
          let x2: number;
          let y2: number;

          if (sameRow) {
            if (from.x <= to.x) {
              x1 = from.x + boxW;
              y1 = from.y + boxH / 2;
              x2 = to.x;
              y2 = to.y + boxH / 2;
            } else {
              x1 = from.x;
              y1 = from.y + boxH / 2;
              x2 = to.x + boxW;
              y2 = to.y + boxH / 2;
            }
          } else if (from.y < to.y) {
            x1 = from.x + boxW / 2;
            y1 = from.y + boxH;
            x2 = to.x + boxW / 2;
            y2 = to.y;
          } else {
            x1 = from.x + boxW / 2;
            y1 = from.y;
            x2 = to.x + boxW / 2;
            y2 = to.y + boxH;
          }

          return (
            <line
              key={`${edge.from}->${edge.to}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#78756C"
              strokeWidth="1.5"
              data-bidirectional={edge.bidirectional ? 'true' : 'false'}
              markerStart={edge.bidirectional ? `url(#${markerId})` : undefined}
              markerEnd={`url(#${markerId})`}
            />
          );
        })}

        {graph.nodes.map((node) => {
          const pos = nodePos.get(node.id);
          if (!pos) return null;
          return (
            <g key={node.id}>
              <rect
                x={pos.x}
                y={pos.y}
                width={boxW}
                height={boxH}
                rx="3"
                fill="#FFFFFF"
                stroke={toneStroke(node.tone)}
                strokeWidth="1.5"
              />
              <text
                x={pos.x + boxW / 2}
                y={pos.y + 23}
                textAnchor="middle"
                fill="#141413"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="Chivo Mono, monospace"
              >
                {node.label}
              </text>
              {node.sublabel && (
                <text
                  x={pos.x + boxW / 2}
                  y={pos.y + 39}
                  textAnchor="middle"
                  fill="#52504A"
                  fontSize="8.5"
                  fontFamily="Chivo Mono, monospace"
                >
                  {node.sublabel}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
