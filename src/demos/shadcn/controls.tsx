import {useId, useState} from 'react'
import {createRoot} from 'react-dom/client'

export type Control = 'spartan-input' | 'spartan-checkbox' | 'spartan-switch'

function ControlDemo({kind, label}: {kind: Control; label: string}) {
  const id = useId()
  const [disabled, setDisabled] = useState(false)
  const [checked, setChecked] = useState(false)
  const [value, setValue] = useState('')
  return (
    <>
      <div className="demo-stage">
        {kind === 'spartan-input' ? (
          <div className="demo-input">
            <label htmlFor={id}>{label}</label>
            <input id={id} type="text" disabled={disabled} value={value} onChange={event => setValue(event.target.value)} />
          </div>
        ) : (
          <div className="demo-toggle">
            <button
              type="button"
              role={kind === 'spartan-checkbox' ? 'checkbox' : 'switch'}
              aria-checked={checked}
              aria-labelledby={id}
              data-kind={kind === 'spartan-checkbox' ? 'checkbox' : 'switch'}
              disabled={disabled}
              onClick={() => setChecked(current => !current)}
            >
              {kind === 'spartan-checkbox' && checked ? '✓' : ''}
            </button>
            <span id={id}>{label}</span>
          </div>
        )}
      </div>
      <div className="demo-controls">
        <label><input type="checkbox" checked={disabled} onChange={event => setDisabled(event.target.checked)} /> Deaktiviert</label>
      </div>
    </>
  )
}

export async function mountControlDemo(hostElement: HTMLElement, kind: Control, label: string) {
  const root = createRoot(hostElement)
  root.render(<ControlDemo kind={kind} label={label} />)
  return () => root.unmount()
}
