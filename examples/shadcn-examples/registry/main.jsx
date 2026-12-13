import { createRoot } from 'react-dom/client'
import { useArveExtension } from '../src/protocol'
import comparisons from '../.bound/comparisons.json'
import { forms } from './forms'
import { data } from './data'
import { display } from './display'
import { layers } from './layers'
import { navigation } from './navigation'
import '../src/index.css'
import '../.bound/layout.css'
import '../.bound/comparison.css'
import './site.css'
const name = new URLSearchParams(location.search).get('entry') ?? 'button'
const catalog = { ...forms, ...data, ...display, ...layers, ...navigation }
const Example = Object.hasOwn(catalog, name) ? catalog[name] : null
function Host() {
  useArveExtension()
  if (!Example) throw Error('Unknown entry ' + name)
  return (
    <>
      <section id="live" data-case={name}>
        <div className="stack">
          <Example name={name} />
        </div>
      </section>
      <section
        aria-label="Statische Referenzvergleiche"
        dangerouslySetInnerHTML={{ __html: comparisons[name] }}
      />
    </>
  )
}
createRoot(document.getElementById('root')).render(<Host />)
