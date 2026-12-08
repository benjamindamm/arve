import * as React from 'react'

import {cn} from '@/lib/utils'

function ItemGroup({className, ...props}: React.ComponentProps<'div'>) {
  return <div role="list" data-slot="item-group" className={cn('group/item-group flex flex-col', className)} {...props} />
}

function Item({className, ...props}: React.ComponentProps<'div'>) {
  return <div role="listitem" data-slot="item" className={cn('group/item flex items-center gap-3 rounded-md border p-3 text-sm', className)} {...props} />
}

function ItemMedia({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="item-media" className={cn('flex shrink-0 items-center justify-center', className)} {...props} />
}

function ItemContent({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="item-content" className={cn('flex flex-1 flex-col gap-0.5', className)} {...props} />
}

function ItemTitle({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="item-title" className={cn('font-medium', className)} {...props} />
}

function ItemDescription({className, ...props}: React.ComponentProps<'p'>) {
  return <p data-slot="item-description" className={cn('text-muted-foreground text-sm', className)} {...props} />
}

function ItemActions({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="item-actions" className={cn('ml-auto flex items-center gap-2', className)} {...props} />
}

export {ItemGroup, Item, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions}
