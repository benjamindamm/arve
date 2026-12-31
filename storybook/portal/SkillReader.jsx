import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import documents from 'virtual:arve-skills'

function address(base, file) {
  const [id, ...parts] = file.split('/')
  return base + '#' + id + (parts[0] === 'SKILL.md' ? '' : '/' + parts.join('/'))
}

export default function SkillReader({ id, part, base }) {
  const main = id + '/SKILL.md'
  const references = Object.keys(documents).filter(file => file.startsWith(id + '/references/'))
  const file = references.find(f => f === id + '/' + part) ?? main
  const current = documents[file]
  return <>
    {references.length > 0 && <label className="skill-docs">Dokument
      <select value={file} onChange={e => location.assign(address(base, e.target.value))}>
        {[main, ...references].map(f => <option key={f} value={f}>
          {f === main ? 'Anleitung' : documents[f].title}
        </option>)}
      </select>
    </label>}
    <Markdown remarkPlugins={[remarkGfm]} components={{
      h1: 'h2', h2: 'h3', h3: 'h4',
      img: ({alt}) => <span>{alt}</span>,
      table: ({children}) => <div className="table-wrap" tabIndex={0}><table>{children}</table></div>,
      a: ({href,children}) => {
        const target = current.links[href]
        if (target) return <a href={address(base, target)}>{children}</a>
        return /^https?:\/\//.test(href) ? <a href={href}>{children}</a> : <span>{children}</span>
      },
    }}>{current.body}</Markdown>
  </>
}
