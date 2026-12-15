import React, { useEffect, useState, useRef } from 'react'
import { fromMarkdown } from 'mdast-util-from-markdown'
import { X, Plus, PenLine, Check, Undo2 } from 'lucide-react'
import { RichText } from '../editor/RichText'
import { IconButton, Notice, picture, api } from './shared'

const supported = (node) =>
  ['heading', 'paragraph', 'list', 'listItem', 'strong', 'emphasis', 'link', 'text'].includes(node.type) &&
  (!node.children || node.children.every(supported))
const key = (s) => s.name ?? 'intro'
function MediaForm({ view, section, act, busy, setDirty, reset, initial }) {
  const all = view.versions.incoming.images
  const image = all[initial]
  const [upload, setUpload] = useState(null)
  const [path, pick] = useState(image?.path ?? '')
  const [decorative, mark] = useState(image?.alt === '')
  const [issue, setError] = useState('')
  const load = (event) => {
    const file = event.target.files[0]
    if (!file) return
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      setError('Bitte ein PNG-, JPEG- oder WebP-Bild bis 5 MB auswählen.')
      return
    }
    const reader = new FileReader()
    reader.onerror = () => setError('Bild konnte nicht gelesen werden.')
    reader.onload = () => {
      setUpload({ url: reader.result, name: file.name })
      pick('')
      setError('')
      setDirty(true)
    }
    reader.readAsDataURL(file)
  }
  async function save(e) {
    e.preventDefault()
    const form = e.target.elements
    const success = await act(
      'image',
      {
        section,
        index: initial,
        path,
        upload: upload?.url.split(',')[1],
        name: upload?.name,
        decorative,
        alt: form.alt?.value,
        credit: form.credit.value,
        rights: form.rights.checked,
      },
      'Bild im Entwurf gespeichert',
    )
    if (success) reset()
  }
  return (
    <form onSubmit={save} onChange={() => setDirty(true)}>
      <h3>{image ? 'Bild ersetzen oder beschreiben' : 'Bild zuordnen'}</h3>
      <label>
        Datei hochladen
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={load} />
      </label>
      <small>PNG, JPEG oder WebP · maximal 5 MB</small>
      {view.assets.length > 0 && (
        <label>
          Oder aus dem Handbuch auswählen
          <select
            value={path}
            onChange={(e) => {
              pick(e.target.value)
              setUpload(null)
            }}
          >
            <option value="">Bild wählen…</option>
            {view.assets.map((name) => (
              <option value={name} key={name}>
                {name.slice(7)}
              </option>
            ))}
          </select>
        </label>
      )}
      {(upload || path) && <img alt="Vorschau" src={upload?.url ?? picture(view, 'incoming', path)} />}
      {issue && <Notice bad>{issue}</Notice>}
      <label className="inline">
        <input type="checkbox" checked={decorative} onChange={(e) => mark(e.target.checked)} />
        Rein dekorativ
      </label>
      {!decorative && (
        <label>
          Alternativtext
          <input name="alt" defaultValue={image?.alt} maxLength={300} required />
        </label>
      )}
      <label>
        Bildquelle und Urheber
        <input name="credit" defaultValue={image?.credit} maxLength={250} required />
      </label>
      <label className="inline">
        <input type="checkbox" name="rights" required />
        Die Nutzungsrechte sind geklärt
      </label>
      <button className="primary" disabled={busy || (!path && !upload)}>
        <Check />
        Im Entwurf speichern
      </button>
      {image && (
        <button
          type="button"
          className="outline"
          disabled={busy}
          onClick={async () => {
            if (await act('image', { section, index: initial, detach: true }, 'Zuordnung gelöst')) reset()
          }}
        >
          Zuordnung lösen
        </button>
      )}
      <button type="button" onClick={reset}>
        Abbrechen
      </button>
    </form>
  )
}
export default function Editor({
  view,
  openPanel,
  focus,
  setDirty,
  dirty,
  act,
  busy,
  guard,
  preview,
  changed,
}) {
  const current = view.versions.incoming
  const sections = current.page.sections.filter((s) => s.text && s.name !== 'block')
  const [section, select] = useState(
    sections.find((s) => s.name === focus?.section)?.name ?? key(sections[0] ?? {}),
  )
  const item = sections.find((s) => key(s) === section)
  const original = item?.text ?? ''
  const blocks = fromMarkdown(original)
    .children.filter(supported)
    .map((block) => {
      const start = block.position.start.offset,
        end = block.position.end.offset
      return { start, end, raw: original.slice(start, end), type: block.type }
    })
  const [cursor, choose] = useState(null)
  const [revision, refresh] = useState(0)
  const [pictureForm, show] = useState(null)
  const [text, set] = useState(null)
  const [backup, remember] = useState(view.mine[view.selected.id]?.scratch)
  const [personal, store] = useState(null)
  const [resumed, resume] = useState(null)
  const [message, notice] = useState('')
  const block =
    blocks[
      cursor ??
        Math.max(
          0,
          blocks.findIndex((b) => b.type === 'paragraph'),
        )
    ]
  const scope = { draft: view.draft.id, page: view.selected.id }
  const clear = async () => {
    try {
      await api('scratch', { ...scope, clear: true })
      remember(null)
    } catch {
      notice('Die persönliche Kopie konnte nicht entfernt werden.')
    }
  }
  const reset = () => {
    show(null)
    set(null)
    setDirty(false)
    preview(null)
    store(null)
    resume(null)
    notice('')
    refresh((n) => n + 1)
  }
  useEffect(() => {
    if (!personal || busy) return
    let ended = false
    const timer = setTimeout(async () => {
      try {
        await api('scratch', { ...scope, ...personal })
        if (!ended) {
          remember(personal)
          notice('Persönlich zwischengesichert')
        }
      } catch {
        if (!ended) notice('Nicht gesichert. Bitte die Verbindung prüfen und den Tab offen lassen.')
      }
    }, 800)
    return () => {
      clearTimeout(timer)
      ended = true
    }
  }, [personal, busy])
  useEffect(() => () => preview(null), [])
  const update = (value) => {
    const next = original.slice(0, block.start) + value + original.slice(block.end)
    set(value.trim() ? next : '')
    setDirty(next !== original)
    store(next === original ? null : { section, value, stamp: current.stamp, block: blocks.indexOf(block) })
    notice(next === original ? '' : 'Noch nicht gesichert')
    if (next === original && backup?.section === section) clear()
    preview(next === original ? null : { section, text: next })
  }
  useEffect(() => {
    if (resumed && block) update(resumed.value)
  }, [resumed])
  return (
    <aside className="details editor" aria-label="Korrigieren" inert={busy}>
      <header>
        <h2>Korrigieren</h2>
        <IconButton title="Editor schliessen" onClick={() => openPanel('')}>
          <X />
        </IconButton>
      </header>
      <div className="stack">
        {backup && !dirty && !pictureForm && (
          <div className="resume">
            <strong>Persönliche Zwischensicherung</strong>
            {backup.stamp === current.stamp ? (
              <button
                className="outline"
                onClick={() => {
                  select(backup.section)
                  choose(backup.block)
                  resume(backup)
                  refresh((n) => n + 1)
                }}
              >
                Text weiterbearbeiten
              </button>
            ) : (
              <>
                <p>Die Seite hat sich inzwischen geändert. Bitte beide Texte prüfen.</p>
                <blockquote>{backup.value}</blockquote>
              </>
            )}
            <button onClick={clear}>Kopie löschen</button>
          </div>
        )}
        <label>
          Abschnitt
          <select
            value={section}
            onChange={(e) => {
              if (guard()) {
                reset()
                select(e.target.value)
                choose(null)
              }
            }}
          >
            {sections.map((s) => (
              <option key={key(s)} value={key(s)}>
                {s.text.match(/^## (.+)/m)?.[1] ?? s.name ?? 'Einleitung'}
              </option>
            ))}
          </select>
        </label>
        {pictureForm ? (
          <MediaForm {...{ act, view, busy, section, setDirty, reset }} initial={pictureForm.index} />
        ) : (
          <>
            {block ? (
              <div className="stack">
                <label>
                  Textstelle
                  <select
                    value={blocks.indexOf(block)}
                    onChange={(e) => {
                      if (guard()) {
                        reset()
                        choose(Number(e.target.value))
                      }
                    }}
                  >
                    {blocks.map((b, i) => (
                      <option key={i} value={i}>
                        {i + 1} · {b.raw.replace(/^#+\s*/, '').slice(0, 70)}
                      </option>
                    ))}
                  </select>
                </label>
                <RichText
                  key={revision + '/' + section + '/' + block.start}
                  source={resumed?.value ?? block.raw}
                  onChange={update}
                />
                {message && <small role="status">{message}</small>}
                <div className="bulk">
                  {view.edits.includes(section) && !dirty && (
                    <button
                      disabled={busy}
                      onClick={async () => {
                        if (await act('removeEdit', { section }, 'Korrektur entfernt')) reset()
                      }}
                    >
                      Korrektur entfernen
                    </button>
                  )}
                  {dirty && (
                    <button
                      onClick={() => {
                        clear()
                        reset()
                      }}
                    >
                      <Undo2 />
                      Verwerfen
                    </button>
                  )}
                </div>
                <button
                  className="primary"
                  disabled={!text || !dirty || busy || changed}
                  onClick={async () => {
                    if (await act('edit', { text, section }, 'Entwurf gespeichert')) {
                      remember(null)
                      reset()
                    }
                  }}
                >
                  <Check />
                  Im Entwurf speichern
                </button>
              </div>
            ) : (
              <Notice>Für diese Struktur bitte das externe Werkzeug verwenden.</Notice>
            )}
            <h3>Bilder in diesem Abschnitt</h3>
            {current.images.map(
              (img, i) =>
                img.section === section && (
                  <button
                    key={i}
                    disabled={dirty}
                    className="image-select"
                    onClick={() => show({ index: i })}
                  >
                    <img src={picture(view, 'incoming', img.path)} alt={img.alt} />
                    {img.path.split('/').at(-1)}
                    <PenLine />
                  </button>
                ),
            )}
            {item && (
              <button className="outline" disabled={dirty} onClick={() => show({})}>
                <Plus />
                Bild hinzufügen
              </button>
            )}
            <p className="muted">
              Korrekturen bleiben bis zur Übernahme im Entwurf. Die externe Arbeitskopie bleibt erhalten.
            </p>
          </>
        )}
      </div>
    </aside>
  )
}
