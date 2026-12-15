import { createRoot } from 'react-dom/client'
import { useExampleFocus } from './example-focus'
import { useArveExtension } from '../src/protocol'
import './base.css'
import '../.bound/layout.css'
import '../registry/site.css'
import './style.css'

// Each example runs in its own iframe. Only load the group it needs.
const groups = [
  ['patterns', () => import('./patterns').then((m) => m.patterns)],
  ['dataviz', () => import('./dataviz').then((m) => m.dataviz)],
  ['layouts', () => import('./layouts').then((m) => m.layouts)],
  ['foundations', () => import('./foundations').then((m) => m.foundations)],
  [
    'dialog sheet alert-dialog drawer popover context-menu dropdown-menu menubar tooltip hover-card toast',
    () => import('./layers').then((m) => m.layers),
  ],
  [
    'button button-group input checkbox switch field label input-group input-otp native-select select radio-group combobox slider textarea questionnaire',
    () => import('./inputs').then((m) => m.inputs),
  ],
  [
    'breadcrumb carousel command kbd navigation-menu sidebar pagination tabs toggle-group',
    () => import('./navigation').then((m) => m.navigation),
  ],
  ['calendar date-picker table data-table', () => import('./tables').then((m) => m.tables)],
  [
    'chart chart-area chart-bar chart-line chart-pie chart-radar chart-radial chart-tooltip',
    () => import('./charts').then((m) => m.charts),
  ],
  [
    'accordion alert attachment aspect-ratio avatar badge card collapsible code-block empty item progress skeleton spinner trace separator scroll-area bubble marker message message-scroller',
    () => import('./information').then((m) => m.information),
  ],
]
const query = new URLSearchParams(location.search)
const name = query.get('entry')
const group = groups.find(([keys]) => keys.split(' ').includes(name))
if (!group) throw new Error('Unknown entry ' + name)
group[1]().then((entries) => {
  const scenarios = entries[name]
  function Host() {
    useExampleFocus()
    const props = useArveExtension()
    const part = props.part ?? query.get('part') ?? (parent === window ? 'task' : null)
    if (!part) return null
    const Demo = Object.hasOwn(scenarios, part) && scenarios[part]
    if (typeof Demo !== 'function') throw new Error('Missing example ' + name + ' ' + part)
    return (
      <main id="live" className="stack" data-case={name} data-part={part}>
        <Demo name={name} />
      </main>
    )
  }
  createRoot(document.getElementById('root')).render(<Host />)
})
