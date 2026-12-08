import * as React from 'react'

import {cn} from '@/lib/utils'

function Empty({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="empty" className={cn('flex min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-lg border border-dashed p-6 text-center', className)} {...props} />
}

function EmptyHeader({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="empty-header" className={cn('flex max-w-sm flex-col items-center gap-2 text-center', className)} {...props} />
}

function EmptyMedia({className, variant = 'default', ...props}: React.ComponentProps<'div'> & {variant?: 'default' | 'icon'}) {
  return <div data-slot="empty-icon" data-variant={variant} className={cn('bg-muted text-foreground mb-2 flex size-10 shrink-0 items-center justify-center rounded-lg', className)} {...props} />
}

function EmptyTitle({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="empty-title" className={cn('text-lg font-medium tracking-tight', className)} {...props} />
}

function EmptyDescription({className, ...props}: React.ComponentProps<'p'>) {
  return <p data-slot="empty-description" className={cn('text-muted-foreground text-sm', className)} {...props} />
}

function EmptyContent({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="empty-content" className={cn('flex w-full max-w-sm min-w-0 flex-col items-center gap-2 text-sm', className)} {...props} />
}

export {Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent}
