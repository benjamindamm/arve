import Link from 'next/link'
import { CopyTextButton } from './copy-text-button'
import { GuidanceDemo } from './guidance-demos'
import { guidanceLink, type GlobalGuidanceEntry, type GuidanceBlock } from './global-guidance'
import { readTemplate } from './page-templates'

function Block({ block }: { block: GuidanceBlock }) {
  switch (block.type) {
    case 'demo':
      return <GuidanceDemo kind={block.kind} />
    case 'links':
      return (
        <ul>
          {block.items.map(([label, target]) => (
            <li key={target}>
              <Link href={guidanceLink(target)}>{label} →</Link>
            </li>
          ))}
        </ul>
      )
    case 'steps':
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      )
    case 'code':
      return (
        <div className="guide-command">
          <pre>
            <code>{block.value}</code>
          </pre>
          <CopyTextButton value={block.value} label="Code kopieren" />
        </div>
      )
    case 'table': {
      const [headers, ...rows] = block.rows
      return (
        <div className="gd-scroll gd-comparison" role="region" aria-label={headers.join(', ')} tabIndex={0}>
          <table>
            <thead>
              <tr>
                {headers.map((x) => (
                  <th key={x} scope="col">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([head, ...cells]) => (
                <tr key={head}>
                  <th scope="row">{head}</th>
                  {cells.map((x, i) => (
                    <td key={i} data-label={headers[i + 1]}>
                      {x}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
  }
}
export function GuidanceContent({ entry }: { entry: GlobalGuidanceEntry }) {
  return readTemplate(entry.pageType, entry.template).map((part) => (
    <section key={part.key} id={part.key} className="gd-section">
      <h2>{part.label}</h2>
      <p>{part.text}</p>
      {entry.blocks?.[part.key]?.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </section>
  ))
}
