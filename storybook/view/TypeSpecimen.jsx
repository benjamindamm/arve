import { useEffect, useId, useState } from 'react'
import { useHandbook } from './Context'
import './type-specimen.css'

const controls = [
  ['line', 'Zeilenhöhe', 1, 2.2, .025, ''],
  ['tracking', 'Buchstabenabstand', -.03, .15, .005, 'em'],
  ['words', 'Wortabstand', 0, .25, .01, 'em'],
  ['measure', 'Textbreite', 50, 100, 1, '%'],
]
const defaults = {line: 1.625, tracking: 0, words: 0, measure: 100}
const decimal = n => String(n).replace('.', ',')

function Reading({ reading, font }) {
  const [settings, set] = useState(defaults)
  return <>
    <h2>Abstände im Lesetext</h2>
    <div className="ts-editor">
      <div className="ts-controls">
        {controls.map(([key, label, min, max, step, unit]) =>
          <label key={key}>{label}<span>{decimal(settings[key])} {unit}</span>
            <input type="range" aria-label={label} min={min} max={max} step={step} value={settings[key]}
              onChange={e => set({...settings, [key]: Number(e.target.value)})} />
          </label>)}
      </div>
      <div className="ts-measure"><div className="ts-reading" style={{...font, lineHeight: settings.line, letterSpacing: settings.tracking+'em',
        wordSpacing: settings.words+'em', width: settings.measure+'%'}} lang={reading.lang} dir={reading.dir}>
        {reading.title && <strong>{reading.title}</strong>}
        {reading.paragraphs.map((p,i) => <div key={i}>{p}</div>)}
      </div>
      </div>
      <button type="button" onClick={() => set(defaults)}>Abstände zurücksetzen</button>
    </div>
  </>
}

export function TypeSpecimen({title, fontRoot, families, contrast, scale, scaleTitle, scaleNote, reading, numbers}) {
  const {url, exampleUrl} = useHandbook()
  const base = exampleUrl || url || '.'
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g,'')
  const [failed, setFailed] = useState(false)
  const alias = index => 'Specimen' + uid + '-' + index
  useEffect(() => {
    const registered = []
    let active = true
    setFailed(false)
    families.forEach((family,i) => family.faces.forEach(face => {
      if (!face.file) return
      const path = new URL(base + '/' + fontRoot + '/' + face.file, location.href)
      const font = new FontFace(alias(i), 'url(' + JSON.stringify(path.href) + ')',
        {weight:String(face.weight), style:face.style ?? 'normal'})
      document.fonts.add(font)
      registered.push(font)
      font.load().catch(() => { if (active) setFailed(true) })
    }))
    return () => {
      active = false
      registered.forEach(font => document.fonts.delete(font))
    }
  }, [base, fontRoot, families, uid])
  const font = (name, face) => {
    const i = name ? families.findIndex(f => f.name === name) : 0
    const family = families[i]
    const variant = face ?? family.faces[0]
    return {fontFamily: family.faces[0].file ? alias(i) + ', sans-serif' : family.name,
      fontWeight:variant.weight, fontStyle:variant.style ?? 'normal'}
  }
  return <div className="type-specimen">
    <h2>{title}</h2>
    {failed && <p role="alert">Eine Schrift fehlt. Die Probe zeigt dafür eine Ersatzschrift.</p>}
    <div className="ts-grid">
      {families.map(f => <div className="ts-card" key={f.name}>
        <strong>{f.name}</strong><small>{f.usage}</small>
        <div lang={f.lang} dir={f.dir} style={font(f.name)}>{f.sample}</div>
      </div>)}
    </div>
    {families.filter(f => f.faces.length > 1).map(f => <section key={f.name}>
      <h2>Schriftschnitte in {f.name}</h2>
      {f.faces.map(face => <div className="ts-row" key={face.weight + (face.style ?? '')}>
        <small>{face.label} {face.weight}</small>
        <span lang={f.lang} dir={f.dir} style={font(f.name,face)}>{f.specimen ?? f.sample}</span>
      </div>)}
    </section>)}
    {contrast && <>
      <h2>{contrast.title}</h2>
      <div className="ts-grid">
        {['Aufrecht', 'Kursiv'].map((label,i) => <div className="ts-style" key={label}>
          <small>{label}</small>
          <div style={{fontFamily:contrast.alternative,fontStyle:i ? 'italic' : 'normal'}}>{contrast.sample}</div>
          <div style={font(contrast.family)}>{contrast.body}</div>
        </div>)}
      </div>
      <small>{contrast.note}</small>
    </>}
    {!!scale?.length && <section id="schriftprobe-skala">
      <h2>{scaleTitle ?? 'Grössen und Textrollen'}</h2>
      <small>{scaleNote}</small>
      <small>Grösse / Zeilenhöhe in px bei 16 px Grundschrift</small>
      {scale.map((row,i) => <div className="ts-row" key={i}>
        <small>{row.role}<b>{decimal(row.size)} / {decimal(row.height)}</b></small>
        <span style={{...font(row.family,row),fontSize:row.size/16+'rem',lineHeight:row.height/row.size}}>{row.sample}</span>
      </div>)}
    </section>}
    {reading && <Reading reading={reading} font={font(reading.family)} />}
    {numbers && <section id="schriftprobe-zahlen">
      <h2>{numbers.title}</h2>
      <div className="ts-grid">
        {['proportional-nums','tabular-nums'].map((variant,i) => <div className="ts-numbers" key={variant}>
          <strong>{i ? 'Gleich breite Ziffern' : 'Proportionale Ziffern'}</strong>
          <dl style={{...font(numbers.family),fontVariantNumeric:variant}}>
            {numbers.rows.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>)}
      </div>
    </section>}
  </div>
}
