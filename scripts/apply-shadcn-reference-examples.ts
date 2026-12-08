import assert from 'node:assert/strict'
import {getPayload, type Payload} from 'payload'
import config from '../src/payload.config'

/**
 * Reference content revision: the shadcn handbook uses the standard shadcn
 * package examples instead of the former Angular/Spartan demos.
 * Dry run by default; pass --apply to write. Run `reference:capture` afterwards.
 */
const apply = process.argv.includes('--apply')
const packageId = 'dev.arve.shadcn-examples'
const packageVersion = '1.0.0'

type ExamplePage = {slug: string; component: string; props: Record<string, unknown>; alternativeTitle: string; alternativeText: string}

/** Per-component label overrides for the four former inline demos. */
const labelProps: Record<string, Record<string, unknown>> = {
  button: {label: 'Rechnung herunterladen'},
  input: {label: 'Projektname', placeholder: 'Projektname'},
  checkbox: {label: 'Projekt-Updates abonnieren'},
  switch: {label: 'Benachrichtigungen'},
}

const replacements: [string, string][] = [
  ['Dieses bedienbare Spartan-Beispiel zeigt nur Default, Outline und disabled.', 'Dieses bedienbare Beispiel zeigt nur Default, Outline und disabled.'],
  ['Die lokale Angular-Demo bietet weiterhin nur Default und Outline; sie prüft diese weiteren Fälle nicht.', 'Das lokale Referenzbeispiel bietet weiterhin nur Default und Outline; es prüft diese weiteren Fälle nicht.'],
  ['React ist die Originalreferenz. Spartan ist die Angular-Referenz desselben Designs. Die lokale Demo behält ihren historischen Contractbezug; sie wird durch die neue Seitenreferenz nicht automatisch auf diesen Stand geprüft.', 'React ist die Originalreferenz und die Grundlage des lokalen Referenzbeispiels. Die lokale Demo behält ihren historischen Contractbezug; sie wird durch die neue Seitenreferenz nicht automatisch auf diesen Stand geprüft.'],
  ['React ist die Originalimplementierung, Spartan die Angular-Referenz desselben Designs.', 'React ist die Originalimplementierung; die lokalen Beispiele folgen der Standard-shadcn-Bibliothek.'],
  ['Die nachfolgenden vier lokalen Spartan-Studien bleiben als redaktionelle Beispiele des bisherigen Quellenstands erhalten.', 'Die nachfolgenden vier lokalen Studien bleiben als redaktionelle Beispiele des bisherigen Quellenstands erhalten.'],
  ['Auf den Komponentenseiten kannst du die vorhandenen Spartan-Demos ausprobieren.', 'Auf den Komponentenseiten kannst du die Referenzbeispiele ausprobieren.'],
  ['Die Spartan-Live-Demos kannst du ausprobieren; sie zeigen die jeweils lokal vorhandenen Funktionen.', 'Die Referenzbeispiele kannst du ausprobieren; sie zeigen die jeweils lokal vorhandenen Funktionen.'],
  ['Arve verwendet shadcn als Referenzimplementierung und Spartan für lokale Webbeispiele.', 'Arve verwendet shadcn als Referenzimplementierung und die Standard-shadcn-Bibliothek für lokale Webbeispiele.'],
  ['Die unveränderten Spartan-Defaults und die unterschiedlichen Radien der importierten Komponenten können davon abweichen.', 'Die Standardwerte der shadcn-Komponenten und die unterschiedlichen Radien der importierten Komponenten können davon abweichen.'],
  ['keine zugesicherten shadcn-/Spartan-Tokens', 'keine zugesicherten shadcn-Tokens'],
  ['In der lokalen Spartan-Demo kannst du ein beschriftetes natives Textfeld bearbeiten und deaktivieren.', 'Im lokalen Referenzbeispiel kannst du ein beschriftetes Textfeld bearbeiten und deaktivieren.'],
  ['Die vorhandene längere Dokumentation wurde mit dem lokalen Spartan-Beispiel abgeglichen.', 'Die vorhandene längere Dokumentation wurde mit dem lokalen Referenzbeispiel abgeglichen.'],
  ['Die vorhandene lokale Spartan-Demo zeigt dagegen eine einzelne Option «Projekt-Updates abonnieren» sowie einen Schalter zum Deaktivieren. Sie bindet weder eine Gruppe noch einen gemischten Zustand oder eine Speicherung an. Ihr Angular-Aufbau ist kein neuer Implementierungsnachweis für den aktuellen React-Contract.', 'Das vorhandene lokale Referenzbeispiel zeigt dagegen eine einzelne Option «Projekt-Updates abonnieren» sowie einen Schalter zum Deaktivieren. Es bindet weder eine Gruppe noch einen gemischten Zustand oder eine Speicherung an. Der Aufbau ist kein neuer Implementierungsnachweis für den aktuellen React-Contract.'],
  ['Die lokale Spartan-Demo ordnet den danebenstehenden span-Text über aria-labelledby zu; sie enthält dafür keine eigene Klickbindung.', 'Das lokale Referenzbeispiel ordnet den danebenstehenden Text über aria-labelledby zu; es enthält dafür keine eigene Klickbindung.'],
  ['Die längere Ausgangsdokumentation und der lokale Spartan-Demoaufbau wurden zum Abgleich gelesen.', 'Die längere Ausgangsdokumentation und der lokale Aufbau des Referenzbeispiels wurden zum Abgleich gelesen.'],
  ['Die lokale Spartan-Demo lässt dich den Schalter umlegen und über «Deaktiviert» sperren.', 'Das lokale Referenzbeispiel lässt dich den Schalter umlegen und über «Deaktiviert» sperren.'],
  ['Die ältere Seite wurde mit der lokalen Spartan-Demo abgeglichen;', 'Die ältere Seite wurde mit dem lokalen Referenzbeispiel abgeglichen;'],
  ['Implementierung Spartan Button: Web-Preview, Paket @spartan-ng/brain 1.9.0.', 'Implementierung shadcn Button: Web-Preview, Standard-shadcn-Bibliothek (React).'],
  ['Der gelesene Webstand ist preview, Paket @spartan-ng/brain 1.9.0.', 'Der gelesene Webstand ist preview, Standard-shadcn-Bibliothek (React).'],
]

