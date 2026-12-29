// Decorative previews use the handbook's ink and paper, not a new chart palette.
const ink = 'var(--overview-accent)'
const muted = 'var(--muted-foreground)'
const paper = 'var(--background)'

function Series({ points, dashed = false }) {
  return (
    <g fill={dashed ? muted : ink}>
      <polyline points={points.join(' ')} fill="none" stroke={dashed ? muted : ink}
        strokeWidth="2" strokeDasharray={dashed ? '4 4' : undefined} />
      {points.map(([x, y]) => dashed
        ? <rect key={x} x={x - 3} y={y - 3} width="6" height="6" />
        : <circle key={x} cx={x} cy={y} r="3.2" />)}
    </g>
  )
}

export function ChartSketch({ kind }) {
  return (
    <svg className="layout-sketch" viewBox="0 0 144 84" aria-hidden="true" fill="none"
      strokeLinecap="round" strokeLinejoin="round">
      <rect width="144" height="84" rx="7" fill="var(--overview-tint)" />
      {kind === 'comparison' && (
        <>
          <text x="12" y="52" fill={ink} fontSize="29" fontWeight="650">48</text>
          <path d="M59 17v50" stroke="var(--border)" />
          <Series points={[[70,58],[82,42],[94,54],[106,34],[118,26],[130,38]]} />
        </>
      )}
      {kind === 'series' && (
        <>
          <Series points={[[19,39],[54,19],[89,30],[124,15]]} />
          <Series dashed points={[[19,60],[54,50],[89,61],[124,41]]} />
        </>
      )}
      {kind === 'forms' && (
        <>
          <path d="M12 65h120" stroke="var(--border)" />
          <path d="M18 60V41m11 19V23m11 37V32" stroke={ink} strokeWidth="7" strokeLinecap="butt" />
          <path d="m55 53 11-21 10 9 11-20" stroke={ink} strokeWidth="3" />
          {[[102,54],[104,36],[112,43],[120,28],[128,33],[130,17]].map(([x,y]) =>
            <circle key={x} cx={x} cy={y} r="3" fill={ink} />)}
        </>
      )}
      {kind === 'gap' && (
        <>
          <path d="M23 12v51h108M18 24h5m-5 20h5m18 19v5m32-5v5m32-5v5" stroke={muted} strokeWidth="1.5" />
          <path d="M72 15v40" stroke={muted} strokeDasharray="2 4" />
          <Series points={[[32,51],[54,31]]} />
          <Series points={[[90,39],[109,20],[128,25]]} />
        </>
      )}
      {kind === 'point' && (
        <>
          <path d="m14 59 29-20 30 9 30-16 27-13" stroke={ink} strokeWidth="2.5" />
          <path d="M73 31v39" stroke={muted} strokeDasharray="3 3" />
          <circle cx="73" cy="48" r="9" fill={paper} stroke={ink} />
          <circle cx="73" cy="48" r="5" fill={ink} />
          <rect x="56" y="8" width="34" height="22" rx="5" fill={ink} />
          <text x="73" y="24" fill={paper} textAnchor="middle" fontSize="14" fontWeight="600">12</text>
        </>
      )}
      {kind === 'table' && (
        <>
          <path d="M25 15h63m7 0h20" stroke={ink} strokeWidth="4" />
          <rect x="22" y="26" width="100" height="43" rx="3" fill={paper} stroke="var(--border)" />
          <path d="M22 40h100M22 55h100M88 26v43" stroke="var(--border)" />
          <path d="M31 33h32m-32 15h22m-22 14h30" stroke={muted} strokeWidth="3" />
          <path d="M101 33h12m-9 15h9m-16 14h16" stroke={ink} strokeWidth="3" />
        </>
      )}
    </svg>
  )
}
