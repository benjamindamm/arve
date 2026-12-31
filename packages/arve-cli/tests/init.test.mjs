import { test } from 'node:test'
import assert from 'node:assert/strict'
import { join, dirname, relative } from 'node:path'
import { tmpdir } from 'node:os'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { context, findRoots } from '../src/discovery.mjs'
import { name, version } from '../src/options.mjs'
import { planInit, describe } from '../src/plan.mjs'
import { applyPlan, requireClean } from '../src/transaction.mjs'
import { product } from '../src/paths.mjs'
import { sha } from '../src/resources.mjs'

const values = { system: 'see', title: 'See', content: 'docs/see' }
function write(file, data) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, typeof data === 'string' ? data : JSON.stringify(data))
}
function fixture(t, manifest = {}, local = false) {
  const root = mkdtempSync(join(tmpdir(), 'arve-init-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  write(join(root, 'package.json'), {
    name: 'projekt',
    private: true,
    ...manifest,
    ...(local ? { devDependencies: { [name]: version } } : {}),
  })
  if (local)
    for (const key of ['package.json', 'dist/cli.mjs', 'dist/resources.json'])
      cpSync(join(product, key), join(root, 'node_modules', name, key))
  return root
}

test('Erkennung liest Workspace und Storybook, ohne Hooks oder eine .storybook/main zu laden', (t) => {
  const root = fixture(t, { workspaces: ['libs/*'] })
  write(join(root, 'package-lock.json'), {})
  for (const lib of ['ui', 'web']) {
    write(join(root, 'libs', lib, 'package.json'), { scripts: { preinstall: 'exit 1' } })
    write(join(root, 'libs', lib, '.storybook/main.js'), 'throw Error()')
  }
  const target = join(root, 'libs/ui')
  assert.equal(findRoots(null, root).choices.length, 3)
  assert.equal(findRoots(null, root).stories.length, 2)
  assert.deepEqual(findRoots(target).choices, [target])
  const ctx = context(target)
  assert.equal(ctx.workspace, root)
  assert.equal(ctx.lock, join(root, 'package-lock.json'))
  assert.match(describe(planInit(target, values)), /\.\.\/\.\.\/package-lock/)
  assert(!existsSync(join(target, 'node_modules')))
  for (const signal of ['pnpm-workspace.yaml', '.pnp.cjs', 'yarn.lock', 'bun.lock']) {
    write(join(root, signal), '')
    assert.throws(() => planInit(target, values), /--no-install/)
    rmSync(join(root, signal))
  }
  write(join(root, 'package.json'), { workspaces: ['libs/*'], packageManager: 'custom@1.0.0' })
  assert.throws(() => planInit(target, values), /unbekannt/)
})

test('Widersprüche und Kollisionen führen vor dem ersten Schreiben zum Abbruch', (t) => {
  const root = fixture(t)
  for (const entry of [
    { title: '' },
    { system: 'invalid id' },
    { content: '../outside' },
    { content: 'dist' },
    { 'no-install': true },
    { content: undefined },
    { profile: 'docs' },
    { 'storybook-url': 'http://localhost:5000' },
    { skills: 'maybe' },
    { ref: 'ui' },
    { content: 'node_modules/example' },
  ])
    assert.throws(() => planInit(root, { ...values, ...entry }))
  assert.deepEqual(readdirSync(root), ['package.json'])
  write(join(root, 'docs/see/index.md'), '---\nprivate: DONTSHOW\n---\nX')
  assert.throws(
    () => planInit(root, values),
    (e) => e.message.includes('Handbuch') && !e.message.includes('DONTSHOW'),
  )
  symlinkSync(join(root, 'docs'), join(root, '.agents'))
  assert.throws(() => planInit(root, { ...values, content: 'docs/neu', skills: 'yes' }), /Verknüpfung/)
})

