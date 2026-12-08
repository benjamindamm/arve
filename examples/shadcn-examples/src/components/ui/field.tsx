import * as React from 'react'

import {cn} from '@/lib/utils'

function FieldGroup({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="field-group" className={cn('group/field-group flex w-full flex-col gap-4', className)} {...props} />
}

function Field({className, ...props}: React.ComponentProps<'div'>) {
  return <div role="group" data-slot="field" className={cn('group/field flex w-full flex-col gap-2', className)} {...props} />
}

function FieldLabel({className, ...props}: React.ComponentProps<'label'>) {
  return <label data-slot="field-label" className={cn('flex w-fit items-center gap-2 text-sm font-medium', className)} {...props} />
}

function FieldDescription({className, ...props}: React.ComponentProps<'p'>) {
  return <p data-slot="field-description" className={cn('text-muted-foreground text-sm', className)} {...props} />
}

function FieldError({className, children, ...props}: React.ComponentProps<'div'>) {
  return <div role="alert" data-slot="field-error" className={cn('text-destructive text-sm font-medium', className)} {...props}>{children}</div>
}

export {FieldGroup, Field, FieldLabel, FieldDescription, FieldError}
