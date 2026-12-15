'use client'

import {useEffect, useRef, useState} from 'react'
import {frameMessage, heightBounds, initMessage} from '../modules/extension-protocol'
import {exampleFrameAllowed} from '../modules/frame-policy'
import {ExampleAlternative} from './extension-example-fallback'
import {staticPublication} from './site-path'

type Props = {url: string; title: string; height: number; alternative: {title?: string | null; text?: string | null}}

/** URL embed: fixed height by default, optional arve-extension height; no adapter required. */
export function ExternalEmbedHost({url, title, height, alternative}: Props) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [frameHeight, setFrameHeight] = useState(Math.min(1600, Math.max(120, height)))
  const [approval, setApproval] = useState<{url:string;allowed:boolean} | null>(() => staticPublication ? {url,allowed:exampleFrameAllowed(url,'https://static.invalid/',true)} : null)
  let origin = ''
  try { origin = new URL(url).origin } catch { /* invalid URLs are rejected before rendering */ }

  useEffect(() => {
    if (!origin) return
    const allowed = exampleFrameAllowed(url, window.location.href, staticPublication)
    setApproval({url,allowed})
    if (!allowed) return
    const instanceId = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `instance-${Date.now()}`
    const listener = (event: MessageEvent) => {
      const target = frame.current?.contentWindow
      if (!target || event.source !== target || event.origin !== origin) return
      const message = frameMessage(event.data, instanceId)
      if (!message) return
      if (message.type === 'ready') target.postMessage(initMessage(instanceId, {}), origin)
      else if (message.type === 'height') setFrameHeight(Math.min(heightBounds.max, Math.max(heightBounds.min, message.height)))
    }
    window.addEventListener('message', listener)
    return () => window.removeEventListener('message', listener)
  }, [origin, url])

  if (!origin) return null
  if (approval?.url === url && !approval.allowed) return <ExampleAlternative state="blocked" alternative={alternative}/>
  return <figure className="external-embed" style={{margin: '1.25rem 0', minWidth: 0}}>
    <figcaption style={{margin: '0 0 .5rem', fontWeight: 600}}>{title}</figcaption>
    {approval?.url === url && approval.allowed && <iframe
      ref={frame}
      src={url}
      title={title}
      sandbox="allow-scripts allow-same-origin"
      referrerPolicy="origin"
      loading="lazy"
      style={{display: 'block', width: '100%', height: frameHeight, border: '1px solid var(--theme-elevation-150)', borderRadius: 4}}
    />}
    <p style={{margin: '.4rem 0 0', fontSize: '.9rem'}}><a href={url} target="_blank" rel="noopener noreferrer">Beispiel in neuem Tab öffnen</a></p>
    {(alternative.title || alternative.text) && <div style={{margin: '.5rem 0 0', padding: '.6rem .75rem', border: '1px solid var(--theme-elevation-150)', borderRadius: 4}}>
      {alternative.title && <strong>{alternative.title}</strong>}
      {alternative.text && <p style={{margin: '.25rem 0'}}>{alternative.text}</p>}
    </div>}
  </figure>
}
