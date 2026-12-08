import * as React from 'react'
import * as MenubarPrimitive from '@radix-ui/react-menubar'
import {CheckIcon, ChevronRightIcon, CircleIcon} from 'lucide-react'

import {cn} from '@/lib/utils'

function Menubar({className, ...props}: React.ComponentProps<typeof MenubarPrimitive.Root>) {
  return <MenubarPrimitive.Root className={cn('bg-background flex h-9 items-center gap-1 rounded-md border p-1 shadow-xs', className)} {...props} />
}

function MenubarMenu({...props}: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu {...props} />
}

function MenubarGroup({...props}: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group {...props} />
}

function MenubarTrigger({className, ...props}: React.ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return <MenubarPrimitive.Trigger className={cn('focus:bg-accent focus:text-accent-foreground flex cursor-default items-center rounded-sm px-3 py-1 text-sm font-medium outline-hidden select-none', className)} {...props} />
}

function MenubarContent({className, align = 'start', alignOffset = -4, sideOffset = 8, ...props}: React.ComponentProps<typeof MenubarPrimitive.Content>) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        className={cn('bg-popover text-popover-foreground z-50 min-w-[12rem] overflow-hidden rounded-md border p-1 shadow-md', className)}
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        {...props}
      />
    </MenubarPrimitive.Portal>
  )
}

function MenubarItem({className, inset, variant = 'default', ...props}: React.ComponentProps<typeof MenubarPrimitive.Item> & {inset?: boolean; variant?: 'default' | 'destructive'}) {
  return <MenubarPrimitive.Item className={cn('focus:bg-accent relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8', className)} {...props} />
}

function MenubarCheckboxItem({className, children, checked, ...props}: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem>) {
  return <MenubarPrimitive.CheckboxItem className={cn('focus:bg-accent relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none', className)} checked={checked} {...props}>
    <span className="absolute left-2 flex size-3.5 items-center justify-center"><MenubarPrimitive.ItemIndicator><CheckIcon className="size-4" /></MenubarPrimitive.ItemIndicator></span>{children}
  </MenubarPrimitive.CheckboxItem>
}

function MenubarRadioItem({className, children, ...props}: React.ComponentProps<typeof MenubarPrimitive.RadioItem>) {
  return <MenubarPrimitive.RadioItem className={cn('focus:bg-accent relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none', className)} {...props}>
    <span className="absolute left-2 flex size-3.5 items-center justify-center"><MenubarPrimitive.ItemIndicator><CircleIcon className="size-2 fill-current" /></MenubarPrimitive.ItemIndicator></span>{children}
  </MenubarPrimitive.RadioItem>
}

function MenubarLabel({className, inset, ...props}: React.ComponentProps<typeof MenubarPrimitive.Label> & {inset?: boolean}) {
  return <MenubarPrimitive.Label className={cn('px-2 py-1.5 text-sm font-medium data-[inset]:pl-8', className)} {...props} />
}

function MenubarSeparator({className, ...props}: React.ComponentProps<typeof MenubarPrimitive.Separator>) {
  return <MenubarPrimitive.Separator className={cn('bg-border -mx-1 my-1 h-px', className)} {...props} />
}

function MenubarShortcut({className, ...props}: React.ComponentProps<'span'>) {
  return <span className={cn('text-muted-foreground ml-auto text-xs tracking-widest', className)} {...props} />
}

function MenubarSub({...props}: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

function MenubarSubTrigger({className, inset, children, ...props}: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & {inset?: boolean}) {
  return <MenubarPrimitive.SubTrigger className={cn('focus:bg-accent flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8', className)} {...props}>{children}<ChevronRightIcon className="ml-auto size-4" /></MenubarPrimitive.SubTrigger>
}

function MenubarSubContent({className, ...props}: React.ComponentProps<typeof MenubarPrimitive.SubContent>) {
  return <MenubarPrimitive.SubContent className={cn('bg-popover text-popover-foreground z-50 min-w-[8rem] rounded-md border p-1 shadow-lg', className)} {...props} />
}

export {Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem, MenubarCheckboxItem, MenubarRadioItem, MenubarLabel, MenubarSeparator, MenubarShortcut, MenubarGroup, MenubarSub, MenubarSubContent, MenubarSubTrigger}
