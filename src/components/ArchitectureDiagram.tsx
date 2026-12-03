import type { ArchitectureGraph } from '../data/types';

interface ArchitectureDiagramProps {
  graph: ArchitectureGraph;
  title: string;
}

function toneStroke(tone?: 'gold' | 'ok' | 'info' | 'default'): string {
  switch (tone) {
    case 'gold':
      return '#E8B84B';
    case 'ok':
      return '#3FB950';
    case 'info':
      return '#79C0FF';
    default:
      return '#657589';
  }
}

export function ArchitectureDiagram({ graph, title }: ArchitectureDiagramProps) {
  const colWidth = 152;
  const rowHeight = 76;
  const boxW = 132;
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
        aria-label={`${title} architecture diagram`}
      >
        <defs>
          <marker
            id="arch-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#657589" />
          </marker>
        </defs>

        {graph.edges.map((edge) => {
          const from = nodePos.get(edge.from);
          const to = nodePos.get(edge.to);
          if (!from || !to) return null;

          const sameRow = from.y === to.y;
          const x1 = sameRow ? from.x + boxW : from.x + boxW / 2;
          const y1 = sameRow ? from.y + boxH / 2 : from.y + boxH;
          const x2 = sameRow ? to.x : to.x + boxW / 2;
          const y2 = sameRow ? to.y + boxH / 2 : to.y;

          return (
            <line
              key={`${edge.from}->${edge.to}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#657589"
              strokeWidth="1.5"
              markerEnd="url(#arch-arrow)"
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
                rx="5"
                fill="#121820"
                stroke={toneStroke(node.tone)}
                strokeWidth="1.5"
              />
              <text
                x={pos.x + boxW / 2}
                y={pos.y + 23}
                textAnchor="middle"
                fill="#E6EDF3"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
              {node.sublabel && (
                <text
                  x={pos.x + boxW / 2}
                  y={pos.y + 39}
                  textAnchor="middle"
                  fill="#919CA8"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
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
