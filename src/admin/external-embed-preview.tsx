'use client'

import {useEffect, useState} from 'react'
import {useConfig, useFormFields} from '@payloadcms/ui'
import type {UIFieldClientProps} from 'payload'
import {ExampleAlternative} from '../docs/extension-example-fallback'
import {ExternalEmbedHost} from '../docs/external-embed-host'
import './extension-preview.css'
import './external-embed-preview.css'

type FrameCheck = {status: 'allowed' | 'denied' | 'unknown'; reason: string; xFrameOptions?: string; frameAncestors?: string[]}
type Resolution = {state: 'enabled' | 'unavailable' | 'blocked'; origin?: string | null; frame?: FrameCheck | null}

export function ExternalEmbedPreview(props: UIFieldClientProps) {
  return <ExternalEmbedBlockPreview path={props.path.replace(/\.externalEmbedPreview$/, '')}/>
}

export function ExternalEmbedPreviews() {
  const rows = useFormFields(([fields]) => fields.content?.rows)
  if (!rows?.some(row => row.blockType === 'externalEmbed')) return null

  return <section aria-label="Live-Vorschauen der Seite">
    {rows.map((row, index) => row.blockType === 'externalEmbed'
      ? <ExternalEmbedBlockPreview key={row.id} path={`content.${index}`}/>
      : null)}
  </section>
}

function ExternalEmbedBlockPreview({path}: {path: string}) {
  const url = useFormFields(([fields]) => fields[`${path}.url`]?.value as string | undefined)
  const title = useFormFields(([fields]) => fields[`${path}.title`]?.value as string | undefined)
  const height = useFormFields(([fields]) => fields[`${path}.height`]?.value as number | undefined)
  const alternativeTitle = useFormFields(([fields]) => fields[`${path}.alternativeTitle`]?.value as string | undefined)
  const alternativeText = useFormFields(([fields]) => fields[`${path}.alternativeText`]?.value as string | undefined)

  return <CheckedExternalEmbedPreview key={url} url={url} title={title} height={height}
    alternative={{title: alternativeTitle, text: alternativeText}}/>
}

function CheckedExternalEmbedPreview({url, title, height, alternative}: {
  url?: string
  title?: string
  height?: number
  alternative: {title?: string; text?: string}
}) {
  const {config} = useConfig()
  const [resolution, setResolution] = useState<Resolution | null>(null)
  const [loading, setLoading] = useState(Boolean(url))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!url) return
    const controller = new AbortController()
    const target = new URL(`${config.routes.api}/extension-embeds/resolve`, window.location.origin)
    target.searchParams.set('url', url)
    fetch(target, {signal: controller.signal, credentials: 'same-origin'})
      .then(async response => {
        if (!response.ok) throw Error('Die URL konnte nicht geprüft werden.')
        return response.json()
      })
      .then(setResolution)
      .catch(value => { if (value.name !== 'AbortError') setError(value.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [url, config.routes.api])

  return <section className="extension-preview external-embed-preview" aria-label="Vorschau des externen Embeds">
    <h3>Live-Vorschau · Entwurf</h3>
    <p>Die Vorschau nutzt dieselbe Sandbox wie das Portal. Sie ist nicht öffentlich und schreibt keine Daten.</p>
    {!url ? <p>Zuerst eine URL eintragen.</p> : loading ? <p role="status">URL und Framing werden geprüft …</p> : error ? <p className="extension-preview-error" role="alert">{error}</p> : resolution?.state === 'enabled' ? <>
      {resolution.frame?.status === 'denied' && <p className="external-embed-preview-warning" role="alert">Die Quelle verbietet Framing ({resolution.frame.reason}). Bitte <code>X-Frame-Options</code>/<code>frame-ancestors</code> dort anpassen oder nur verlinken.</p>}
      {resolution.frame?.status === 'unknown' && <p className="external-embed-preview-warning">Framing konnte nicht sicher geprüft werden ({resolution.frame.reason}). Die Quelle kann trotzdem funktionieren.</p>}
      {resolution.frame?.status === 'allowed' && <p className="external-embed-preview-ok">Framing-Check: {resolution.frame.reason}</p>}
      <ExternalEmbedHost url={url} title={title || 'Externes Beispiel'} height={height ?? 480} alternative={alternative}/>
    </> : <ExampleAlternative state={resolution?.state === 'blocked' ? 'blocked' : 'unavailable'} alternative={alternative}/>}
  </section>
}
