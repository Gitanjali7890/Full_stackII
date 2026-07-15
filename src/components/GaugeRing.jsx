const SIZE = 54
const STROKE = 4
const RADIUS = (SIZE - STROKE) / 2
const CIRC = 2 * Math.PI * RADIUS

export default function GaugeRing({ platform, length }) {
  const ratio = Math.min(length / platform.limit, 1)
  const over = length > platform.limit
  const near = !over && length / platform.limit >= 0.85

  const color = over ? 'var(--error)' : near ? 'var(--warn)' : platform.color
  const offset = CIRC * (1 - ratio)
  const remaining = platform.limit - length

  return (
    <div className="gauge" style={{ '--gauge-color': color }}>
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="var(--line)"
          strokeWidth={STROKE}
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          style={{ transition: 'stroke-dashoffset 180ms ease, stroke 180ms ease' }}
        />
      </svg>
      <div className="gauge-label">
        <span className="gauge-platform">{platform.initials}</span>
        <span className="gauge-count">{remaining < 0 ? `+${-remaining}` : remaining}</span>
      </div>
    </div>
  )
}