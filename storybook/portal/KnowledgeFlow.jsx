import './knowledge-flow.css'

const pine = '#215442'
const sage = '#aed7bd'
const gold = '#f6cb78'
const blue = '#a3cbe3'

// The same three source colours reappear on the page and in the product.
function Documents() {
  return [blue, gold, sage].map((color, i) => (
    <g key={color} transform={'translate(' + (12+i*34) + ' ' + (i===1 ? 12 : 24) + ')'}>
      <rect width="28" height="37" rx="4" fill="white"/>
      <path d="M6 25H22 M6 30H16"/>
      {i===0 ? <path d="M5 19V7H23V19Z M5 19L12 12L17 16L20 13L23 16" fill={color}/>
        : i===1 ? <path d="M6 8H22V18H6Z" fill={color}/>
          : <path d="M10 8L5 13L10 18 M18 8L23 13L18 18 M16 7L12 19"/>}
    </g>
  ))
}

function Page({checked}) {
  return <>
    <rect x="29" y="10" height="80" width="62" rx="6" fill="white"/>
    <path d="M39 23H67" strokeWidth="4"/>
    {[blue,gold,sage].map((color,i) => <g key={color} transform={'translate(39 '+(34+i*16)+')'}>
      <rect width="9" height="9" rx="2" fill={color}/>
      <path d="M15 2H42 M15 7H32"/>
    </g>)}
    {checked ? <>
      <circle cx="88" cy="71" r="19" fill={pine}/>
      <path d="M79 71L85 77L97 64" stroke="white" strokeWidth="3.5"/>
    </> : <g transform="rotate(36 87 54)">
      <path d="M82 28H92V72L87 82L82 72Z" fill={gold}/>
      <path d="M82 35H92 M82 72H92"/>
    </g>}
  </>
}

function Diagram({step}) {
  return <svg className="knowledge-picture" viewBox="0 0 120 100" fill="none" stroke={pine}
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {step === 0 && <>
      <Documents/>
      <path d="M26 66Q26 78 60 78Q94 78 94 66 M60 55V78"/>
    </>}
    {step === 1 && <>
      {[blue,gold,sage].map((color,i) => <g key={color} transform={'translate(15 '+(17+23*i)+')'}>
        <rect width="69" height="17" rx="4" fill="white"/>
        <circle cx="10" cy="8.5" r="4" fill={color}/>
        <path d="M20 8.5H57"/>
      </g>)}
      <path d="M87 62L105 82" strokeWidth="8"/>
      <circle cx="73" cy="46" r="22" fill="#fff9ea" strokeWidth="3"/>
      <path d="M73 35V48 M73 55V56" strokeWidth="4"/>
    </>}
    {(step === 2 || step === 3) && <Page checked={step===3}/>}
    {step === 4 && <>
      <rect x="10" y="13" width="100" height="74" rx="7" fill="white"/>
      <path d="M10 28H110 M18 20H21 M26 20H29 M34 20H37"/>
      <rect x="19" y="38" width="33" height="39" rx="4" fill={blue}/>
      <path d="M19 68L32 53L41 61L52 48V73Q52 77 48 77H23Q19 77 19 73Z" fill={sage}/>
      <circle cx="28" cy="47" r="4" fill={gold}/>
      <path d="M61 41H95 M61 49H101 M61 55H86"/>
      <rect x="61" y="64" width="40" height="13" rx="4" fill={pine}/>
      <path d="M74 70H88 M84 67L88 70L84 73" stroke="white"/>
    </>}
  </svg>
}

export function KnowledgeFlow({source}) {
  const steps = source.trim().split('\n')
  return <ol className="knowledge-flow" role="list">
    {steps.map((line, i) => {
      const [label, text] = line.split(' | ')
      return <li key={i}>
        <Diagram step={i}/>
        <div><strong>{label}</strong>{text}</div>
      </li>
    })}
  </ol>
}
