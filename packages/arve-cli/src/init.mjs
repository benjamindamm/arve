import { createInterface } from 'node:readline/promises'
import { relative } from 'node:path'
import { context, findRoots, installChoice } from './discovery.mjs'
import { ensure, Fault, name, version } from './options.mjs'
import { describe, planInit, invocation } from './plan.mjs'
import { applyPlan, requireClean } from './transaction.mjs'

function terminal() {
  const io = createInterface({ input: process.stdin, output: process.stdout })
  const quit = new AbortController()
  const close = () => quit.abort()
  io.once('SIGINT', close)
  io.once('close', close)
  const cancel = () => {
    throw new Fault('Abgebrochen. Keine Dateien geändert.', 130)
  }
  async function ask(title, options = [], initial = '') {
    for (;;) {
      console.log('\n' + title)
      options.forEach(([key, label], i) => console.log('  ' + (i + 1) + '  ' + label))
      const index = options.findIndex(([key]) => key === initial)
      const hint = index === -1 ? initial : index + 1
      let answer
      try {
        answer = (await io.question((hint ? '[' + hint + '] ' : '') + '> ', { signal: quit.signal })).trim()
      } catch {
        cancel()
      }
      if (answer === 'q') cancel()
      if (answer === 'z') return null
      if (!answer && initial) return initial
      if (!options.length) return answer
      const chosen = options.find(([key], i) => key === answer || String(i + 1) === answer)
      if (chosen) return chosen[0]
      console.log('Bitte eine der Nummern eingeben.')
    }
  }
  return { ask, cancel, close: () => io.close() }
}

