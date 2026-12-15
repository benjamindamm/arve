import { useState } from 'react'
import { useArveExtension } from '@examples/src/protocol'
import { useExampleFocus } from '../.generated/examples/shadcn-examples/handbook/example-focus'

function Embedded() {
  useArveExtension()
  useExampleFocus()
  return null
}

// The native canvas and the embedded example run the same React component.
export function Scenario({ demo: Demo, entry, part, css }) {
  const embedded = new URLSearchParams(location.search).has('handbook')
  // The original app loads CSS before mounting. Scrollers measure the viewport
  // on mount, so rendering before the stylesheet is ready changes their state.
  const [loaded, setLoaded] = useState()
  const ready = loaded === css
  if (loaded === false) throw Error('Beispielstil nicht verfügbar: ' + css)
  return (
    <div id="root">
      <link
        rel="stylesheet"
        key={css}
        href={'./' + css}
        onLoad={() => setLoaded(css)}
        onError={() => setLoaded(false)}
      />
      {ready && (
        <main id="live" className="stack" data-case={entry} data-part={part}>
          <Demo name={entry} />
        </main>
      )}
      {ready && embedded && <Embedded />}
    </div>
  )
}