function replaceInNode(node: any, counts: Map<string, number>) {
  if (typeof node?.text === 'string') {
    for (const [from, to] of replacements) {
      if (node.text.includes(from)) {
        node.text = node.text.split(from).join(to)
        counts.set(from, (counts.get(from) ?? 0) + 1)
      }
    }
  }
  for (const child of node?.children ?? []) replaceInNode(child, counts)
}

function textNodes(body: any) {
  const nodes: any[] = []
  const walk = (node: any) => {
    if (typeof node?.text === 'string') nodes.push(node)
    for (const child of node?.children ?? []) walk(child)
  }
  walk(body?.root)
  return nodes
}

function insertExampleBlock(content: any[], example: ExamplePage) {
  const withoutPackage = content.filter(block => !(block.blockType === 'extensionExample' && block.packageId === packageId))
  const block = {
    blockType: 'extensionExample',
    packageId,
    packageVersion,
    entryId: example.component,
    propsSchemaVersion: 1,
    props: example.props,
    component: example.component,
    alternativeTitle: example.alternativeTitle,
    alternativeText: example.alternativeText,
  }
  const exampleIndex = withoutPackage.findIndex(block => block.blockName === 'example')
  assert(exampleIndex >= 0, `${example.slug}: example text block missing`)
  withoutPackage.splice(exampleIndex + 1, 0, block)
  return withoutPackage
}

async function savePage(payload: Payload, id: number, content: any[], extra: Record<string, unknown>) {
  if (!apply) return
  await payload.update({
    collection: 'pages',
    id,
    depth: 0,
    draft: false,
    overrideAccess: true,
    data: {content, ...extra, _status: 'published', editorialStatus: 'checked'},
  })
}

