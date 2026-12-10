'use client'
import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area'
import type { ComponentProps } from 'react'
import { cn } from '../components/ui/lib/utils'

/** shadcn's Base UI ScrollArea composition, styled with Arve's semantic tokens. */
export function ScrollArea({ className, viewportClassName, children, ...props }: ComponentProps<typeof ScrollAreaPrimitive.Root> & { viewportClassName?: string }) {
  return (
    <ScrollAreaPrimitive.Root data-slot="scroll-area" className={cn('relative', className)} {...props}>
      <ScrollAreaPrimitive.Viewport data-slot="scroll-area-viewport" className={cn('scroll-area-viewport rounded-[inherit] focus-visible:outline-[3px] focus-visible:outline-ring focus-visible:outline-offset-2', viewportClassName)}>
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner data-slot="scroll-area-corner" className="bg-transparent" />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({ className, ...props }: ComponentProps<typeof ScrollAreaPrimitive.Scrollbar>) {
  return (
    <ScrollAreaPrimitive.Scrollbar data-slot="scroll-area-scrollbar" orientation="vertical" className={cn('flex w-2.5 touch-none select-none p-0.5 data-[orientation=vertical]:rounded-full data-[orientation=vertical]:bg-secondary', className)} {...props}>
      <ScrollAreaPrimitive.Thumb data-slot="scroll-area-thumb" className="flex-1 rounded-full bg-[#a1a1aa] hover:bg-muted-foreground data-[scrolling]:bg-muted-foreground" />
    </ScrollAreaPrimitive.Scrollbar>
  )
}
