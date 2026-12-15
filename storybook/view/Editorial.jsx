import { Check, PencilLine, CircleHelp, Clock3 } from 'lucide-react'
import { editorialStates } from '../../src/docs/editorial.ts'
import './editorial.css'

export const label = Object.fromEntries(editorialStates.map((e) => [e.value, e.label]))
label.unassigned = 'Nicht eingeordnet'
export function Status({ status, compact = false }) {
  if (compact && status === 'checked') return null
  const Icon = { review: Clock3, checked: Check, clarify: CircleHelp }[status] ?? PencilLine
  const description = label[status] ?? label.unassigned
  return compact ? (
    <span
      className="dot"
      data-status={status}
      role="img"
      aria-label={'Redaktion · ' + description}
      title={description}
    />
  ) : (
    <span className="status" data-status={status}>
      <Icon size={14} />
      {description}
    </span>
  )
}
