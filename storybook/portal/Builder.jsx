import { ArrowRight, FilePenLine, MessagesSquare, Keyboard } from 'lucide-react'
import './builder.css'

function Gap({ size }) {
  return <g transform={`translate(${size === 16 ? 15 : 135},14)`}>
    <rect width="90" height="21" rx="4" />
    <rect y={21 + size} width="90" height="21" rx="4" />
    <path d={`M14 21v${size}m-3 -${size}h6m-6 ${size}h6`} stroke="#944918" strokeWidth="2" />
    <text x="45" y="80" fill="#733b19" stroke="none" textAnchor="middle" fontSize="14">{size} px</text>
  </g>
}

const examples = [
  {
    skill: 'Typografie',
    finding: 'Alle drei Quellen nennen Inter.',
    sample: <div className="builder-type"><b>Aa</b><span>Aa Bb Cc<br/>0123456789</span></div>,
    action: 'Entwurf erstellen',
    Icon: FilePenLine,
    instruction: 'Der Skill zeigt eine Schriftprobe. Vergleicht die Schnitte mit den geladenen Schriften im Produkt.',
  },
  {
    skill: 'Abstände',
    finding: 'Figma zeigt 16 px, der Code 12 px.',
    sample: <svg viewBox="0 0 240 108" fill="white" stroke="currentColor"><Gap size={16}/><Gap size={12}/></svg>,
    action: 'Team fragen',
    Icon: MessagesSquare,
    instruction: 'Welcher Abstand gilt zwischen den Feldern? Bis zur Entscheidung bleibt dieser Wert offen.',
  },
  {
    skill: 'Interaktion',
    finding: 'Confluence fordert sichtbaren Fokus.',
    sample: <svg viewBox="0 0 240 108" fill="white" stroke="currentColor">
      <rect x="16" y="35" width="57" height="38" rx="7"/>
      <path d="M30 54h27m-7-7 7 7-7 7m10-15v16" fill="none" strokeWidth="2"/>
      <path d="M80 54h30m-6-6 6 6-6 6" fill="none" strokeDasharray="3 2"/>
      <rect x="122" y="30" width="103" height="48" rx="10" strokeWidth="2.5"/>
      <rect x="127" y="35" width="93" height="38" rx="6" fill="currentColor"/>
      <text x="174" y="59" fill="white" stroke="none" textAnchor="middle" fontSize="15">Weiter</text>
    </svg>,
    action: 'Story prüfen',
    Icon: Keyboard,
    instruction: 'Springt mit der Tabulatortaste durch die Story. Ist der Fokus bei jedem Schritt sichtbar?',
  },
]

export function Builder() {
  return <section className="builder-guide" aria-label="Beispiel für einen Seitenplan">
    <h2>Beispiel für einen Seitenplan</h2>
    <div className="builder-examples">
      {examples.map(({ skill, finding, sample, action, Icon, instruction }) =>
        <figure key={skill}>
          <figcaption>{skill}</figcaption>
          <div>{finding}</div>
          <div aria-hidden="true" className="builder-sample">{sample}</div>
          <strong><Icon size={20} aria-hidden="true"/>{action}</strong>
          <div>{instruction}</div>
        </figure>)}
    </div>
    <div className="builder-path">
      <span>Quellenmatrix</span><ArrowRight aria-hidden="true"/><span>Seitenentwürfe</span>
      <ArrowRight aria-hidden="true"/><span>Vergleich in Studio</span>
    </div>
  </section>
}
