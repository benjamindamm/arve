import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { isOpaqueColor } from '@arve/docs/color-block-data'
import { evaluateContrast, contrastNumber, foundationContrastTargets } from '@arve/docs/contrast'
import './palette-contrast.css'

export function PaletteContrast({ sections, slot }) {
  // Prefer the next scale in reading order. Other systems can start with any family.
  const palettes = [...sections.slice(slot + 1), ...sections.slice(0, slot)]
    .filter(s => s.data?.type === 'colorPalette' && s.data.colors.length)
  const [paper, setPaper] = useState('')
  const [tone, setTone] = useState('')
  const [ink, setInk] = useState('')
  if (!palettes.length) return null
  const base = palettes.find(p => p.name === paper) ?? palettes[0]
  const background = base.data.colors.find(c => c.name === tone) ?? base.data.colors[0]
  const families = palettes.map(p => <option key={p.name} value={p.name}>{p.data.title}</option>)
  const palette = palettes.find(p => p.name === ink) ?? palettes[0]
  const rows = palette.data.colors.map(color => ({
    ...color,
    result: isOpaqueColor(color.value) && isOpaqueColor(background.value)
      ? evaluateContrast(color.value, background.value, foundationContrastTargets.text)
      : null,
  }))
  const passing = rows.filter(r => r.result?.meetsTarget).map(r => r.name)
  return (
    <div className="palette-contrast">
      <div className="pc-controls">
        <label>Hintergrund
          <select value={base.name} onChange={e => setPaper(e.target.value)}>{families}</select>
        </label>
        <label>Stufe
          <select value={background.name} onChange={e => setTone(e.target.value)}>
            {base.data.colors.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
          </select>
        </label>
        <label>Textfarbe
          <select value={palette.name} onChange={e => setInk(e.target.value)}>{families}</select>
        </label>
      </div>
      <p role="status">{passing.length ? 'Für normalen Text geeignet: ' + passing.join(', ') + '.' :
        rows.every(r => r.result) ? 'Keine Stufe erreicht den Mindestkontrast.' : 'Keine passende Stufe ermittelt.'}</p>
      <ul aria-label="Textproben" className="pc-samples">
        {rows.map(({ name, value, result }, i) => (
          <li key={i}>
            {result && <span className="pc-sample" aria-hidden="true" style={{ backgroundColor: background.value, color: value }}>Aa</span>}
            <div className="pc-info">
              <strong>{name}</strong>
              {result ? <span>{contrastNumber(result.ratio)}:1</span> : 'Hexwert prüfen'}
              {result && (result.meetsTarget
                ? <Check role="img" aria-label="Erreicht" size={17} />
                : <X role="img" aria-label="Zu wenig Kontrast" size={16} />)}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
