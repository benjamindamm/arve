// Use the same frame and selection colour at different scales.
export function LayoutSketch({ kind }) {
  const panel = '#fff'
  const line = '#a8bdb6'
  const tint = '#d7ebe2'
  const ink = '#285b4b'
  return (
    <svg className="layout-sketch" viewBox="0 0 144 84" aria-hidden="true" fill="none" strokeLinecap="round">
      <rect width="144" height="84" rx="7" fill="#eff4f2" />
      {kind === 'task' && (
        <>
          <rect x="19" y="10" width="106" height="64" rx="4" fill={panel} stroke={line} />
          <path d="M29 19h29" stroke={ink} strokeWidth="3" />
          {[33, 48, 63].map((y, i) => (
            <g key={y} transform={`translate(25 ${y})`}>
              {i === 1 && <rect y="-7" width="94" height="14" rx="3" fill={tint} />}
              <circle cx="7" r="2" fill={i === 1 ? ink : line} />
              <path d="M15 0h30m23 0h10" stroke={i === 1 ? ink : line} strokeWidth="2.5" />
              <path d="M86 -2l2 2-2 2" stroke={ink} strokeWidth="1.4" />
            </g>
          ))}
        </>
      )}
      {kind === 'reflow' && (
        <>
          <rect x="9" y="18" width="68" height="48" rx="3" fill={panel} stroke={line} />
          <rect x="51" y="22" width="22" height="40" rx="2" fill={tint} stroke={ink} />
          <path d="M15 28h21m-21 10h29m-29 7h29m-29 7h21" stroke={line} strokeWidth="2.5" />
          <path d="M83 42h13m-5-5 5 5-5 5" stroke={ink} strokeWidth="1.6" />
          <rect x="103" y="9" width="32" height="66" rx="4" fill={panel} stroke={line} />
          <path d="M108 18h12m-12 9h21m-21 6h21m-21 6h14" stroke={line} strokeWidth="2.5" />
          <rect x="107" y="46" width="24" height="24" rx="2" fill={tint} stroke={ink} />
        </>
      )}
      {kind === 'field' && (
        <>
          <path d="M23 17h37" stroke={ink} strokeWidth="4" />
          <rect x="21" y="26" width="102" height="25" rx="4" fill={panel} stroke={ink} strokeWidth="1.5" />
          <path d="M30 33v11" stroke={ink} strokeWidth="1.5" />
          <path d="M23 59h71" stroke={line} strokeWidth="3" />
          <rect x="92" y="66" width="31" height="10" rx="3" fill={ink} />
        </>
      )}
      {kind === 'frame' && (
        <>
          <rect x="18" y="10" width="108" height="64" rx="4" fill={panel} stroke={line} />
          <path d="M19 28h106M50 29v44" stroke={line} />
          <path d="M26 16h9m-9 3h9m-9 3h9" stroke={ink} strokeWidth="1.4" />
          <rect x="22" y="12" width="17" height="14" rx="3" stroke={ink} strokeWidth="1.5" />
          <rect x="22" y="34" width="24" height="9" rx="2" fill={tint} />
          <path d="M26 38h14" stroke={ink} strokeWidth="2" />
          <path d="M26 49h14m-14 9h10M60 38h25m-25 11h55m-55 7h46" stroke={line} strokeWidth="3" />
        </>
      )}
      {kind === 'appointment' && (
        <>
          <rect x="15" y="13" width="114" height="58" rx="4" fill={panel} stroke={line} />
          <rect x="20" y="19" width="51" height="14" rx="3" fill={tint} />
          <path d="M76 14v56" stroke={line} />
          {[26, 42, 58].map((y, i) => (
            <g key={y} fill={i ? line : ink}>
              <rect x="25" y={y - 4} width="8" height="8" rx="2" />
              <rect x="38" y={y - 1.5} width="26" height="3" rx="1.5" />
            </g>
          ))}
          <path d="M103 47s-10-10-10-16a10 10 0 1 1 20 0c0 6-10 16-10 16Z" fill={ink} />
          <circle cx="103" cy="31" r="3.5" fill={panel} />
          <path d="M89 55h28m-23 6h18" stroke={line} strokeWidth="2.5" />
        </>
      )}
    </svg>
  )
}
