'use client'

import {useEffect, useRef, useState} from 'react'
import {frameMessage, heightBounds, initMessage} from '../modules/extension-protocol'
import {ExampleAlternative} from './extension-example-fallback'
import {exampleFrameAllowed} from '../modules/frame-policy'
import {staticPublication} from './site-path'
import {revealExampleFocus} from './example-focus'
import {frameDeadline} from '../modules/frame-deadline'

type Props = {renderUrl: string; props?: unknown; alternative: {title?: string | null; text?: string | null}}

/** Isolated external example host: sandboxed iframe, versioned protocol, explicit fallback. */
export function ExtensionExampleHost({renderUrl, props, alternative}: Props) {
  const propsKey = JSON.stringify(props ?? {})
  const frame = useRef<HTMLIFrameElement>(null)
  const instance = useRef('')
  const [state, setState] = useState<'loading' | 'ready' | 'failed' | 'blocked'>('loading')
  const [height, setHeight] = useState(240)
  const [attempt, setAttempt] = useState(0)
  const [approvedUrl, setApprovedUrl] = useState<string | null>(() => staticPublication && exampleFrameAllowed(renderUrl, 'https://static.invalid/', true) ? renderUrl : null)

  useEffect(() => {
    setState('loading')
    if (!exampleFrameAllowed(renderUrl, window.location.href, staticPublication)) {
      setState('blocked')
      return
    }
    if (approvedUrl !== renderUrl) {
      setApprovedUrl(renderUrl)
      return
    }
    instance.current = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `instance-${Date.now()}`
    const instanceId = instance.current
    let origin: string
    try {
      origin = new URL(renderUrl, window.location.href).origin
    } catch {
      setState('failed')
      return
    }
    const deadline = frameDeadline(() => setState('failed'))
    const observer = typeof IntersectionObserver === 'undefined' ? undefined : new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { deadline.start(); observer?.disconnect() }
    })
    if (frame.current && observer) observer.observe(frame.current)
    else if (!observer) deadline.start()
    const listener = (event: MessageEvent) => {
      const target = frame.current?.contentWindow
      if (!target || event.source !== target || event.origin !== origin) return
      const message = frameMessage(event.data, instanceId)
      if (!message) return
      if (message.type === 'ready') {
        target.postMessage(initMessage(instanceId, props ?? {}), origin)
        setState('ready')
        deadline.finish()
      } else if (message.type === 'focus') {
        revealExampleFocus(frame.current, message)
      } else {
        setHeight(Math.min(heightBounds.max, Math.max(heightBounds.min, message.height)))
      }
    }
    window.addEventListener('message', listener)
    return () => {
      deadline.dispose()
      observer?.disconnect()
      window.removeEventListener('message', listener)
    }
  }, [renderUrl, propsKey, attempt, approvedUrl])

  if (state === 'blocked') return <ExampleAlternative state="blocked" alternative={alternative}/>
  if (state === 'failed') return <ExampleAlternative state="failed" alternative={alternative} onRetry={() => { setState('loading'); setHeight(240); setAttempt(value => value + 1) }} />
  return (
    <div className="extension-example" data-example-state={state}>
      {state === 'loading' && <p className="extension-example-loading">Beispiel wird geladen…</p>}
      {approvedUrl === renderUrl && <iframe
        key={`${attempt}:${propsKey}`}
        ref={frame}
        src={renderUrl}
        title={alternative.title?.trim() || 'Externes Beispiel'}
        sandbox="allow-scripts allow-same-origin allow-forms"
        referrerPolicy="origin"
        loading="lazy"
        onError={() => setState('failed')}
        style={{width: '100%', height, border: 0}}
      />}
    </div>
  )
}
