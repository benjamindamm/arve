import * as React from 'react'
import {ChevronDownIcon} from 'lucide-react'

import {cn} from '@/lib/utils'

function NativeSelect({className, children, ...props}: React.ComponentProps<'select'>) {
  return (
    <div className="group/native-select relative w-fit has-[select:disabled]:opacity-50">
      <select data-slot="native-select" className={cn('border-input h-9 w-full appearance-none rounded-md border bg-transparent py-2 pr-8 pl-3 text-sm shadow-xs outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50', className)} {...props}>
        {children}
      </select>
      <ChevronDownIcon className="text-muted-foreground pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2" aria-hidden="true" />
    </div>
  )
}

function NativeSelectOption({...props}: React.ComponentProps<'option'>) {
  return <option data-slot="native-select-option" {...props} />
}

export {NativeSelect, NativeSelectOption}
