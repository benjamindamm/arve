import { ArrowRight, Columns2, Layers, MessagesSquare, PanelTop, Search, Shapes } from 'lucide-react'
import './manual-directory.css'

const icons = {
  search: Search,
  review: Columns2,
  system: Layers,
  conversation: MessagesSquare,
  example: PanelTop,
  design: Shapes,
}

// Only a complete list of simple local links can become a directory. Leave
// rich Markdown, nested lists and unrelated prose intact.
function entry(node, resolve) {
  if (node.tagName !== 'li' || node.children.length > 2) return
  const [link, note] = node.children
  if (link?.tagName !== 'a' || link.children.length !== 1 || link.children[0].type !== 'text') return
  if (note && (note.type !== 'text' || !note.value.startsWith(' – '))) return
  const href = link.properties.href
  if (link.properties.title) return
  const target = resolve(href)
  if (target) return { target, fragment: href.includes('#') ? href.slice(href.indexOf('#')) : '', title: link.children[0].value, note: note?.value.slice(3) }
}

export function ManualDirectory({ node, children, resolve, pathUrl }) {
  const items = node.children.filter((n) => n.type !== 'text' || n.value.trim()).map((n) => entry(n, resolve))
  if (!items.length || items.some((item) => !item)) return <ul>{children}</ul>
  return (
    <ul className="manual-directory">
      {items.map(({ target, fragment, title, note }, i) => {
        const Icon = icons[target.icon]
        return (
          <li key={i}>
            <a href={pathUrl(target) + fragment}>
              {Icon && <Icon className="topic-symbol" aria-hidden="true" />}
              <span>
                <strong>{title}</strong>
                {note && <small>{note}</small>}
              </span>
              <ArrowRight aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
