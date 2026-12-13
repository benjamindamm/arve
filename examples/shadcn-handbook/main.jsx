import { createRoot } from 'react-dom/client'
import { useArveExtension } from '../shadcn-examples/src/protocol'
import { forms } from './forms'
import { display } from './display'
import { layers } from './layers'
import { data } from './data'
import { navigation } from './navigation'
const mount = document.querySelector('#live')
const name = mount.dataset.case
const Demo = { ...forms, ...display, ...layers, ...data, ...navigation }[name]
function Example() {
  useArveExtension()
  return (
    <div>
      <Demo name={name} />
    </div>
  )
}
createRoot(mount).render(<Example />)
