import { useState } from 'react'
import { Bookmark, Check, CircleCheck, CircleX, FileText, Info, Trash2, TriangleAlert } from 'lucide-react'
import { evaluateContrast, contrastNumber } from '@arve/docs/contrast'
import { ColorValue } from '@arve/docs/color-value'
import { themeRoles } from '../scripts/theme-comparison.mjs'
import './theme-comparison.css'

const messages = { info: Info, success: CircleCheck, warning: TriangleAlert, error: CircleX }
const variables = theme => Object.fromEntries(Object.keys(themeRoles)
  .filter(key => theme[key]).map(key => ['--tc-' + key, theme[key]]))

function Ratio({ fg, bg, target }) {
  if (!fg || !bg) return null
  const { ratio, meetsTarget } = evaluateContrast(fg, bg, target)
  return <small className="tc-ratio">{contrastNumber(ratio)}:1{!meetsTarget && <strong> zu gering</strong>}</small>
}

function Compare({ themes, rows, label }) {
  return <div className="tc-table" role="table" aria-label={label} style={{ '--count': themes.length }}>
    <div className="tc-row tc-head" role="row">
      <span role="columnheader">Merkmal</span>
      {themes.map(t => <strong role="columnheader" key={t.name}>{t.name}</strong>)}
    </div>
    {rows.map(([label, render, visible]) => (!visible || themes.some(visible)) && (
      <div className="tc-row" role="row" key={label}>
        <span role="rowheader">{label}</span>
        {themes.map(t => <div role="cell" key={t.name} style={variables(t)}>
          {visible && !visible(t) ? 'Keine Angabe' : render(t)}
        </div>)}
      </div>
    ))}
  </div>
}

function Choice({ text, selected }) {
  const Icon = selected ? Check : Bookmark
  return <><Icon size={16} aria-hidden="true" />{text}</>
}

function ThemePair({ data, themes, gray, setGray }) {
  const [selected, setSelected] = useState(false)
  const { item, detail, toggle, action, field, value, invalid, hint, remove } = data
  const states = [
    ['Normal', 'normal'], ['Hover', 'hover'], ['Gedrückt', 'pressed'],
    ['Tastaturfokus', 'focus'], ['Ausgewählt', 'selected'], ['Ausgewählt mit Hover', 'selectedHover'],
    ['Deaktiviert', 'disabled'],
  ]
  const roles = ['surface', 'text', 'muted', 'primary', 'onPrimary', 'selected', 'focus']
  const feedback = Object.entries(messages).filter(([key]) => data.messages?.[key] && themes.some(t => t[key]))
  return <>
    {item && <div className="tc-live">
      {themes.map(t => <div key={t.name} style={variables(t)}>
        <strong>{t.name}</strong>
        <div className="tc-document">
          <FileText size={23} aria-hidden="true"/>
          <div><b>{item}</b>{detail && <small>{detail}</small>}</div>
          {toggle && <button type="button" aria-pressed={selected} onClick={() => setSelected(!selected)}>
            <Choice text={toggle} selected={selected}/>
          </button>}
        </div>
      </div>)}
    </div>}
    <h2>{data.title ?? 'Farbrollen'}</h2>
    <p>Normaler Text braucht mindestens 4,5:1 Kontrast zur jeweiligen Fläche.</p>
    <Compare label="Farbrollen" themes={themes} rows={[...roles.map(role => [
      themeRoles[role], t => <div className="tc-color"><ColorValue value={t[role]}/>
        {['text','muted','onPrimary','focus'].includes(role) &&
          <Ratio fg={t[role]} bg={role === 'onPrimary' ? t.primary : t.surface} target={role === 'focus' ? 3 : 4.5}/>}
      </div>, t => t[role],
    ]),
    ...(action ? [
      ['Hauptaktion', t => <span className="tc-action">{action}</span>, t => t.primary && t.onPrimary],
    ] : []),
    ...(remove ? [['Destruktiv', t => <span className="tc-action tc-remove"><Trash2 size={15} aria-hidden="true"/>{remove}</span>, t => t.danger && t.onDanger]] : []),
    ]}/>
    {toggle && <><h2>Hover und Auswahl</h2>
      <p>Hover endet, wenn der Zeiger das Ziel verlässt. Das Häkchen bleibt bis zur Abwahl.</p>
      <Compare label="Zustandsbeispiele" themes={themes} rows={states.map(([label, state]) => [
        label, () => <span className="tc-choice" data-state={state}><Choice text={toggle} selected={state.startsWith('selected')}/></span>,
        t => ['normal','disabled'].includes(state) || t[state],
      ])}/>
      <p>Tippe oben auf «{toggle}» oder nutze Tab und Leertaste.</p>
    </>}
    {field && <><h2>Feldgrenze, Fokus und Fehler</h2>
      <p>Eine notwendige Kontur braucht mindestens 3:1 Kontrast zur angrenzenden Fläche.</p>
      <Compare label="Feldzustände" themes={themes} rows={['border','focus','error'].map(key => [
        themeRoles[key], t => <div className="tc-field" data-kind={key}>
          <span>{field}</span><div>{key === 'error' ? invalid : value}</div>
          {key === 'error' && <small>{hint}</small>}
          <Ratio fg={t[key]} bg={t.surface} target={3}/>
        </div>, t => t[key],
      ])}/>
    </>}
    {feedback.length > 0 && <>
      <div className="tc-heading"><h2>Rückmeldungen</h2>
        <label><input type="checkbox" checked={gray} onChange={e => setGray(e.target.checked)}/>Graustufen</label>
      </div>
      <div className="tc-feedback" data-gray={gray}>
        <Compare label="Rückmeldungen" themes={themes} rows={feedback.map(([key, Icon]) => [
          themeRoles[key], t => <div className="tc-message" style={{'--signal': t[key]}}>
            <Icon size={19} aria-hidden="true"/>{data.messages[key]}
          </div>, t => t[key],
        ])}/>
      </div>
    </>}
  </>
}

export function ThemeComparison(data) {
  const [gray, setGray] = useState(false)
  return <div className="theme-comparison">
    {Array.from({length:Math.ceil(data.themes.length/2)}, (_, i) =>
      <ThemePair key={i} themes={data.themes.slice(i*2,i*2+2)} data={data} gray={gray} setGray={setGray}/>)}
  </div>
}
