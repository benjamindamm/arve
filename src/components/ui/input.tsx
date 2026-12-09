import * as React from 'react'
import { Input as InputPrimitive } from '@base-ui/react/input'
import { cn } from './lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        'block h-11 w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 font-sans text-sm text-foreground shadow-xs transition-[color,box-shadow] outline-none',
        'placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground',
        'file:inline-flex file:h-8 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground',
        'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        'focus-visible:outline-[3px] focus-visible:outline-ring focus-visible:outline-offset-[3px]',
        'aria-invalid:border-destructive aria-invalid:outline-destructive',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
