interface PitchAccentSvgProps {
  moras: string[];
  pattern: number[];
  compact?: boolean;
}

export function PitchAccentSvg({ moras, pattern, compact = false }: PitchAccentSvgProps) {
  const stepX = compact ? 32 : 46;
  const width = Math.max(moras.length * stepX + 24, 120);
  const height = compact ? 52 : 76;
  const yHigh = compact ? 14 : 20;
  const yLow = compact ? 30 : 44;
  const textY = compact ? 47 : 67;

  const points = moras.map((_, idx) => ({
    x: 16 + idx * stepX + stepX / 2 - 4,
    y: pattern[idx] === 1 ? yHigh : yLow,
  }));

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={compact ? 'h-12 w-auto' : 'h-20 w-auto max-w-full'}
      role="img"
      aria-label={`Biểu đồ trọng âm ${moras.join('')}`}
    >
      <line
        x1={10}
        y1={yHigh}
        x2={width - 10}
        y2={yHigh}
        stroke="currentColor"
        strokeOpacity={0.12}
        strokeDasharray="3 3"
      />
      <line
        x1={10}
        y1={yLow}
        x2={width - 10}
        y2={yLow}
        stroke="currentColor"
        strokeOpacity={0.12}
        strokeDasharray="3 3"
      />
      <polyline
        fill="none"
        stroke="var(--accent-primary)"
        strokeWidth={compact ? 2 : 2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        points={polyline}
      />
      {points.map((p, idx) => {
        const isDrop = idx < pattern.length - 1 && pattern[idx] === 1 && pattern[idx + 1] === 0;
        return (
          <g key={`${moras[idx]}-${idx}`}>
            <circle
              cx={p.x}
              cy={p.y}
              r={isDrop ? (compact ? 4.5 : 5.5) : compact ? 3.5 : 4.2}
              fill={isDrop ? 'var(--accent-primary)' : 'var(--bg-elevated)'}
              stroke="var(--accent-primary)"
              strokeWidth={compact ? 2 : 2.2}
            />
            <text
              x={p.x}
              y={textY}
              textAnchor="middle"
              className="fill-current"
              style={{
                fontSize: compact ? 12 : 15,
                fontWeight: isDrop ? 700 : 500,
              }}
            >
              {moras[idx]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
