'use client'
import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area'
import type { ComponentProps } from 'react'
import './scroll-area.css'

/** shadcn's Base UI ScrollArea composition, styled with Arve's existing tokens. */
export function ScrollArea({ className, viewportClassName, children, ...props }: ComponentProps<typeof ScrollAreaPrimitive.Root> & { viewportClassName?: string }) {
  return (
    <ScrollAreaPrimitive.Root data-slot="scroll-area" className={['scroll-area', className].filter(Boolean).join(' ')} {...props}>
      <ScrollAreaPrimitive.Viewport data-slot="scroll-area-viewport" className={['scroll-area-viewport', viewportClassName].filter(Boolean).join(' ')}>
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner className="scroll-area-corner" />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({ className, ...props }: ComponentProps<typeof ScrollAreaPrimitive.Scrollbar>) {
  return (
    <ScrollAreaPrimitive.Scrollbar data-slot="scroll-area-scrollbar" orientation="vertical" className={['scroll-area-scrollbar', className].filter(Boolean).join(' ')} {...props}>
      <ScrollAreaPrimitive.Thumb data-slot="scroll-area-thumb" className="scroll-area-thumb" />
    </ScrollAreaPrimitive.Scrollbar>
  )
}
