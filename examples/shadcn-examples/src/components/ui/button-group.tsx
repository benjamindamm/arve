import * as React from 'react'

import {cn} from '@/lib/utils'

function ButtonGroup({className, ...props}: React.ComponentProps<'div'>) {
  return <div role="group" data-slot="button-group" className={cn('inline-flex items-center rounded-md [&>*]:rounded-none [&>*:first-child]:rounded-l-md [&>*:last-child]:rounded-r-md [&>*:not(:first-child)]:-ml-px', className)} {...props} />
}

function ButtonGroupSeparator({className, ...props}: React.ComponentProps<'span'>) {
  return <span role="separator" aria-orientation="vertical" data-slot="button-group-separator" className={cn('bg-input h-8 w-px', className)} {...props} />
}

export {ButtonGroup, ButtonGroupSeparator}
