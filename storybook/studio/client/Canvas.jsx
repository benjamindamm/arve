import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ImageOff } from 'lucide-react'
import { picture } from './shared'

const previewFailure = 'Vorschau unvollständig. Bitte Verbindung und Beispiel prüfen.'

export function Canvas({
  view,
  side,
  compare,
  choice,
  section,
  jump,
  highlight,
  bridge,
  onNavigate,
  onRender,
  onPosition,
  onFind,
  sync,
  live,
}) {
  const version = view.versions[side]
  const frame = useRef()
  const [nonce] = useState(() => crypto.randomUUID())
  const [loaded, setLoaded] = useState(false)
  const [failure, setFailure] = useState(null)
  const name = {
    target: view.targetPublished ? 'Veröffentlicht' : 'Original',
    incoming: 'Entwurf',
    result: 'Ergebnis',
    base: 'Basis',
  }[side]
  const args = {
    nonce,
    stamp: version?.stamp,
    section,
    example: highlight?.kind === 'example',
    kind: highlight ? (side === 'target' ? 'before' : 'after') : null,
  }
  const post = (message) =>
    frame.current?.contentWindow?.postMessage({ ...args, ...message }, location.origin)
  const current = useRef()
  current.current = ({ origin, source, data }) => {
    if (
      !version ||
      origin !== location.origin ||
      source !== frame.current?.contentWindow ||
      data?.nonce !== nonce
    )
      return
    if (data.type === 'arve/ready') {
      const images = Object.fromEntries(
        (version.images ?? []).map((image) => [image.path, picture(view, side, image.path)]),
      )
      post({
        type: 'show',
        verify: side === 'result',
        data: version.page,
        nav: version.model,
        images,
        url: view.library?.url,
        jump: Boolean(section),
      })
    } else if (data.type === 'arve/find') onFind()
    else if (data.stamp === version.stamp) {
      if (data.type === 'arve/position') onPosition(data.section)
      if (data.type === 'arve/position' && sync) {
        for (const [key, target] of Object.entries(bridge.current))
          if (key !== side)
            target({ type: 'scroll', section: data.section, ratio: data.ratio, offset: data.offset })
      }
      if (data.type === 'arve/rendered') {
        setLoaded(true)
        const title = version.page.chapterRole === 'foundation' ? 'Grundlagenübersicht' : 'Übersicht'
        const message = data.issue ? title + ' unvollständig. ' + data.issue : previewFailure
        setFailure(data.missing ? message : null)
        onRender(side, !data.missing && !data.pending)
      }
      if (data.type === 'arve/navigate') {
        const { id, mode, fragment } = data.target
        if (mode === 'story') {
          if (view.library?.stories.some((s) => s.id === id))
            window.open(view.library.url + '/?path=/story/' + encodeURIComponent(id), '_blank', 'noopener')
        } else {
          const row = version.model.nav.find((p) => p.docsId === id)
          if (row) onNavigate(row.id, fragment)
        }
      }
    }
  }
  useEffect(() => {
    if (!version) {
      onRender(side, true)
      return
    }
    onRender(side, false)
    const receive = (e) => current.current(e)
    window.addEventListener('message', receive)
    return () => {
      window.removeEventListener('message', receive)
      delete bridge.current[side]
    }
  }, [])
  useEffect(() => {
    bridge.current[side] = post
  })
  useEffect(() => {
    if (side !== 'incoming' || !loaded || !version) return
    const timer = setTimeout(() => post({ type: 'edit', live }), 90)
    return () => clearTimeout(timer)
  }, [live, loaded])
  useEffect(() => {
    if (loaded) post({ type: 'highlight', jump: Boolean(jump) })
  }, [section, jump, highlight])
  useEffect(() => {
    if (loaded || !version) return
    const timer = setTimeout(() => {
      setFailure(previewFailure)
      onRender(side, false)
    }, 9000)
    return () => clearTimeout(timer)
  }, [loaded])
  const img = version?.images?.find((i) => i.path === highlight?.field)
  const original = side === 'target'
  const chosen = original ? choice?.decision === 'keep' : ['auto', 'take'].includes(choice?.decision)
  return (
    <section className="canvas" aria-label={name} data-side={side}>
      {(compare || (side === 'target' && view.library && version?.page.docsId)) && (
        <header className={choice ? 'with-choice' : undefined}>
          {choice ? (
            <label className="pick-version">
              <input
                type="radio"
                name="version"
                value={original ? 'keep' : 'take'}
                aria-label={original ? 'Original behalten' : 'Entwurf wählen'}
                checked={chosen}
                disabled={choice.disabled}
                aria-disabled={choice.busy}
                onChange={(event) => {
                  if (!choice.busy) choice.choose(event.target.value)
                }}
              />
              <span>
                {original ? 'Original' : 'Entwurf'}
                <span className="choice-verb">{original ? ' behalten' : ' wählen'}</span>
              </span>
            </label>
          ) : (
            <span className="pane-name">{name}</span>
          )}
          {side === 'target' && view.library && version?.page.docsId && (
            <a
              className="external"
              href={view.library.url + '/?path=/docs/' + version.page.docsId}
              title="In Storybook öffnen"
              aria-label="In Storybook öffnen"
              target="_blank"
              rel="noopener"
            >
              <ArrowUpRight />
            </a>
          )}
        </header>
      )}
      {failure && (
        <p className="failure" role="alert">
          {failure}
        </p>
      )}
      {version ? (
        <>
          {highlight?.kind === 'image' && (
            <div className="image-stage">
              {img ? (
                <>
                  <img src={picture(view, side, img.path)} alt={img.alt} />
                  <p>
                    {img.alt || 'Dekorativ'} · {img.path}
                  </p>
                </>
              ) : (
                <p>Dieses Bild ist hier nicht zugeordnet.</p>
              )}
            </div>
          )}
          <iframe
            ref={frame}
            hidden={highlight?.kind === 'image'}
            title={name + ' · ' + view.selected.title}
            src={'./preview.html#' + nonce}
          />
        </>
      ) : (
        <div className="absent">
          <ImageOff />
          <p>Diese Seite ist in der Fassung nicht enthalten.</p>
        </div>
      )}
    </section>
  )
}
