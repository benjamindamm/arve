import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { Button } from '../../.bound'
import { useArveExtension } from '../../src/protocol'
import '../../src/index.css'
import '../../.bound/layout.css'
import '../site.css'

function Targets() {
  const { size = 44, iconRem = 1.25, gapRem = 0.5 } = useArveExtension()
  const [value, set] = useState(1)
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        flexWrap: 'wrap',
        padding: '8px 2px',
      }}
    >
      <div
        role="group"
        aria-label="Anzahl ändern"
        style={{ display: 'flex', gap: gapRem + 'rem' }}
      >
        {[-1, 1].map((delta) => {
          const Icon = delta === 1 ? Plus : Minus
          return (
            <Button
              key={delta}
              type="button"
              variant="outline"
              size="icon"
              style={{ width: size, height: size }}
              aria-label={delta === 1 ? 'Anzahl erhöhen' : 'Anzahl verringern'}
              disabled={value === 0 && delta === -1}
              onClick={() => set((v) => Math.max(0, v + delta))}
            >
              <Icon
                aria-hidden="true"
                style={{ width: iconRem + 'rem', height: iconRem + 'rem' }}
              />
            </Button>
          )
        })}
      </div>
      <output aria-live="polite">Anzahl · {value}</output>
    </div>
  )
}
createRoot(document.getElementById('root')).render(<Targets />)
