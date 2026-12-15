import { pageTemplates } from '../page-templates'

export type Change = {
  label: string
  path: string
  before: string
  after: string
  kind: 'Hinzugefügt' | 'Entfernt' | 'Geändert' | 'Verschoben'
  left?: string
  right?: string
}
export type Example = {
  key: string
  name: string
  url: string
  source: string
  state: string
  alternative: string
}
export type Side = {
  href: string
  date: string
  version: string
  examples: Example[]
  media: string[]
  by?: string
}
export type Evidence = { items: string[]; states: string[] }
export type Decision = {
  stamp: string
  status: 'Geprüft' | 'Klären'
  note: string
  date: string
  evidence: Evidence[]
}
export type Row = {
  id: number
  title: string
  system: string
  chapter: string
  path: string
  editorial?: string
  status: string
  areas: string[]
  count: number
  issues: string[]
  checkGroup?: string
  date: string
  decision?: Decision
  stale: boolean
  stamp: string
}
export type Detail = {
  canDecide?: boolean
  editorialNote?: string | null
  row: Row
  published?: Side
  draft?: Side
  changes: Change[]
  edit: string
  release: string
  findings?: import('../../editorial/continuity').Finding[]
}
export const preferenceKey = (id: number) => 'arve-review-' + id
const names: Record<string, string> = {
  title: 'Titel',
  summary: 'Kurzbeschreibung',
  slug: 'URL-Kennung',
  parent: 'Übergeordnete Seite',
  designSystem: 'Design-System',
  system: 'System',
  order: 'Reihenfolge',
  pathMode: 'URL-Aufbau',
  structureRole: 'Strukturrolle',
  chapterRole: 'Kapitelrolle',
  pageType: 'Seitentyp',
  template: 'Abschnitte',
  presentation: 'Darstellung',
  searchMetadata: 'Suchmetadaten',
  component: 'Komponente',
  content: 'Inhalte',
  homeTemplate: 'Startseite',
  externalLinks: 'Quellen',
  editorialNote: 'Redaktionshinweis',
  editorialOwner: 'Verantwortung',
  editorialStatus: 'Redaktionsstatus',
  catalogue: 'Katalog',
  pageSlug: 'Zielseite',
  preview: 'Piktogramm',
  text: 'Text',
  url: 'URL',
  body: 'Inhalt',
  sectionKey: 'Abschnitt',
  blockType: 'Blocktyp',
  image: 'Bild',
  extensionExample: 'Paketbeispiel',
  externalEmbed: 'Externes Beispiel',
  presentationCard: 'Karte',
  spacingRelations: 'Gruppierung',
  spacingInset: 'Innenraum',
  modes: 'Varianten',
  referencePx: 'Bezugsgrösse in px',
  paddingRem: 'Innenabstand in rem',
  itemRem: 'Zwischen Angaben in rem',
  relatedRem: 'Innerhalb einer Angabe in rem',
  topicRem: 'Zwischen Themen in rem',
  outerRem: 'Aussenabstand in rem',
  motionRoles: 'Bewegungsrollen',
  motionDuration: 'Dauervergleich',
  motionCurves: 'Verlaufvergleich',
  samples: 'Proben',
  trigger: 'Auslöser',
  before: 'Vorher',
  after: 'Nachher',
  meaning: 'Bedeutung',
  reduced: 'Ohne Bewegung',
  duration: 'Dauer in ms',
  slowFactor: 'Zeitlupenfaktor',
  startX: 'Kontrollpunkt 1 · x',
  startY: 'Kontrollpunkt 1 · y',
  endX: 'Kontrollpunkt 2 · x',
  endY: 'Kontrollpunkt 2 · y',
  packageId: 'Paket',
  packageVersion: 'Paketversion',
  entryId: 'Eintrag',
  props: 'Parameter',
  alternativeTitle: 'Ersatztitel',
  alternativeText: 'Ersatztext',
  notes: 'Anmerkungen',
  description: 'Beschreibung',
  label: 'Beschriftung',
  authoringSkill: 'Autoren-Skill',
  authoringSkillMode: 'Skill-Zuordnung',
  contract: 'Vertrag',
  contractAssets: 'Vertragsdateien',
  key: 'Kennung',
  version: 'Version',
}
const missing = (v: any) => v == null || v === '' || (Array.isArray(v) && !v.length)
const object = (v: any) => v && typeof v === 'object' && !Array.isArray(v)
function printable(v: any): string {
  if (missing(v)) return ''
  if (Array.isArray(v)) return v.map(printable).join('\n')
  if (!object(v)) return String(v)
  if (Array.isArray(v.root?.children)) return printable(v.root.children)
  if (Array.isArray(v.children))
    return [v.children.map(printable).join(''), v.fields?.url].filter(Boolean).join(' → ')
  if (v.type === 'text' && typeof v.text === 'string') return v.text
  return Object.entries(v)
    .filter(([k, val]) => !['id', 'blockId'].includes(k) && !missing(val))
    .map(([k, val]) => (names[k] ?? k) + ' · ' + printable(val))
    .join('\n')
}
const keyOf = (v: any) => v?.blockId || v?.id
function identities(rows: any[]) {
  const keys = rows.map(keyOf)
  return keys.every(Boolean) && new Set(keys).size === keys.length ? keys : null
}
// Only rows outside a longest common subsequence moved. Insertions do not renumber changes.
function stationary(a: string[], b: string[]) {
  const seq = b.map((k) => a.indexOf(k)),
    best: number[][] = []
  seq.forEach((n, i) => {
    let prev: number[] = []
    for (let j = 0; j < i; j++) if (seq[j] < n && best[j].length > prev.length) prev = best[j]
    best.push([...prev, i])
  })
  return new Set(best.sort((x, y) => y.length - x.length)[0]?.map((i) => b[i]))
}
export function changesBetween(oldPage: any, newPage: any) {
  const result: Change[] = []
  function walk(a: any, b: any, keys: string[], labels: string[], left?: string, right?: string) {
    if (a === b || (missing(a) && missing(b))) return
    const path = keys.join('.'),
      label = labels.join(' → ')
    if (keys[0] === 'template' && keys.length >= 2) {
      const field = pageTemplates.find((t) => t.key === keys[1])?.fields.find((f) => f.key === keys[2])
      if (field || keys[1] === 'notes') left = right = 'section:' + (field?.key ?? 'notes')
    }
    const put = (before: string, after: string, kind: Change['kind']) =>
      result.push({
        label,
        path,
        before,
        after,
        kind,
        left: missing(a) ? undefined : left,
        right: missing(b) ? undefined : right,
      })
    if (
      (Array.isArray(a) || Array.isArray(b)) &&
      (missing(a) || Array.isArray(a)) &&
      (missing(b) || Array.isArray(b))
    ) {
      const x = a || [],
        y = b || [],
        ak = identities(x),
        bk = identities(y)
      if (ak && bk) {
        const same = stationary(
          ak.filter((k) => bk.includes(k)),
          bk.filter((k) => ak.includes(k)),
        )
        for (const k of new Set([...bk, ...ak])) {
          const i = ak.indexOf(k),
            j = bk.indexOf(k),
            u = x[i],
            v = y[j],
            item = v ?? u
          const target = (o: any) => (path === 'content' && o ? 'block:' + keyOf(o) : undefined)
          const title = [
            names[item.blockType] ?? item.blockType,
            item.title ||
              item.entryId ||
              item.label ||
              item.pageSlug ||
              (item.blockType === 'text' && printable(item.body).split('\n')[0]?.slice(0, 55)) ||
              '#' + ((j < 0 ? i : j) + 1),
          ]
            .filter(Boolean)
            .join(' · ')
          const parts = [...labels, title],
            l = target(u) ?? left,
            r = target(v) ?? right
          if (i >= 0 && j >= 0 && !same.has(k))
            result.push({
              label: parts.join(' → '),
              path: path + '.' + k,
              before: 'Platz ' + (i + 1),
              after: 'Platz ' + (j + 1),
              kind: 'Verschoben',
              left: l,
              right: r,
            })
          walk(u, v, [...keys, k], parts, l, r)
        }
        return
      }
      if (JSON.stringify(x) === JSON.stringify(y)) return
      if (keys.at(-1) !== 'children' && (x.some(object) || y.some(object)))
        labels = [...labels, 'Zuordnung unklar']
    }
    if (
      (object(a) && object(b) && !(a.root && b.root)) ||
      !keys.length ||
      (keys[0] === 'template' && (object(a) || object(b)))
    ) {
      for (const k of new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})])) {
        if (
          !keys.length &&
          ['createdAt', 'updatedAt', '_status', 'publication', 'lock', 'deletedAt'].includes(k)
        )
          continue
        if (
          ['id', 'blockId'].includes(k) &&
          (!keys.length || (path.startsWith('content.') && keys.length === 2))
        )
          continue
        const t = keys[0] === 'template' ? pageTemplates.find((t) => t.key === keys[1]) : null
        const name =
          t?.fields.find((f) => f.key === k)?.label ??
          (path === 'template' ? pageTemplates.find((t) => t.key === k)?.label : null) ??
          names[k] ??
          k
        const target =
          !keys.length && ['title', 'summary', 'externalLinks', 'editorialNote', 'editorialOwner'].includes(k)
            ? k
            : undefined
        walk(a?.[k], b?.[k], [...keys, k], [...labels, name], target ?? left, target ?? right)
      }
      return
    }
    let before = printable(a),
      after = printable(b)
    if (before === after) {
      if (JSON.stringify(a) === JSON.stringify(b)) return
      before = JSON.stringify(a, null, 2) ?? ''
      after = JSON.stringify(b, null, 2) ?? ''
    }
    if (labels.at(-1) === 'Zuordnung unklar')
      result.push({
        label: label + ' · Zuordnung unklar',
        path,
        before,
        after,
        kind: 'Geändert',
        left,
        right,
      })
    else put(before, after, missing(a) ? 'Hinzugefügt' : missing(b) ? 'Entfernt' : 'Geändert')
  }
  walk(oldPage ?? {}, newPage, [], [])
  return result.sort((a, b) => Number(b.kind === 'Entfernt') - Number(a.kind === 'Entfernt'))
}
export function compareEvidence(previous: string[], current: string[]) {
  const remaining = current.slice(),
    removed: string[] = []
  for (const item of previous) {
    const i = remaining.indexOf(item)
    if (i < 0) removed.push(item)
    else remaining.splice(i, 1)
  }
  return [...removed.map((item) => '− ' + item), ...remaining.map((item) => '+ ' + item)]
}

export function localDate(value: string, withTime = true) {
  const parts = new Intl.DateTimeFormat('de-CH', {
    timeZone: 'Europe/Zurich',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(value))
  const get = (name: string) => parts.find((p) => p.type === name)?.value
  return (
    [get('day'), get('month'), get('year')].join('.') +
    (withTime ? ' · ' + get('hour') + ':' + get('minute') : '')
  )
}
