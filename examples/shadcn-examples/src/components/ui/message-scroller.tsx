import * as React from 'react'

import {cn} from '@/lib/utils'

function MessageScroller({className, children, ...props}: React.ComponentProps<'div'>) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => { ref.current?.scrollTo({top: ref.current.scrollHeight}) }, [])
  return <div ref={ref} data-slot="message-scroller" className={cn('flex max-h-64 flex-col gap-3 overflow-y-auto rounded-md border p-3', className)} {...props}>{children}</div>
}

export {MessageScroller}