test('Beide Profile, geänderte Skills, vorhandene Quellen und Kommentare bleiben erhalten', async (t) => {
  const root = fixture(t, {}, true)
  const adjusted = join(root, '.agents/skills/arve-icons-handbook/SKILL.md')
  write(adjusted, 'Mein Skill')
  const v = { ...values, skills: 'yes', 'no-install': true }
  const plan = planInit(root, v)
  assert.equal(plan.book.pages.length, 6)
  assert.equal(plan.conflicts.length, 1)
  assert.equal(plan.book.pages.filter((p) => p.role === 'chapter').length, 5)
  assert.equal(plan.writes.filter((w) => w.path.endsWith('/SKILL.md')).length, 16)
  await applyPlan(plan)
  assert.equal(readFileSync(adjusted, 'utf8'), 'Mein Skill')
  assert.deepEqual(readdirSync(dirname(adjusted)), ['SKILL.md'])
  const skills = join(root, '.agents/skills/arve-loading-handbook')
  const proof = JSON.parse(readFileSync(join(skills, '.arve.json')))
  assert.equal(proof.files['SKILL.md'], sha(readFileSync(join(skills, 'SKILL.md'))))
  assert.equal(proof.version, version)
  const builder = join(root, '.agents/skills/arve-design-system-builder')
  const builderProof = JSON.parse(readFileSync(join(builder, '.arve.json')))
  for (const file of ['SKILL.md', 'references/seitenplan.md'])
    assert.equal(builderProof.files[file], sha(readFileSync(join(builder, file))))
  const discovery = join(root, '.agents/skills/arve-design-system-discovery')
  const installed = JSON.parse(readFileSync(join(discovery, '.arve.json')))
  for (const file of ['SKILL.md', 'references/bestandsaufnahme.md'])
    assert.equal(installed.files[file], sha(readFileSync(join(discovery, file))))
  const page = join(root, values.content, 'index.md')
  const text = readFileSync(page, 'utf8') + '\n<!-- Eigene Notiz -->\n'
  write(page, text)
  assert.equal(planInit(root, v).writes.length, 0)
  const config = join(root, 'arve.config.ts')
  write(config, '// Projekt\n' + readFileSync(config, 'utf8'))
  const additional = { ...values, system: 'wald', title: 'Wald', content: 'docs/wald', profile: 'starter' }
  const next = planInit(root, additional)
  assert.equal(next.book.pages.length, 15)
  await applyPlan(next)
  assert.match(readFileSync(config, 'utf8'), /^\/\/ Projekt/)
  assert.equal(readFileSync(page, 'utf8'), text)
  assert.equal(planInit(root, additional).writes.length, 0)
  assert.throws(() => planInit(root, { ...additional, title: 'Neu' }), /schon anders/)
})

test('Fehler bei npm stellt eigene Änderungen wieder her und bewahrt fremde Dateien', async (t) => {
  const root = fixture(t)
  const file = join(root, 'package.json')
  const original = readFileSync(file)
  const plan = planInit(root, values)
  const touching = () => {
    write(file, { ...JSON.parse(original), devDependencies: { [name]: version } })
    throw Error('private')
  }
  await assert.rejects(applyPlan(plan, { install: touching }), /npm install/)
  assert.deepEqual(readFileSync(file), original)
  assert.deepEqual(readdirSync(root), ['package.json'])
  await assert.rejects(
    applyPlan(plan, {
      install: () => {
        write(file, { name: 'externe-aenderung' })
        throw Error()
      },
    }),
    /Manuell abgleichen/,
  )
  assert.equal(JSON.parse(readFileSync(file)).name, 'externe-aenderung')
  assert.throws(() => requireClean(context(root)), /Unvollständige Einrichtung/)
  assert.deepEqual(readFileSync(join(root, '.arve-init/0.original')), original)
})

test('Abbruch nach dem ersten Schreiben, konkurrierende Änderung und Wiederanlauf', async (t) => {
  const root = fixture(t, {}, true)
  const plan = planInit(root, values)
  const failAt = async (label, path) => {
    if (label === 'written') throw Error(path)
  }
  await assert.rejects(applyPlan(plan, { step: failAt }), /zurückgenommen/)
  assert.deepEqual(readdirSync(root), ['node_modules', 'package.json'])
  const change = async (label, path) => {
    if (label === 'written') {
      write(path, 'parallel')
      throw Error()
    }
  }
  await assert.rejects(applyPlan(plan, { step: change }), /Manuell abgleichen/)
  assert.equal(readFileSync(plan.writes[0].path, 'utf8'), 'parallel')
  assert.throws(() => requireClean(plan.ctx), /plan\.json/)
})

test('Neue Datei nach der Vorschau wird weder ersetzt noch gelöscht', async (t) => {
  const root = fixture(t, {}, true)
  const plan = planInit(root, values)
  const file = plan.writes.at(-1).path
  write(file, '// parallel')
  await assert.rejects(applyPlan(plan), /Seit der Vorschau geändert/)
  assert.equal(readFileSync(file, 'utf8'), '// parallel')
  assert(!existsSync(join(root, '.arve-init')))
})
