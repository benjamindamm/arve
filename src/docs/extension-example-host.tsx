'use client'

import {useEffect, useRef, useState} from 'react'
import {frameMessage, heightBounds, initMessage} from '../modules/extension-protocol'
import {ExampleAlternative} from './extension-example-fallback'

type Props = {renderUrl: string; props?: unknown; alternative: {title?: string | null; text?: string | null}}

/** Isolated external example host: sandboxed iframe, versioned protocol, explicit fallback. */
export function ExtensionExampleHost({renderUrl, props, alternative}: Props) {
  const frame = useRef<HTMLIFrameElement>(null)
  const instance = useRef('')
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [height, setHeight] = useState(240)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    instance.current = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `instance-${Date.now()}`
    const instanceId = instance.current
    let origin: string
    try {
      origin = new URL(renderUrl, window.location.href).origin
    } catch {
      setState('failed')
      return
    }
    const timeout = window.setTimeout(() => setState(current => (current === 'ready' ? current : 'failed')), 10000)
    const listener = (event: MessageEvent) => {
      const target = frame.current?.contentWindow
      if (!target || event.source !== target || event.origin !== origin) return
      const message = frameMessage(event.data, instanceId)
      if (!message) return
      if (message.type === 'ready') {
        target.postMessage(initMessage(instanceId, props ?? {}), origin)
        setState('ready')
        window.clearTimeout(timeout)
      } else {
        setHeight(Math.min(heightBounds.max, Math.max(heightBounds.min, message.height)))
      }
    }
    window.addEventListener('message', listener)
    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('message', listener)
    }
  }, [renderUrl, props, attempt])

  if (state === 'failed') return <ExampleAlternative state="failed" alternative={alternative} onRetry={() => { setState('loading'); setHeight(240); setAttempt(value => value + 1) }} />
  return (
    <div className="extension-example">
      {state === 'loading' && <p className="extension-example-loading">Beispiel wird geladen…</p>}
      <iframe
        key={attempt}
        ref={frame}
        src={renderUrl}
        title="Externes Beispiel"
        sandbox="allow-scripts allow-same-origin"
        referrerPolicy="origin"
        loading="lazy"
        onError={() => setState('failed')}
        style={{width: '100%', height, border: 0}}
      />
    </div>
  )
}
