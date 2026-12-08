import * as React from 'react'

import {cn} from '@/lib/utils'

function Marker({className, children, ...props}: React.ComponentProps<'div'>) {
  return (
    <div data-slot="marker" className={cn('text-muted-foreground flex items-center gap-3 text-xs', className)} {...props}>
      <span className="bg-border h-px flex-1" aria-hidden="true" />
      <span>{children}</span>
      <span className="bg-border h-px flex-1" aria-hidden="true" />
    </div>
  )
}

export {Marker}
