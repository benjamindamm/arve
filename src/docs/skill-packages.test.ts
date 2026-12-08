import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {mkdtemp, mkdir, readFile, rm, symlink, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {loadSkillPackage, loadSkillPackagesFromEnv} from './skill-packages'

const hash = (value: string) => createHash('sha256').update(value).digest('hex')
const body = '# Checklist\n\n1. Prüfen.\n'

async function fixture(options: {id?: string; content?: string; path?: string; symlinkTarget?: string} = {}) {
  const root = await mkdtemp(path.join(tmpdir(), 'arve-skill-'))
  const version = path.join(root, 'dev.test.skills', '1.0.0')
  const content = options.content ?? body
  const file = path.join(version, 'skills', 'check', 'SKILL.md')
  await mkdir(path.dirname(file), {recursive: true})
  if (options.symlinkTarget) await symlink(options.symlinkTarget, file)
  else await writeFile(file, content)
  const manifest = {
    formatVersion: 1,
    namespace: 'dev.test.skills',
    version: '1.0.0',
    skills: [{id: options.id ?? 'dev.test.skills.check', title: 'Checkliste', description: 'Prüfschritte', files: [{path: options.path ?? 'skills/check/SKILL.md', sha256: hash(content)}]}],
  }
  await writeFile(path.join(version, 'manifest.json'), JSON.stringify(manifest))
  return {root, version, manifest}
}

test('a valid package is loaded with source, version and pinned files', async () => {
  const {root, version} = await fixture()
  try {
    const entries = await loadSkillPackage(version)
    assert.equal(entries.length, 1)
    assert.equal(entries[0].id, 'dev.test.skills.check')
    assert.equal(entries[0].source, 'package')
    assert.equal(entries[0].version, '1.0.0')
    assert.equal(entries[0].files[0].name, 'skills/check/SKILL.md')
    assert.equal(entries[0].files[0].content, body)
  } finally { await rm(root, {recursive: true, force: true}) }
})

test('hash mismatches, traversal, namespace violations and HTML payloads are rejected', async () => {
  const changed = await fixture()
  try {
    await writeFile(path.join(changed.version, 'skills', 'check', 'SKILL.md'), '# Andere Fassung\n')
    await assert.rejects(() => loadSkillPackage(changed.version), /Hash/)
  } finally { await rm(changed.root, {recursive: true, force: true}) }
  const traversal = await fixture({path: '../SKILL.md'})
  try { await assert.rejects(() => loadSkillPackage(traversal.version), /relativer/) } finally { await rm(traversal.root, {recursive: true, force: true}) }
  const namespace = await fixture({id: 'other.check'})
  try { await assert.rejects(() => loadSkillPackage(namespace.version), /Namespace/) } finally { await rm(namespace.root, {recursive: true, force: true}) }
  const html = await fixture({content: '# X\n\n<script>alert(1)</script>\n'})
  try { await assert.rejects(() => loadSkillPackage(html.version), /ausführbar/) } finally { await rm(html.root, {recursive: true, force: true}) }
})

test('symlinks leaving the package and oversized files are rejected', async () => {
  const outside = await mkdtemp(path.join(tmpdir(), 'arve-outside-'))
  try {
    const secret = path.join(outside, 'secret.md')
    await writeFile(secret, '# Secret\n')
    const linked = await fixture({symlinkTarget: secret})
    try { await assert.rejects(() => loadSkillPackage(linked.version), /ausserhalb/) } finally { await rm(linked.root, {recursive: true, force: true}) }
  } finally { await rm(outside, {recursive: true, force: true}) }
  const big = await mkdtemp(path.join(tmpdir(), 'arve-big-'))
  try {
    const version = path.join(big, 'dev.test.skills', '1.0.0')
    await mkdir(path.join(version, 'skills', 'check'), {recursive: true})
    const content = 'x'.repeat(256 * 1024 + 1)
    await writeFile(path.join(version, 'skills', 'check', 'SKILL.md'), content)
    await writeFile(path.join(version, 'manifest.json'), JSON.stringify({formatVersion: 1, namespace: 'dev.test.skills', version: '1.0.0', skills: [{id: 'dev.test.skills.check', title: 'Check', files: [{path: 'skills/check/SKILL.md', sha256: hash(content)}]}]}))
    await assert.rejects(() => loadSkillPackage(version), /256 KB/)
  } finally { await rm(big, {recursive: true, force: true}) }
})

test('additional package roots are loaded together with the bundled reference', async () => {
  const {root} = await fixture()
  const previous = process.env.ARVE_SKILL_PACKAGES
  process.env.ARVE_SKILL_PACKAGES = root
  try {
    const entries = await loadSkillPackagesFromEnv()
    assert(entries.some(entry => entry.id === 'dev.test.skills.check'))
    assert(entries.some(entry => entry.id === 'dev.arve.reference-skills.handbook-checklist'))
  } finally {
    if (previous === undefined) delete process.env.ARVE_SKILL_PACKAGES
    else process.env.ARVE_SKILL_PACKAGES = previous
    await rm(root, {recursive: true, force: true})
  }
})
