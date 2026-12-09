type Inline = {text: string; type: 'text'; format?: number; version: 1} | LinkNode
type LinkNode = {type: 'link'; fields: {url: string; newTab: boolean; linkType: 'custom'}; format: ''; indent: 0; version: 1; children: Inline[]; direction: 'ltr'}
type BlockNode = Record<string, unknown>

const text = (value: string, format = 0): Inline => ({text: value, type: 'text', ...(format ? {format} : {}), version: 1})

/** Bold and inline code markers; links keep their explicit URL. */
function inline(source: string): Inline[] {
  const nodes: Inline[] = []
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  let last = 0
  for (const match of source.matchAll(pattern)) {
    if (match.index! > last) nodes.push(text(source.slice(last, match.index)))
    const token = match[0]
    if (token.startsWith('**')) nodes.push(text(token.slice(2, -2), 1))
    else if (token.startsWith('`')) nodes.push(text(token.slice(1, -1), 16))
    else {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)!
      nodes.push({type: 'link', fields: {url: link[2], newTab: false, linkType: 'custom'}, format: '', indent: 0, version: 1, children: inline(link[1]), direction: 'ltr'})
    }
    last = match.index! + token.length
  }
  if (last < source.length) nodes.push(text(source.slice(last)))
  return nodes.length ? nodes : [text('')]
}

const paragraph = (children: Inline[]): BlockNode => ({type: 'paragraph', format: '', indent: 0, version: 1, children, direction: 'ltr'})
const heading = (level: 2 | 3, value: string): BlockNode => ({tag: `h${level}`, type: 'heading', format: '', indent: 0, version: 1, children: inline(value), direction: 'ltr'})
const list = (ordered: boolean, items: string[]): BlockNode => ({
  tag: ordered ? 'ol' : 'ul',
  type: 'list',
  ...(ordered ? {start: 1} : {}),
  format: '',
  indent: 0,
  version: 1,
  children: items.map((item, index) => ({type: 'listitem', value: index + 1, format: '', indent: 0, version: 1, children: inline(item), direction: 'ltr'})),
  direction: 'ltr',
})

/**
 * Small, explicit Markdown subset for the Bootstrap reference content:
 * headings, paragraphs, unordered/ordered lists, bold, inline code and links.
 */
export function markdownToLexical(markdown: string) {
  const children: BlockNode[] = []
  const lines = markdown.trim().split('\n')
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index].trim()
    if (!line) continue
    if (line.startsWith('### ')) { children.push(heading(3, line.slice(4))); continue }
    if (line.startsWith('## ')) { children.push(heading(2, line.slice(3))); continue }
    if (/^[-*] /.test(line)) {
      const items: string[] = []
      while (index < lines.length && /^[-*] /.test(lines[index].trim())) items.push(lines[index++].trim().slice(2))
      index--
      children.push(list(false, items))
      continue
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = []
      while (index < lines.length && /^\d+\. /.test(lines[index].trim())) items.push(lines[index++].trim().replace(/^\d+\.\s+/, ''))
      index--
      children.push(list(true, items))
      continue
    }
    children.push(paragraph(inline(line)))
  }
  return {root: {type: 'root', format: '', indent: 0, version: 1, children, direction: 'ltr'}}
}
