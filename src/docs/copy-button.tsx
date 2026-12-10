'use client'

import { useCallback, useState } from 'react'
import { Button } from '../components/ui/button'

/** Shared clipboard state and feedback for Arve's product UI. */
export function useCopy(value: string) {
  const [message, setMessage] = useState('')
  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value)
      setMessage('Kopiert.')
    } catch {
      setMessage('Kopieren nicht möglich. Den Text markieren und manuell kopieren.')
    }
  }, [value])
  const reset = useCallback(() => setMessage(''), [])
  return { message, copy, reset }
}

export function CopyButton({ value, label = 'Kopieren' }: { value: string; label?: string }) {
  const { message, copy } = useCopy(value)
  return (
    <span className="inline-flex max-w-full flex-wrap items-center gap-2">
      <Button type="button" variant="outline" size="sm" onClick={copy}>{label}</Button>
      <span role="status" className="text-[0.8rem] text-muted-foreground [overflow-wrap:anywhere]">{message}</span>
    </span>
  )
}
