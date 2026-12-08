import {useState} from 'react'
import {createRoot} from 'react-dom/client'
import {selectChevronPath} from '../../docs/select-chevron'

function ButtonDemo({label, initialVariant}: {label: string; initialVariant: 'default' | 'outline'}) {
  const [variant, setVariant] = useState<'default' | 'outline'>(initialVariant)
  const [disabled, setDisabled] = useState(false)
  const [activated, setActivated] = useState(false)
  return (
    <>
      <div className="demo-stage">
        <button type="button" className={'system-button' + (variant === 'outline' ? ' outline' : '')} disabled={disabled} onClick={() => setActivated(true)}>
          {label}
        </button>
        <p className="demo-status" role="status">{activated ? 'Beispielaktion ausgelöst.' : ''}</p>
      </div>
      <div className="demo-controls">
        <label htmlFor="button-variant">Variante</label>
        <span className="arve-native-select arve-native-select--auto">
          <select id="button-variant" value={variant} onChange={event => { setVariant(event.target.value as 'default' | 'outline'); setActivated(false) }}>
            <option value="default">Default</option>
            <option value="outline">Outline</option>
          </select>
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d={selectChevronPath}/></svg>
        </span>
        <label><input type="checkbox" checked={disabled} onChange={event => { setDisabled(event.target.checked); setActivated(false) }} /> Deaktiviert</label>
      </div>
    </>
  )
}

export async function mountButtonDemo(hostElement: HTMLElement, label: string, initialVariant: 'default' | 'outline') {
  const root = createRoot(hostElement)
  root.render(<ButtonDemo label={label} initialVariant={initialVariant} />)
  return () => root.unmount()
}
