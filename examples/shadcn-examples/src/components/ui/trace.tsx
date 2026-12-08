import * as React from 'react'
import {CheckIcon, ChevronDownIcon, CircleIcon} from 'lucide-react'

import {cn} from '@/lib/utils'

type TraceStep = {title: string; description?: string; state?: 'done' | 'active' | 'pending'}
function Trace({className, steps, ...props}: React.ComponentProps<'div'> & {steps: TraceStep[]}) {
  const [open, setOpen] = React.useState(true)
  return (
    <div data-slot="trace" className={cn('rounded-md border', className)} {...props}>
      <button type="button" className="flex w-full items-center justify-between gap-2 px-3 py-2 text-sm font-medium" onClick={() => setOpen(current => !current)} aria-expanded={open}>
        Ablauf ({steps.length} Schritte)
        <ChevronDownIcon className={cn('size-4 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <ol className="grid gap-3 border-t px-3 py-3">
          {steps.map(step => (
            <li key={step.title} className="flex items-start gap-2 text-sm">
              <span className={cn('mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border', step.state === 'done' && 'bg-primary text-primary-foreground border-primary', step.state === 'active' && 'border-primary text-primary', step.state === 'pending' && 'text-muted-foreground')}>
                {step.state === 'done' ? <CheckIcon className="size-2.5" /> : <CircleIcon className="size-2.5 fill-current" />}
              </span>
              <span className="min-w-0">
                <span className="block font-medium">{step.title}</span>
                {step.description && <span className="text-muted-foreground block text-xs">{step.description}</span>}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

export {Trace}
