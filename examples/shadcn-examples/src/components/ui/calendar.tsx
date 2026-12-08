import * as React from 'react'
import {DayPicker, type DayPickerProps} from 'react-day-picker'

import {cn} from '@/lib/utils'
import {buttonVariants} from '@/components/ui/button'

function Calendar({className, classNames, showOutsideDays = true, ...props}: DayPickerProps & {className?: string}) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'flex flex-col sm:flex-row gap-2',
        month: 'flex flex-col gap-4',
        month_caption: 'flex justify-center pt-1 relative items-center w-full',
        caption_label: 'text-sm font-medium',
        nav: 'flex items-center gap-1',
        button_previous: cn(buttonVariants({variant: 'outline'}), 'size-7 bg-transparent p-0 opacity-50'),
        button_next: cn(buttonVariants({variant: 'outline'}), 'size-7 bg-transparent p-0 opacity-50'),
        month_grid: 'w-full border-collapse space-x-1',
        weekdays: 'flex',
        weekday: 'text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]',
        week: 'flex w-full mt-2',
        day: 'relative p-0 text-center text-sm',
        day_button: 'size-8 p-0 font-normal rounded-md hover:bg-accent',
        selected: 'bg-primary text-primary-foreground rounded-md',
        outside: 'text-muted-foreground opacity-50',
        disabled: 'text-muted-foreground opacity-50',
        ...classNames,
      }}
      {...props}
    />
  )
}

export {Calendar}
