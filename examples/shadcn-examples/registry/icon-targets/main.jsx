import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { Button } from '../../.bound'
import { useArveExtension } from '../../src/protocol'
import '../../src/index.css'
import '../../.bound/layout.css'
import '../site.css'
import './targets.css'

function Pair({ label, size, target }) {
  const [count, setCount] = useState(2)
  return (
    <div className="sample" role="group" aria-label={label}>
      <strong>{label}</strong>
      <div className="dimensions">{target} × {target} px</div>
      <div className="controls">
        <div className="distance" aria-hidden="true">8 px</div>
        <div className="pair">
          {[-1, 1].map((step) => {
            const Icon = step === 1 ? Plus : Minus
            return (
              <Button
                key={step}
                type="button"
                variant="outline"
                size={size}
                style={target === 44 ? { width: 44, height: 44 } : undefined}
                aria-label={step === 1 ? 'Anzahl erhöhen' : 'Anzahl verringern'}
                disabled={step < 0 && count === 0}
                onClick={() => setCount((n) => Math.max(0, n + step))}
              >
                <Icon size={16} aria-hidden="true" />
              </Button>
            )
          })}
        </div>
      </div>
      <output>Anzahl · {count}</output>
    </div>
  )
}

function IconTargets() {
  useArveExtension()
  return (
    <div className="icon-targets">
      <Pair label="Kompakt" size="icon-xs" target={24} />
      <Pair label="Standard" size="icon" target={32} />
      <Pair label="Touch" size="icon" target={44} />
    </div>
  )
}
createRoot(document.getElementById('root')).render(<IconTargets />)
