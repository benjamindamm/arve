'use client'

import {useEffect, useState} from 'react'
import {useConfig, useField} from '@payloadcms/ui'
import type {UIFieldClientProps} from 'payload'
import {ExtensionExampleHost} from '../docs/extension-example-host'
import {ExampleAlternative} from '../docs/extension-example-fallback'
import './extension-preview.css'

type Resolution = {state: 'enabled' | 'unavailable' | 'blocked'; origin?: string; renderUrl?: string}

export function ExtensionPreview(props: UIFieldClientProps) {
  const {config} = useConfig()
  const base = props.path.replace(/\.extensionPreview$/, '')
  const pathFor = (name: string) => `${base}.${name}`
  const packageId = useField<string>({path: pathFor('packageId')})
  const packageVersion = useField<string>({path: pathFor('packageVersion')})
  const entryId = useField<string>({path: pathFor('entryId')})
  const draftProps = useField<unknown>({path: pathFor('props')})
  const alternativeTitle = useField<string>({path: pathFor('alternativeTitle')})
  const alternativeText = useField<string>({path: pathFor('alternativeText')})
  const [resolution, setResolution] = useState<Resolution | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const binding = packageId.value && packageVersion.value && entryId.value

  useEffect(() => {
    if (!binding) { setResolution(null); setError(''); return }
    const controller = new AbortController()
    setLoading(true); setError(''); setResolution(null)
    const url = new URL(`${config.routes.api}/extension-packages/resolve`, window.location.origin)
    url.searchParams.set('package', packageId.value ?? '')
    url.searchParams.set('version', packageVersion.value ?? '')
    url.searchParams.set('entry', entryId.value ?? '')
    fetch(url, {signal: controller.signal, credentials: 'same-origin'})
      .then(async response => {
        if (!response.ok) throw Error('Die Beispielbindung konnte nicht aufgelöst werden.')
        return response.json()
      })
      .then(setResolution)
      .catch(value => { if (value.name !== 'AbortError') setError(value.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [binding, packageId.value, packageVersion.value, entryId.value, config.routes.api])

  const alternative = {title: alternativeTitle.value ?? null, text: alternativeText.value ?? null}

  return <section className="extension-preview" aria-label="Vorschau des externen Beispiels">
    <h3>Live-Vorschau · Entwurf</h3>
    <p>Die Vorschau verwendet dieselbe Sandbox und dasselbe Nachrichtenprotokoll wie das Portal. Sie ist nicht öffentlich und schreibt keine Daten.</p>
    {!binding ? <p>Zuerst Paket, Version und Eintrag wählen.</p> : loading ? <p role="status">Beispiel wird aufgelöst …</p> : error ? <p className="extension-preview-error" role="alert">{error}</p> : resolution?.state === 'enabled' && resolution.renderUrl
      ? <div className="extension-preview-frame"><ExtensionExampleHost renderUrl={resolution.renderUrl} props={draftProps.value ?? {}} alternative={alternative}/></div>
      : <ExampleAlternative state={resolution?.state === 'blocked' ? 'blocked' : 'unavailable'} alternative={alternative}/>}
  </section>
}
