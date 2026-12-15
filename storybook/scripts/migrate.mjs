import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { parseArgs } from 'node:util'
import { convert } from './convert.mjs'
import { repo, system } from './paths.mjs'

const { values } = parseArgs({
  options: {
    snapshot: { type: 'string', default: join(repo, 'scripts/content/handbook-snapshot.json') },
    out: { type: 'string', default: join(system, 'content') },
    write: { type: 'boolean' },
  },
})
const raw = readFileSync(values.snapshot)
const { outputs, redirects, report } = convert(JSON.parse(raw))
if (redirects.length !== 3 || report.length !== 116) {
  throw Error('Abweichender Bestand. Zuerst die Änderungen am Referenzstand prüfen.')
}
console.log(
  'Seiten:',
  report.length,
  'Weiterleitungen:',
  redirects.length,
  'Quellblöcke:',
  report.reduce((sum, p) => sum + p.total, 0),
)
const audit = [
  '# Herkunft der Markdown-Dateien',
  '',
  'Einmalige Übernahme aus dem veröffentlichten shadcn-Bestand.',
  'SHA-256 des Snapshots \u0060' + createHash('sha256').update(raw).digest('hex') + '\u0060.',
  'Weiterleitungen für ' + redirects.join(', ') + ' stehen in navigation.yaml.',
  '',
  'Die letzte Spalte nennt nicht angezeigte Alttexte, deren Abschnitte aus Template-Feldern stammen,',
  'sowie den bisherigen Darstellungsmarker layout-guide. Alle übrigen Blöcke sind in der Quelldatei referenziert.',
  '',
  '| Kennung | Quelle | Blöcke | Ausgelassen |',
  '| --- | --- | ---: | --- |',
  ...report.map(
    (p) =>
      '| ' +
      p.id +
      ' | [' +
      p.file +
      '](' +
      p.file +
      ') | ' +
      p.total +
      ' | ' +
      (p.excluded.join(', ') || '–') +
      ' |',
  ),
]
outputs.set('MIGRATION.md', audit.join('\n') + '\n')
const changed = [...outputs].filter(([key, data]) => {
  const file = join(values.out, key)
  return existsSync(file) && readFileSync(file, 'utf8') !== data
})
if (changed.length) {
  console.log('Abweichende Dateien:', changed.map(([file]) => file).join(', '))
  if (values.write) throw Error('Bestehende Änderungen geschützt. Für den Vergleich ein neues --out wählen.')
}
if (values.write) {
  for (const [key, data] of outputs) {
    const file = join(values.out, key)
    if (existsSync(file)) continue
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, data, { flag: 'wx' })
  }
} else console.log('Nur Vergleich. Keine Dateien geschrieben.')
