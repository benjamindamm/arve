import * as React from 'react'

import {cn} from '@/lib/utils'

function InputGroup({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="input-group" role="group" className={cn('group/input-group border-input relative flex h-9 w-full items-center rounded-md border shadow-xs outline-none focus-within:ring-[3px] focus-within:ring-ring/50', className)} {...props} />
}

function InputGroupAddon({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="input-group-addon" role="group" className={cn('text-muted-foreground flex h-auto cursor-text items-center gap-2 px-3 text-sm', className)} {...props} />
}

export {InputGroup, InputGroupAddon}
