import * as React from 'react'

import {cn} from '@/lib/utils'

function Bubble({className, variant = 'assistant', ...props}: React.ComponentProps<'div'> & {variant?: 'user' | 'assistant'}) {
  return <div data-slot="bubble" data-variant={variant} className={cn('w-fit max-w-[80%] rounded-lg px-3 py-2 text-sm', variant === 'user' ? 'bg-primary text-primary-foreground ml-auto' : 'bg-muted text-foreground', className)} {...props} />
}

export {Bubble}