const payload = await getPayload({config})
try {
  const system = (await payload.find({collection: 'design-systems', where: {slug: {equals: 'shadcn'}}, limit: 1, depth: 0, overrideAccess: true})).docs[0]
  assert(system, 'shadcn reference system missing')
  const allPages = (await payload.find({collection: 'pages', where: {designSystem: {equals: system.id}}, limit: 500, depth: 0, draft: false, overrideAccess: true, pagination: false})).docs
  const examplePages: ExamplePage[] = allPages.filter(page => page.component).map(page => ({
    slug: page.slug as string,
    component: page.component as string,
    props: labelProps[page.component as string] ?? {},
    alternativeTitle: page.title,
    alternativeText: `Das ${page.title}-Beispiel ist hier nicht verfügbar.`,
  }))
  assert.equal(examplePages.length, 69, 'expected 69 component pages')
  const counts = new Map<string, number>()
  const changed: any[] = []
  const processed = new Map<string, string>()

  for (const page of allPages) {
    let content = structuredClone(page.content ?? [])
    const before = JSON.stringify(content)
    for (const block of content) if (block.blockType === 'text') for (const node of textNodes(block.body)) replaceInNode(node, counts)
    const example = examplePages.find(entry => entry.slug === page.slug)
    if (example) content = insertExampleBlock(content, example)
    if (page.slug === 'shadcn-frameworks') content = content.filter(block => block.blockName !== 'framework-angular')
    processed.set(page.slug, JSON.stringify(content))
    if (JSON.stringify(content) === before && !example) continue
    const extra = example ? {demo: {key: null, label: null, variant: null}} : {}
    try { await savePage(payload, page.id as number, content, extra) } catch (error) { console.error('FAILED PAGE', page.slug, page.id, error); throw error }
    changed.push({slug: page.slug, pageId: page.id, example: example?.component ?? null, removedDemo: example ? Boolean(page.demo) : undefined, blockId: page.slug === 'shadcn-frameworks' ? 'framework-angular' : undefined})
  }

  const buttonPage = allPages.find(page => page.slug === 'shadcn-button')
  assert(buttonPage, 'button page missing')
  const implementation = (await payload.find({collection: 'implementations', where: {and: [{componentPage: {equals: buttonPage.id}}, {name: {equals: 'Spartan Button'}}]}, limit: 1, depth: 0, draft: true, overrideAccess: true})).docs[0]
  if (implementation) {
    if (apply) {
      await payload.update({
        collection: 'implementations',
        id: implementation.id,
        draft: false,
        overrideAccess: true,
        data: {
          name: 'shadcn Button',
          packageName: 'shadcn/ui',
          packageVersion: null,
          verification: {
            ...(implementation.verification ?? {}),
            scope: 'Lokales Referenzbeispiel im Container geprüft: Klick, Tastaturfokus, Deaktivierung und Props über das Paketprotokoll. Mobile Bedienung, assistive Technologien und Contract-Konformität sind offen.',
            evidence: 'examples/shadcn-examples + extension-packages/dev.arve.shadcn-examples/1.0.0',
          },
          _status: 'published',
        },
      })
    }
    changed.push({implementation: implementation.id, renamed: 'Spartan Button', to: 'shadcn Button'})
  }

  // Idempotency: no legacy sentence may remain anywhere, even after a partial earlier run.
  const remaining = [...processed.entries()].flatMap(([slug, text]) =>
    replacements.filter(([from]) => text.includes(from)).map(([from]) => `${slug}: ${from.slice(0, 40)}`),
  )
  assert.equal(remaining.length, 0, 'Legacy text remains: ' + remaining.join(' | '))
  console.log(JSON.stringify({mode: apply ? 'applied' : 'dry-run', changed, replacements: Object.fromEntries(counts)}, null, 1))
} finally {
  await payload.destroy()
}
process.exit(0)
