import { useEffect, useRef, useState } from 'react'
import { frameMessage, initMessage } from '@arve/modules/extension-protocol'
import { revealExampleFocus } from '@arve/docs/example-focus'
import { useHandbook } from './Context'
import { StoryLink } from './Links'

// Third-party Storybooks do not need an Arve addon. Their index verifies the
// selected reference. Individual fields remain a manual visual check.
export function BoundStory({ data }) {
  const { verify } = useHandbook()
  const [state, setState] = useState('loading')
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    if (!verify || !loaded || !data.url) return
    const controller = new AbortController()
    fetch(new URL('index.json', data.url), {
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      redirect: 'error',
    })
      .then(async (r) => {
        if (!r.ok) throw Error()
        const entry = (await r.json()).entries[data.storyId]
        if (!controller.signal.aborted)
          setState(entry?.id === data.storyId && entry.type === 'story' ? 'ready' : 'failed')
      })
      .catch(() => {
        if (!controller.signal.aborted) setState('failed')
      })
    return () => controller.abort()
  }, [data.url, data.storyId, loaded, verify])
  useEffect(() => {
    if (!verify || loaded) return
    const timer = setTimeout(() => setState('failed'), 10000)
    return () => clearTimeout(timer)
  }, [verify, loaded])
  if (!data.url) return <p role="alert">Story nicht verfügbar · {data.storyId}</p>
  const title = data.title || data.storyId
  return (
    <figure className="sample-frame" data-state={state}>
      <figcaption>{title}</figcaption>
      <iframe
        title={title}
        loading={verify ? 'eager' : 'lazy'}
        src={data.url}
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-forms"
        onLoad={() => {
          setLoaded(true)
          if (!verify) setState('ready')
        }}
        onError={() => setState('failed')}
        style={{ height: data.height ?? 280 }}
      />
      {verify && (
        <small>
          {state === 'failed'
            ? 'Diese Story konnte nicht bestätigt werden.'
            : 'Externe Story ohne Feldmarkierungen. Bitte die sichtbare Variante prüfen.'}
        </small>
      )}
    </figure>
  )
}

export function Example({ data }) {
  const ref = useRef(null)
  const [height, setHeight] = useState(data.height ?? 200)
  const [state, setState] = useState('loading')
  const [attempt, retry] = useState(0)
  const title = data.alternativeTitle || data.title
  const { url, verify, renderExampleTools } = useHandbook()
  const host = (url || '.') + '/'
  const origin = new URL(host, location.href).origin
  const src = data.story
    ? host + 'iframe.html?viewMode=story&id=' + encodeURIComponent(data.story) + '&handbook=1'
    : host + data.asset
  useEffect(() => {
    const iframe = ref.current
    const id = crypto.randomUUID?.() ?? String(Math.random())
    let timeout
    let measured = false
    setState('loading')
    function onMessage(event) {
      if (event.source !== iframe.contentWindow || event.origin !== origin) return
      const msg = frameMessage(event.data, id)
      if (msg?.type === 'ready') {
        event.source.postMessage(initMessage(id, data.props ?? {}), event.origin)
        // Chromium suspends animation frames in offscreen cross-origin iframes.
        // The example has mounted. Its measured height can arrive after scrolling.
        if (verify && !measured) {
          clearTimeout(timeout)
          setState('connected')
        }
      } else if (msg?.type === 'height') {
        measured = true
        clearTimeout(timeout)
        setHeight(msg.height)
        setState('ready')
      } else if (msg?.type === 'focus') revealExampleFocus(iframe, msg)
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect()
        if (!measured) timeout = setTimeout(() => setState('failed'), 12000)
      }
    })
    if (verify)
      timeout = setTimeout(() => {
        if (!measured) setState('failed')
      }, 12000)
    else observer.observe(iframe)
    window.addEventListener('message', onMessage)
    return () => {
      observer.disconnect()
      clearTimeout(timeout)
      window.removeEventListener('message', onMessage)
    }
  }, [data, attempt, origin, verify])
  return (
    <figure className="sample-frame" data-state={state}>
      <figcaption>
        <strong>{title}</strong>
        {data.story && (
          <StoryLink id={data.story} mode="story">
            Story öffnen ↗
          </StoryLink>
        )}
      </figcaption>
      <iframe
        key={attempt}
        ref={ref}
        src={src}
        title={title}
        loading={verify ? 'eager' : 'lazy'}
        hidden={state === 'failed'}
        onError={() => setState('failed')}
        style={{ height }}
        referrerPolicy="origin"
        sandbox="allow-scripts allow-same-origin allow-forms"
      />
      {state === 'failed' && (
        <div role="status">
          <p>Beispiel nicht verfügbar. {data.alternativeText}</p>
          <button onClick={() => retry((n) => n + 1)}>Erneut laden</button>
        </div>
      )}
      {data.story && renderExampleTools?.(data)}
    </figure>
  )
}
