import {createRoot} from 'react-dom/client'
import {examples} from './examples'
import {useArveExtension} from './protocol'
import './index.css'

type EntryId = keyof typeof examples

function entryId(): string {
  const fromQuery = new URLSearchParams(location.search).get('entry')
  if (fromQuery) return fromQuery
  const fromPath = location.pathname.match(/\/([a-z0-9-]+)\.html$/)
  return fromPath?.[1] ?? ''
}

const root = createRoot(document.getElementById('root')!)

function ExampleHost() {
  const props = useArveExtension()
  const id = entryId()
  const Example = examples[id as EntryId]
  if (!Example) {
    return <div className="p-6 text-sm">Unbekanntes Beispiel: {id || '(kein Eintrag)'}</div>
  }
  const label = typeof props.label === 'string' ? props.label.slice(0, 120) : ''
  return <div className="p-6"><Example label={label} /></div>
}

root.render(<ExampleHost />)
