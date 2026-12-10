'use client'

import { useEffect } from 'react'
import { Button } from '../components/ui/button'
import { useCopy } from './copy-button'

/** The complete source value stays selectable when clipboard access is unavailable. */
export function CopyValue({ label, value }: { label: string; value: string }) {
  const { message, copy, reset } = useCopy(value)
  useEffect(() => { reset() }, [label, value, reset])
  return <div className="my-5 max-w-full text-[13px] text-muted-foreground">
    <div className="mb-2 flex flex-wrap items-center gap-3">
      <span>{label}</span>
      <Button type="button" variant="outline" size="sm" onClick={copy} aria-label={`${label} kopieren`}>Kopieren</Button>
    </div>
    <code className="block select-all leading-[1.7] [overflow-wrap:anywhere]">{value}</code>
    <span role="status" className="text-[0.8rem]">{message}</span>
  </div>
}
