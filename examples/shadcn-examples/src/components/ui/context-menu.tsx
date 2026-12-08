import * as React from 'react'
import * as ContextMenuPrimitive from '@radix-ui/react-context-menu'
import {CheckIcon, ChevronRightIcon, CircleIcon} from 'lucide-react'

import {cn} from '@/lib/utils'

const ContextMenu = ContextMenuPrimitive.Root
const ContextMenuTrigger = ContextMenuPrimitive.Trigger
const ContextMenuGroup = ContextMenuPrimitive.Group
const ContextMenuPortal = ContextMenuPrimitive.Portal
const ContextMenuSub = ContextMenuPrimitive.Sub
const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup

function ContextMenuSubTrigger({className, inset, children, ...props}: React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger> & {inset?: boolean}) {
  return <ContextMenuPrimitive.SubTrigger className={cn('focus:bg-accent flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8', className)} {...props}>{children}<ChevronRightIcon className="ml-auto size-4" /></ContextMenuPrimitive.SubTrigger>
}

function ContextMenuSubContent({className, ...props}: React.ComponentProps<typeof ContextMenuPrimitive.SubContent>) {
  return <ContextMenuPrimitive.SubContent className={cn('bg-popover text-popover-foreground z-50 min-w-[8rem] rounded-md border p-1 shadow-lg', className)} {...props} />
}

function ContextMenuContent({className, ...props}: React.ComponentProps<typeof ContextMenuPrimitive.Content>) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content className={cn('bg-popover text-popover-foreground z-50 min-w-[8rem] overflow-hidden rounded-md border p-1 shadow-md', className)} {...props} />
    </ContextMenuPrimitive.Portal>
  )
}

function ContextMenuItem({className, inset, variant = 'default', ...props}: React.ComponentProps<typeof ContextMenuPrimitive.Item> & {inset?: boolean; variant?: 'default' | 'destructive'}) {
  return <ContextMenuPrimitive.Item data-variant={variant} className={cn('focus:bg-accent relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8', className)} {...props} />
}

function ContextMenuCheckboxItem({className, children, checked, ...props}: React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>) {
  return <ContextMenuPrimitive.CheckboxItem className={cn('focus:bg-accent relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none', className)} checked={checked} {...props}>
    <span className="absolute left-2 flex size-3.5 items-center justify-center"><ContextMenuPrimitive.ItemIndicator><CheckIcon className="size-4" /></ContextMenuPrimitive.ItemIndicator></span>{children}
  </ContextMenuPrimitive.CheckboxItem>
}

function ContextMenuRadioItem({className, children, ...props}: React.ComponentProps<typeof ContextMenuPrimitive.RadioItem>) {
  return <ContextMenuPrimitive.RadioItem className={cn('focus:bg-accent relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none', className)} {...props}>
    <span className="absolute left-2 flex size-3.5 items-center justify-center"><ContextMenuPrimitive.ItemIndicator><CircleIcon className="size-2 fill-current" /></ContextMenuPrimitive.ItemIndicator></span>{children}
  </ContextMenuPrimitive.RadioItem>
}

function ContextMenuLabel({className, inset, ...props}: React.ComponentProps<typeof ContextMenuPrimitive.Label> & {inset?: boolean}) {
  return <ContextMenuPrimitive.Label className={cn('px-2 py-1.5 text-sm font-medium data-[inset]:pl-8', className)} {...props} />
}

function ContextMenuSeparator({className, ...props}: React.ComponentProps<typeof ContextMenuPrimitive.Separator>) {
  return <ContextMenuPrimitive.Separator className={cn('bg-border -mx-1 my-1 h-px', className)} {...props} />
}

function ContextMenuShortcut({className, ...props}: React.ComponentProps<'span'>) {
  return <span className={cn('text-muted-foreground ml-auto text-xs tracking-widest', className)} {...props} />
}

export {ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuRadioItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuGroup, ContextMenuPortal, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuRadioGroup}
