'use client'
import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from './lib/utils'
import { OUTLINE } from './variant-keys'

const toggleVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-transparent bg-transparent text-sm font-medium whitespace-nowrap transition-colors outline-none select-none hover:bg-muted hover:text-foreground focus-visible:outline-[3px] focus-visible:outline-ring focus-visible:outline-offset-[3px] disabled:pointer-events-none disabled:opacity-50 data-[pressed]:bg-secondary data-[pressed]:text-secondary-foreground [&_svg]:pointer-events-none [&_svg]:size-4',
  {
    variants: {
      variant: {
        default: '',
        [OUTLINE]: 'border-border bg-background hover:bg-muted',
      },
      size: {
        // 36 px nur für dichte Werkzeugleisten; eigenständige Aktionen bleiben 44 px.
        sm: 'h-9 px-2',
        default: 'h-11 px-3',
        lg: 'h-12 px-6',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Toggle({ className, variant, size, ...props }: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return <TogglePrimitive data-slot="toggle" className={cn(toggleVariants({ variant, size }), className)} {...props} />
}

export { Toggle, toggleVariants }
