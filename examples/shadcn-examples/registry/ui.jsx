import { Button, Checkbox, Label } from '../.bound'
export function B({ primary, ...props }) {
  return <Button variant={primary ? 'default' : 'outline'} {...props} />
}
export function Check({ children, checked, set }) {
  return (
    <Label className="line">
      <Checkbox checked={checked} onCheckedChange={set} />
      {children}
    </Label>
  )
}
export function Feedback({ children }) {
  return (
    <div role="status" className="feedback">
      {children}
    </div>
  )
}
export function Rows({ items }) {
  return items.map(([a, b]) => (
    <div key={a} className="between ruled">
      <span>{a}</span>
      <span>{b}</span>
    </div>
  ))
}
