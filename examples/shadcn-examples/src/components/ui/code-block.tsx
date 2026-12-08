'use client'

import * as React from 'react'
import {CheckIcon, CopyIcon} from 'lucide-react'

import {cn} from '@/lib/utils'
import {Button} from '@/components/ui/button'

function CodeBlock({code, language = 'tsx', className}: {code: string; language?: string; className?: string}) {
  const [copied, setCopied] = React.useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }
  return (
    <div data-slot="code-block" className={cn('relative rounded-md border bg-muted/40', className)}>
      <div className="text-muted-foreground flex items-center justify-between border-b px-3 py-1.5 text-xs">
        <span>{language}</span>
        <Button type="button" variant="ghost" size="sm" className="h-6 gap-1 px-2 text-xs" onClick={copy}>
          {copied ? <CheckIcon className="size-3" /> : <CopyIcon className="size-3" />}
          {copied ? 'Kopiert' : 'Kopieren'}
        </Button>
      </div>
      <pre className="overflow-x-auto p-3 text-xs"><code>{code}</code></pre>
    </div>
  )
}

export {CodeBlock}
