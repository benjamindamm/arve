import * as React from 'react'

import {cn} from '@/lib/utils'
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group'
import {Label} from '@/components/ui/label'
import {Button} from '@/components/ui/button'

type Option = {value: string; label: string}
function Questionnaire({className, question, options, submitLabel = 'Antwort senden', ...props}: React.ComponentProps<'div'> & {question: string; options: Option[]; submitLabel?: string}) {
  const [value, setValue] = React.useState<string>('')
  const [sent, setSent] = React.useState(false)
  return (
    <div data-slot="questionnaire" className={cn('grid gap-4 rounded-md border p-4', className)} {...props}>
      <p className="text-sm font-medium">{question}</p>
      <RadioGroup value={value} onValueChange={setValue} aria-label={question}>
        {options.map(option => (
          <div key={option.value} className="flex items-center gap-2">
            <RadioGroupItem value={option.value} id={`q-${option.value}`} />
            <Label htmlFor={`q-${option.value}`}>{option.label}</Label>
          </div>
        ))}
      </RadioGroup>
      <div className="flex items-center gap-3">
        <Button size="sm" disabled={!value} onClick={() => setSent(true)}>{submitLabel}</Button>
        {sent && <span role="status" className="text-muted-foreground text-xs">Antwort gespeichert: {value}</span>}
      </div>
    </div>
  )
}

export {Questionnaire}