const modeOptions = [
  ['book', 'Handbuch mit Markdown'],
  ['library', 'Eigenes Storybook'],
  ['both', 'Handbuch und Storybook'],
]
const sourceOptions = [
  ['url', 'Laufendes Storybook'],
  ['dir', 'Gebautes Verzeichnis'],
]
function suggestion(title = '') {
  const slug = title
    .toLowerCase()
    .replace(/[äöüß]/g, (c) => ({ ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' })[c])
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  if (!slug) return 'atelier'
  const valid = /^[a-z].+/.test(slug) && !Object.hasOwn(Object.prototype, slug)
  return (valid ? slug : 'team-' + slug).slice(0, 49).replace(/-$/, '')
}
function steps(v) {
  const book = v.mode !== 'library',
    library = v.mode !== 'book'
  return [
    ['mode', 'Was möchtest du einrichten?', modeOptions, 'book'],
    ['title', 'Wie heisst das System in der Navigation?', [], 'Atelier'],
    [
      'system',
      'Stabile Kennung für Links und Dateien\nKleinbuchstaben, Ziffern und Bindestriche',
      [],
      suggestion(v.title),
    ],
    ...(book
      ? [
          [
            'content',
            'Handbuchordner im Projekt\nVorhandene Quellen bleiben erhalten.',
            [],
            'docs/' + v.system,
          ],
          [
            'profile',
            'Nur für neue Handbücher',
            [
              ['empty', 'Fünf leere Kapitel'],
              ['starter', 'Kapitel mit Beispielseiten'],
            ],
            'empty',
          ],
        ]
      : []),
    ...(library
      ? [
          ['source', 'Wo liegt die Bibliothek?', sourceOptions, 'url'],
          ...(v.source === 'dir'
            ? [['storybook-dir', 'Pfad zum fertigen Storybook', [], 'storybook-static']]
            : [['storybook-url', 'Adresse des Storybooks', [], 'http://127.0.0.1:6006']]),
          [
            'ref',
            'Kennung für die Bibliothek\nBleibt in Direktlinks sichtbar.',
            [],
            book ? v.system + '-ui' : v.system,
          ],
          ['start', 'Startseite als Docs-ID\nLeer für den ersten Eintrag, - zum Leeren'],
        ]
      : []),
    [
      'skills',
      'Geprüfte Anleitungen für Agenten\nunter .agents/skills anlegen?',
      [
        ['no', 'Keine Anleitungen kopieren'],
        ['yes', 'Autoren-Skills hinzufügen'],
      ],
      'no',
    ],
    ...(book
      ? [
          [
            'studio',
            'Redaktion vormerken?\nKonten und Ablage später privat einrichten.',
            [
              ['off', 'Nur lesen'],
              ['files', 'Dateien vergleichen und in ein verwaltetes Original übernehmen'],
              ['git', 'Änderungen über Git vorschlagen'],
            ],
            'off',
          ],
        ]
      : []),
  ]
}

function answers(v) {
  const result = { ...v }
  if (v.mode === 'library') for (const key of ['content', 'profile', 'studio']) delete result[key]
  if (v.mode === 'book')
    for (const key of ['storybook-url', 'storybook-dir', 'ref', 'start']) delete result[key]
  else delete result[v.source === 'dir' ? 'storybook-url' : 'storybook-dir']
  delete result.mode
  delete result.source
  return result
}

async function dialog(root, flags, ui) {
  const library = flags['storybook-dir'] || flags['storybook-url']
  const v = {
    ...flags,
    mode: library ? (flags.content ? 'both' : 'library') : 'book',
    source: flags['storybook-dir'] ? 'dir' : 'url',
  }
  const defaults = new Set()
  let i = 0
  for (;;) {
    const fields = steps(v)
    if (i < fields.length) {
      const [key, prompt, list, initial] = fields[i]
      const value = await ui.ask(prompt, list, v[key] ?? initial)
      if (value === null) {
        i = Math.max(0, i - 1)
        continue
      }
      if (key === 'system' && !/^[a-z][a-z0-9-]{1,48}$/.test(value)) {
        console.log('Kennung mit einem Buchstaben beginnen.\n2 bis 49 Zeichen verwenden.')
        continue
      }
      if (value === initial && (!Object.hasOwn(v, key) || defaults.has(key))) defaults.add(key)
      else defaults.delete(key)
      if (key === 'title' && v.title !== value && defaults.has('system')) delete v.system
      if (key === 'system' && v.system !== value) {
        for (const field of ['ref', 'content']) if (defaults.has(field)) delete v[field]
      }
      if (key === 'mode' && v.mode !== value && defaults.has('ref')) delete v.ref
      if (key === 'start' && (!value || value === '-')) delete v[key]
      else v[key] = value
      i++
      continue
    }
    let plan
    try {
      plan = planInit(root, answers(v))
      console.log('\n' + describe(plan))
    } catch (e) {
      if (!(e instanceof Fault)) throw e
      console.error(e.message)
    }
    if (plan) {
      if (flags['dry-run']) return
      const choice = await ui.ask('Soll Arve diese Änderungen anwenden?', [
        ['apply', plan.conflicts.length ? 'Lokale Skills auslassen und anwenden' : 'Anwenden'],
        ['edit', 'Antwort korrigieren'],
        ['cancel', 'Abbrechen'],
      ])
      if (choice === 'apply') return plan
      if (choice === 'cancel') ui.cancel()
      if (choice === null) {
        i = fields.length - 1
        continue
      }
    }
    const field = await ui.ask(
      'Welche Angabe möchtest du ändern?',
      fields.map(([key, prompt]) => [key, prompt.split('\n')[0]]),
    )
    i = Math.max(
      0,
      fields.findIndex(([key]) => key === field),
    )
  }
}

export async function init(values) {
  ensure(!(values.yes && values['dry-run']), '--dry-run und --yes schliessen sich aus.')
  ensure(
    !(values['storybook-dir'] && values['storybook-url']),
    'Entweder --storybook-dir oder --storybook-url wählen.',
  )
  const supplied = Object.keys(values).some((key) => !['root', 'dry-run', 'no-install'].includes(key))
  const interactive =
    process.stdin.isTTY &&
    process.stdout.isTTY &&
    !values['non-interactive'] &&
    !values.yes &&
    !(values['dry-run'] && supplied)
  const { root, choices, stories } = findRoots(values.root)
  ensure(choices.length, 'Ein gültiges Projekt mit package.json wählen.')
  const ui = interactive ? terminal() : null
  let plan
  try {
    if (ui)
      console.log(
        'Arve einrichten · ' +
          name +
          '@' +
          version +
          '\nEnter übernimmt den Vorschlag.\nz zurück · q abbrechen',
      )
    if (ui && stories.length)
      console.log(
        'Gefundene Storybook-Ordner\n' + stories.map((dir) => '  ' + relative(root, dir)).join('\n'),
      )
    let target = root
    if (choices.length > 1) {
      ensure(
        ui,
        'Mehrere Manifeste gefunden. Mit --root wählen · ' +
          choices.map((dir) => relative(root, dir) || '.').join(', '),
      )
      target = await ui.ask(
        'In welchem Projekt installieren?',
        choices.map((dir) => [dir, dir]),
      )
      if (!target) ui.cancel()
    }
    const ctx = context(target)
    requireClean(ctx)
    if (ui) {
      installChoice(ctx, values['no-install'])
      plan = await dialog(target, values, ui)
    } else {
      plan = planInit(target, values)
      ensure(values['dry-run'] || values.yes, 'Ohne Dialog braucht es --dry-run oder --yes.')
      console.log(describe(plan))
      if (values['dry-run']) return
    }
  } finally {
    ui?.close()
  }
  if (!plan) return
  await applyPlan(plan)
  const command = invocation(plan.ctx)
  console.log('Vorschau im gewählten Projekt starten\n  ' + command + ' dev')
  if (plan.selected.studio !== 'off')
    console.log('Private Redaktion einrichten\n  ' + command + ' studio admin --help')
}
