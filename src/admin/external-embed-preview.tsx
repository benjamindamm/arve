'use client'

import {useEffect, useState} from 'react'
import {useConfig, useField} from '@payloadcms/ui'
import type {UIFieldClientProps} from 'payload'
import {ExampleAlternative} from '../docs/extension-example-fallback'
import {ExternalEmbedHost} from '../docs/external-embed-host'
import './extension-preview.css'
import './external-embed-preview.css'

type FrameCheck = {status: 'allowed' | 'denied' | 'unknown'; reason: string; xFrameOptions?: string; frameAncestors?: string[]}
type Resolution = {state: 'enabled' | 'unavailable' | 'blocked'; origin?: string | null; frame?: FrameCheck | null}

export function ExternalEmbedPreview(props: UIFieldClientProps) {
  const {config} = useConfig()
  const base = props.path.replace(/\.externalEmbedPreview$/, '')
  const pathFor = (name: string) => `${base}.${name}`
  const url = useField<string>({path: pathFor('url')})
  const title = useField<string>({path: pathFor('title')})
  const height = useField<number>({path: pathFor('height')})
  const alternativeTitle = useField<string>({path: pathFor('alternativeTitle')})
  const alternativeText = useField<string>({path: pathFor('alternativeText')})
  const [resolution, setResolution] = useState<Resolution | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const alternative = {title: alternativeTitle.value ?? null, text: alternativeText.value ?? null}

  useEffect(() => {
    if (!url.value) { setResolution(null); setError(''); return }
    const controller = new AbortController()
    setLoading(true); setError(''); setResolution(null)
    const target = new URL(`${config.routes.api}/extension-embeds/resolve`, window.location.origin)
    target.searchParams.set('url', url.value)
    fetch(target, {signal: controller.signal, credentials: 'same-origin'})
      .then(async response => {
        if (!response.ok) throw Error('Die URL konnte nicht geprüft werden.')
        return response.json()
      })
      .then(setResolution)
      .catch(value => { if (value.name !== 'AbortError') setError(value.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [url.value, config.routes.api])

  return <section className="extension-preview external-embed-preview" aria-label="Vorschau des externen Embeds">
    <h3>Live-Vorschau · Entwurf</h3>
    <p>Die Vorschau nutzt dieselbe Sandbox wie das Portal. Sie ist nicht öffentlich und schreibt keine Daten.</p>
    {!url.value ? <p>Zuerst eine URL eintragen.</p> : loading ? <p role="status">URL und Framing werden geprüft …</p> : error ? <p className="extension-preview-error" role="alert">{error}</p> : resolution?.state === 'enabled' ? <>
      {resolution.frame?.status === 'denied' && <p className="external-embed-preview-warning" role="alert">Die Quelle verbietet Framing ({resolution.frame.reason}). Bitte <code>X-Frame-Options</code>/<code>frame-ancestors</code> dort anpassen oder nur verlinken.</p>}
      {resolution.frame?.status === 'unknown' && <p className="external-embed-preview-warning">Framing konnte nicht sicher geprüft werden ({resolution.frame.reason}). Die Quelle kann trotzdem funktionieren.</p>}
      {resolution.frame?.status === 'allowed' && <p className="external-embed-preview-ok">Framing-Check: {resolution.frame.reason}</p>}
      <ExternalEmbedHost url={url.value} title={title.value ?? 'Externes Beispiel'} height={height.value ?? 480} alternative={alternative}/>
    </> : <ExampleAlternative state={resolution?.state === 'blocked' ? 'blocked' : 'unavailable'} alternative={alternative}/>}
  </section>
}
