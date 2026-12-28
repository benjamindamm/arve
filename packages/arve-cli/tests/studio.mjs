// Installed product, actual HTTP service, synthetic users. No project imports.
import {
  appendFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { execFileSync } from 'node:child_process'
import { hash } from 'node:crypto'
import assert from 'node:assert/strict'
import { run } from './registry.mjs'
import { clipath, service, json, save, connection, port, account, token } from './services.mjs'

export async function exercise(archive, dir, { testGit = true, index, extra } = {}) {
  const project = join(dir, 'workspace')
  const privateDir = join(dir, 'operator')
  const settings = join(privateDir, 'settings.json')
  const usersFile = join(privateDir, 'users.json')
  const root = join(privateDir, 'approved'),
    home = join(privateDir, 'private')
  mkdirSync(project)
  mkdirSync(home, { recursive: true, mode: 0o700 })
  save(join(project, 'package.json'), { name: 'atelier', private: true })
  const bin = clipath(project)
  const env = { ARVE_STUDIO_CONFIG: '', GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', CI: '1' }
  const cli = (args, code) => run(project, env, bin, args, code)
  const admin = async (...args) => JSON.parse((await cli(['studio', 'admin', ...args])).out)
  await run(project, env, 'npm', [
    'install',
    '--offline',
    '--no-fund',
    '--no-audit',
    '--ignore-scripts',
    '-D',
    archive,
  ])
  await cli([
    'init',
    '--system',
    'atlas',
    '--title',
    'Atlas',
    '--studio',
    'files',
    '--content',
    'docs/atlas',
    '--profile',
    'starter',
    '--yes',
    '--no-install',
  ])
  assert(!existsSync(join(project, '.git')))
  const configFile = join(project, 'arve.config.ts')
  const source = join(project, 'docs/atlas')
  const app = JSON.parse(readFileSync(configFile, 'utf8').replace(/^export default /, ''))
  const story = 'aktionen-freigabe--bereit'
  const catalog = join(project, 'catalog.json')
  if (index) cpSync(index, catalog)
  else
    save(catalog, {
      entries: { [story]: { type: 'story', id: story, name: 'Bereit', title: 'Aktionen/Freigabe' } },
    })
  const library = {
    ref: 'atlas',
    index: catalog,
    version: '2.1.0',
    url: 'http://localhost:' + (await port()),
    controls: { [story]: { label: ['Jetzt freigeben', 'Weiter'], locked: [true, false] } },
  }
  Object.assign(app.systems[0], {
    storybook: { url: library.url, id: 'ui' },
    library: { index: 'catalog.json', version: library.version, controls: library.controls },
  })
  const saveConfig = () => writeFileSync(configFile, 'export default ' + JSON.stringify(app, null, 2) + '\n')
  if (extra?.configure) await extra.configure({ project, app, privateDir, configFile })
  saveConfig()
  assert.equal((await admin('validate', source)).overviews.length, 10)
  assert.equal((await admin('init', source, root)).pages, 15)
  const keys = { author: token(), reader: token(), publisher: token() }
  save(
    usersFile,
    Object.entries(keys).map(([role, key]) => account(role, key)),
  )
  const number = await port(),
    origin = 'http://127.0.0.1:' + number
  const portalOrigin = 'http://127.0.0.1:' + (await port())
  const system = { id: 'atlas', title: 'Atlas', kind: 'files', root, managed: true, library }
  const config = {
    port: number,
    project: 'atlas',
    home,
    origin,
    usersFile,
    portalOrigin,
    editor: false,
    systems: [system],
  }
  const start = ['studio', '--settings', settings]
  assert.match((await cli(['studio'], 2)).err, /--settings/)
  const credential = await cli(['studio', 'admin', 'key'], 2)
  assert(!credential.out)
  for (const [change, reason] of [
    [{ project: 'other' }, /anderen Projekt/],
    [{ home: join(project, 'private') }, /ausserhalb/],
    [{ home: join(privateDir, 'absent') }, /anlegen/],
    [{ systems: [{ ...system, id: 'missing' }] }, /System/],
    [{ systems: [{ ...system, library: { ...library, url: 'http://127.0.0.1:4521' } }] }, /Hostnamen/],
    [{ systems: [{ ...system, library: { ...library, version: '3.0' } }] }, /Katalog/],
  ]) {
    save(settings, { ...config, ...change })
    assert.match((await cli(start, 2)).err, reason)
  }
  console.log('private configuration, missing storage, publisher targets, hostname and catalog guards OK')
  const page = 'atlas-guide-start'
  let server, view
  const live = async () => {
    save(settings, config)
    server = service(project, bin, start, env)
    await server.ready
    const clients = Object.fromEntries(
      Object.entries(keys).map(([role, key]) => [role, connection(origin, key)]),
    )
    await clients.author.run('list', {}, 401)
    for (const client of Object.values(clients)) await client.login()
    await clients.reader.run('project', { system: 'atlas' }, 403)
    const data = await clients.author.run('list')
    assert(!data.demo)
    assert.equal(data.editor, config.editor)
    return clients
  }
  const halt = async () => {
    if (!server) return
    await server.stop()
    for (const key of Object.values(keys)) assert(!server.log().includes(key))
    server = null
  }
  const marker = 'Sammelfreigabe'
  try {
    let { author } = await live()
    const portal = service(
      project,
      bin,
      ['dev', '--port', new URL(portalOrigin).port, '--settings', settings],
      env,
    )
    try {
      await portal.ready
      assert.match(portal.log(), /atlas · http:\/\/localhost:/)
      assert.equal(
        (
          await fetch(origin + '/api/portal?system=atlas', {
            headers: { origin: portalOrigin, cookie: author.cookie },
          })
        ).status,
        200,
      )
      const html = await (await fetch(origin)).text()
      assert.match(html, /<title>[^<]+ Studio<\/title>/)
      assert(!html.includes('__BRAND_NAME__'))
      if (extra?.connected) await extra.connected({ origin, portalOrigin, config, keys })
    } finally {
      await portal.stop()
    }
    const draftTitle = 'draft-' + token()
    view = await author.run('create', { title: draftTitle, page, system: 'atlas' })
    const hidden = [
      draftTitle,
      view.draft.id,
      'note-' + token(),
      'comment-' + token(),
      'private-' + token() + '.png',
    ]
    await author.act('edit', view, { section: 'notes', text: 'unauthorised' }, 403)
    const picture = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
      'base64',
    )
    mkdirSync(join(view.draft.folder, 'assets'), { recursive: true })
    writeFileSync(join(view.draft.folder, 'assets', hidden[4]), picture)
    appendFileSync(
      join(view.draft.folder, 'guide/start.md'),
      '\n\nFür die ' +
        marker +
        ' zuerst die Auswahl prüfen.\n\n![Bild](../assets/' +
        hidden[4] +
        ' "Team")\n',
    )
    view = await author.act('open', view, { refresh: true })
    assert.equal(view.needed, 1)
    view = await author.act('note', view, { note: hidden[2] })
    view = await author.act('comment', view, { text: hidden[3], section: 'notes' })
    view = await author.act('select', view, {
      key: view.changes.find((c) => c.kind === 'placement').key,
      choice: 'keep',
    })
    const selection = {
      ref: 'atlas',
      storyId: story,
      version: library.version,
      props: { label: 'Jetzt freigeben' },
    }
    for (const wrong of [
      { storyId: 'missing' },
      { version: '8' },
      { props: { label: 'falsch' } },
      { ref: 'other' },
    ])
      await author.act('addStory', view, { ...selection, ...wrong }, 422)
    view = await author.act('addStory', view, selection)
    assert.equal(
      new URL(view.versions.incoming.page.sections.at(-1).data.url).searchParams.get('args'),
      'label:Jetzt freigeben',
    )
    view = await author.act('request', view)
    assert.equal(view.selected.status, 'review')
    await author.act('approve', view, { seen: view.proof }, 403)
    await halt()
    const before = await admin('export', settings, 'atlas', join(privateDir, 'before'))
    assert(!readFileSync(join(privateDir, 'before/guide/start.md'), 'utf8').includes(marker))
    if (extra?.before)
      await extra.before({ project, app, privateDir, config, before, marker, bin, cli, keys, hidden })
    config.editor = true
    const { publisher } = await live()
    view = await publisher.act('open', view, { refresh: true })
    view = await publisher.act('approve', view, { seen: view.proof })
    assert.equal(view.selected.status, 'checked')
    hidden.push(view.selected.approval.id)
    view = await publisher.act('integrate', view)
    assert.equal(view.draft.state, 'integrated')
    await halt()
    const check = await admin('check', settings, 'atlas')
    const output = join(privateDir, 'after')
    const result = await admin('export', settings, 'atlas', output)
    assert.equal(check.stamp, result.stamp)
    assert.equal(hash('sha256', readFileSync(output + '.arve.json')), result.receipt)
    assert.match(readFileSync(join(output, 'guide/start.md'), 'utf8'), /Sammelfreigabe/)
    assert.match(readFileSync(join(output, 'guide/start.yaml'), 'utf8'), /label: Jetzt freigeben/)
    assert(!existsSync(join(project, '.git')))
    assert(!existsSync(join(source, 'guide/start.yaml')))
    assert(!existsSync(join(output, 'assets', hidden[4])))
    console.log(
      'no Git, file review, denied editor + invalid args, separate publisher after restart, integration, check + export OK',
    )
    if (extra?.after)
      await extra.after({ project, app, privateDir, config, result, marker, bin, cli, keys, hidden })
    if (!testGit) return
    const remote = join(dir, 'test.git')
    const repo = join(dir, 'author')
    mkdirSync(repo)
    const git = (...args) =>
      execFileSync('git', ['-c', 'core.hooksPath=/dev/null', ...args], {
        cwd: repo,
        env: { ...env, PATH: process.env.PATH, HOME: dir },
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
      }).trim()
    git('init', '--bare', '-b', 'main', remote)
    git('init', '-b', 'main')
    cpSync(source, join(repo, 'docs/atlas'), { recursive: true })
    git('add', 'docs/atlas')
    git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-m', 'Test data')
    git('push', remote, 'main')
    const original = git('rev-parse', 'HEAD')
    config.home = join(privateDir, 'git')
    mkdirSync(config.home)
    config.systems = [
      {
        id: 'atlas',
        title: 'Atlas',
        kind: 'git',
        remote,
        prefix: 'docs/atlas',
        target: 'main',
        mode: 'proposal',
        library,
      },
    ]
    app.systems[0].studio = 'git'
    saveConfig()
    const users = await live()
    let change = await users.author.run('create', { title: 'Text', system: 'atlas', page })
    change = await users.author.act('edit', change, { section: 'notes', text: 'Vorschlag per Redaktion' })
    change = await users.publisher.act('open', change, { refresh: true })
    change = await users.publisher.act('approve', change, { seen: change.proof })
    change = await users.publisher.act('integrate', change)
    assert.equal(change.draft.state, 'submitted')
    assert.equal(git('--git-dir=' + remote, 'rev-parse', 'main'), original)
    assert.match(
      git('--git-dir=' + remote, 'show', change.draft.proposal.head + ':docs/atlas/guide/start.md'),
      /Vorschlag per Redaktion/,
    )
    assert.equal(git('status', '--porcelain'), '')
    console.log('optional editor + isolated Git proposal, original and working tree unchanged OK')

    // Start with a conflict that an independent checkout proves Git cannot
    // auto-merge, then resolve it through the installed Studio service.
    const file = 'docs/atlas/guide/start.md'
    const identity = ['-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid']
    function submit(branch, text) {
      const path = join(repo, file)
      writeFileSync(path, readFileSync(path, 'utf8').replace('Welche Aufgabe unterstützt diese Seite?', text))
      git(...identity, 'commit', '-am', text)
      git('push', remote, branch)
      return git('rev-parse', 'HEAD')
    }
    git('switch', '-c', 'redaktion')
    const incoming = submit('redaktion', 'Was ist vor dem Absenden zu tun?')
    git('switch', 'main')
    const target = submit('main', 'Wann ist die Eingabe vollständig?')
    assert.throws(() => git(...identity, 'merge', 'redaktion'))
    assert.equal(git('status', '--porcelain'), 'UU ' + file)
    git('merge', '--abort')
    let conflict = await users.author.run('create', {
      title: 'Zwei Fassungen',
      system: 'atlas',
      page,
      input: 'redaktion',
    })
    assert.equal(conflict.open, 1)
    const item = conflict.changes.find((c) => c.conflict)
    assert.equal(item.decision, 'open')
    if (extra?.resolveConflict)
      conflict = await extra.resolveConflict({ origin, conflict, pageId: page, keys })
    else {
      conflict = await users.publisher.act('select', conflict, { key: item.key, choice: 'take' })
      conflict = await users.publisher.act('approve', conflict, { seen: conflict.proof })
      conflict = await users.publisher.act('integrate', conflict)
    }
    assert.equal(conflict.draft.state, 'submitted')
    const merged = git('--git-dir=' + remote, 'show', conflict.draft.proposal.head + ':' + file)
    assert.match(merged, /vor dem Absenden/)
    assert.doesNotMatch(merged, /Eingabe vollständig|<<<<<<<|>>>>>>>/)
    assert.equal(git('--git-dir=' + remote, 'rev-parse', 'main'), target)
    assert.equal(git('--git-dir=' + remote, 'rev-parse', 'redaktion'), incoming)
    assert.equal(git('status', '--porcelain'), '')
    console.log('OK genuine Git UU conflict · proposed result · both original refs intact')
  } finally {
    await halt()
  }
}

if (process.argv[1] === import.meta.filename) {
  const dir = mkdtempSync(join(tmpdir(), 'arve-roles-'))
  try {
    await exercise(resolve(process.argv[2]), dir)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}
