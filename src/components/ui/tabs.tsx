'use client'
import { Tabs as TabsPrimitive } from '@base-ui/react/tabs'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from './lib/utils'

function Tabs({ className, orientation = 'horizontal', ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn('flex flex-col gap-2 data-[orientation=vertical]:flex-row data-[orientation=vertical]:gap-4', className)}
      {...props}
    />
  )
}

const tabsListVariants = cva('group/tabs-list inline-flex w-fit items-center justify-center text-muted-foreground', {
  variants: {
    variant: {
      default: 'rounded-md bg-muted p-1',
      line: 'gap-1 bg-transparent',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

function TabsList({ className, variant, activateOnFocus = true, ...props }: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      activateOnFocus={activateOnFocus}
      className={cn(tabsListVariants({ variant }), 'data-[orientation=vertical]:h-fit data-[orientation=vertical]:flex-col', className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        'relative inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm border border-transparent bg-transparent px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none select-none',
        'hover:text-foreground focus-visible:outline-[3px] focus-visible:outline-ring focus-visible:outline-offset-[2px]',
        'data-[active]:bg-background data-[active]:text-foreground data-[active]:shadow-xs',
        'after:absolute after:inset-x-0 after:-bottom-[5px] after:h-0.5 after:bg-foreground after:opacity-0 after:transition-opacity',
        'group-data-[variant=line]/tabs-list:data-active:bg-transparent group-data-[variant=line]/tabs-list:data-active:shadow-none group-data-[variant=line]/tabs-list:data-active:after:opacity-100',
        'disabled:pointer-events-none disabled:opacity-50',
        '[&_svg]:pointer-events-none [&_svg]:size-4',
        className,
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn('flex-1 outline-none focus-visible:outline-[3px] focus-visible:outline-ring focus-visible:outline-offset-[3px]', className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
