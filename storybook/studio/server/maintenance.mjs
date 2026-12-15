// Offline administration. None of these operations is reachable through the browser API.
import { existsSync, lstatSync, readdirSync, renameSync, rmSync, statSync, realpathSync } from 'node:fs'
import { join, resolve } from 'node:path'
import {
  check,
  acquire,
  readJSON,
  writeJSON,
  stableTree,
  exportTree,
  id,
  safeKey,
  digest,
  FileAdapter,
  Snapshots,
} from './files.mjs'
import { binding } from './service.mjs'
import { settings, configuration, accounts, inside } from './config.mjs'
import { createBook } from './book.mjs'
import { repo } from '../../scripts/paths.mjs'

const sha = /^[0-9a-f]{64}$/
const empty = (path) => !lstatSync(path, { throwIfNoEntry: false })
const accessible = (user, key) =>
  user &&
  (user.systems.includes('*') || user.systems.includes(key)) &&
  user.roles.some((r) => ['author', 'agent', 'reviewer', 'publisher'].includes(r))
function trees(data) {
  const list = new Set()
  for (const draft of Object.values(data.drafts)) {
    for (const key of [
      draft.base,
      draft.target,
      draft.source,
      draft.result,
      draft.restored?.base,
      draft.restored?.snapshot,
    ])
      if (key) list.add(key)
    for (const edit of Object.values(draft.edits))
      for (const key of Object.values(edit.pictures ?? {})) list.add(key)
  }
  return list
}
function readStore(folder) {
  check(realpathSync(folder) === resolve(folder), 'Verknüpfte Sicherung.')
  for (const name of ['blobs', 'trees']) {
    const dir = join(folder, name)
    check(realpathSync(dir) === resolve(dir), 'Verknüpfte Sicherungsdaten.')
    for (const item of readdirSync(dir, { withFileTypes: true }))
      check(item.isFile() && sha.test(item.name), 'Ungültige Sicherungsdaten.')
  }
  return new Snapshots(folder)
}
function copy(source, target, key) {
  check(sha.test(key) && target.put(source.get(key)) === key, 'Ungültiger Stand in der Sicherung.')
}
function settled(draft) {
  check(!draft.pendingWrite && !draft.pendingSync, 'Unbestätigten Vorgang zuerst in Studio erneut öffnen.')
}
export async function backup(studio, destination) {
  destination = resolve(destination)
  check(
    empty(destination) && !inside(repo, destination) && !inside(studio.root, destination),
    'Sicherung in einem neuen, privaten Ordner ausserhalb des Projekts erstellen.',
  )
  for (const { adapter } of studio.systems.values()) {
    check(
      ![adapter.root, ...(adapter.inputs ?? []).flatMap((i) => [i.root, i.base].filter(Boolean))].some((d) =>
        inside(d, destination),
      ),
      'Sicherung ausserhalb der Inhaltsordner erstellen.',
    )
  }
  const stage = destination + '.pending-' + id()
  const archive = new Snapshots(join(stage, 'snapshots'))
  try {
    if (studio.expire()) studio.save()
    const data = structuredClone(studio.data)
    const targets = {},
      working = {}
    for (const key of trees(data)) copy(studio.store, archive, key)
    for (const [key, { adapter }] of studio.systems) {
      const target = await adapter.target()
      targets[key] = {
        stamp: archive.put(target.files),
        kind: adapter.kind,
        binding: binding(adapter),
        managed: adapter.managed,
      }
    }
    for (const draft of Object.values(data.drafts)) {
      settled(draft)
      const system = studio.systems.get(draft.system)
      check(system, 'Ein Ziel fehlt in der Projektkonfiguration.')
      if (draft.kind === 'files' && draft.folder) {
        // Include unsaved external edits as well as the last complete version.
        check(inside(join(studio.root, 'work'), draft.folder), 'Arbeitskopie ausserhalb der Ablage.')
        working[draft.id] = archive.put(stableTree(draft.folder, { strict: true }).files)
        delete draft.folder
      } else if (draft.input && draft.kind === 'files' && draft.state === 'active') {
        working[draft.id] = archive.put(system.adapter.source(draft).files)
      }
    }
    for (const [key, { adapter }] of studio.systems)
      check(
        (await adapter.target()).stamp === targets[key].stamp,
        'Ziel wurde während der Sicherung geändert.',
        409,
      )
    const contents = { schema: 1, data, targets, working, at: new Date().toISOString() }
    const checksum = digest(contents)
    writeJSON(join(stage, 'backup.json'), { contents, checksum })
    check(empty(destination), 'Sicherungsordner ist inzwischen belegt.')
    renameSync(stage, destination)
    return { checksum, systems: Object.keys(targets).length, drafts: Object.keys(data.drafts).length }
  } finally {
    rmSync(stage, { recursive: true, force: true })
  }
}

// Restore into a NEW workspace. Credentials / sessions never travel with a backup.
// Existing, non-managed input folders and Git remotes are never written to.
export async function restore(folder, raw, expected) {
  const { home, project, systems, usersFile } = configuration.parse(raw)
  check(
    empty(home) && !inside(repo, home) && !inside(folder, home),
    'Eine neue private Ablage ausserhalb des Projekts ist erforderlich.',
  )
  const { contents, checksum } = readJSON(join(folder, 'backup.json'))
  check(
    sha.test(expected) && checksum === expected && digest(contents) === checksum && contents.schema === 1,
    'Die Sicherung passt nicht zur erwarteten Prüfsumme.',
  )
  const { data, targets, working } = contents
  check(data.project === project && data.schema === 1, 'Falsches Projekt in der Sicherung.')
  const archive = readStore(join(folder, 'snapshots'))
  const people = new Map(accounts(usersFile).map((u) => [u.id, u]))
  const plan = [
    ...systems,
    ...Object.values(data.systems).map((s) => ({
      ...s,
      kind: 'files',
      managed: true,
      root: join(home, 'projects', s.id),
    })),
  ]
  check(
    Object.keys(targets).length === plan.length && new Set(plan.map((s) => s.id)).size === plan.length,
    'Bitte alle gesicherten Systeme genau einmal zuordnen.',
  )
  const dests = []
  for (const s of plan) {
    const entry = targets[safeKey(s.id)]
    check(entry && entry.kind === s.kind && entry.managed === s.managed, 'Falsche Systemzuordnung.')
    if (s.kind === 'git') {
      check(
        binding({
          kind: s.kind,
          remote: s.remote,
          prefix: s.prefix + '/',
          targetRef: 'refs/heads/' + s.target,
          mode: s.mode,
          provider: s.provider ? { identity: digest(s.provider.url) } : undefined,
        }) === entry.binding,
        'Das gesicherte Git-Ziel stimmt nicht überein.',
      )
    } else if (s.managed) {
      check(
        empty(s.root) &&
          !inside(repo, s.root) &&
          !inside(folder, s.root) &&
          !inside(s.root, home) &&
          (!inside(home, s.root) || data.systems[s.id]) &&
          !dests.some((dir) => inside(dir, s.root) || inside(s.root, dir)),
        'Nur neue, getrennte Zielordner sind für eine Wiederherstellung zulässig.',
      )
      dests.push(s.root)
    } else
      check(
        stableTree(s.root).stamp === entry.stamp,
        'Externer Ordner stimmt nicht mit der Sicherung überein.',
      )
    archive.get(entry.stamp)
  }
  for (const key of [...trees(data), ...Object.values(working)]) archive.get(key)
  const stage = home + '.pending-' + id()
  const targetsToMove = []
  const store = new Snapshots(join(stage, 'snapshots'))
  try {
    for (const key of trees(data)) copy(archive, store, key)
    for (const sys of plan) {
      if (sys.kind === 'files' && sys.managed) {
        const managed = data.systems[sys.id]
        const temp = managed ? join(stage, 'projects', sys.id) : sys.root + '.pending-' + id()
        if (!managed) targetsToMove.push([temp, sys.root])
        new FileAdapter({ root: temp, managed: true }).initialize(archive.get(targets[sys.id].stamp))
      }
    }
    for (const d of Object.values(data.drafts)) {
      settled(d)
      const key = safeKey(d.id)
      const system = plan.find((s) => s.id === d.system)
      check(system, 'Ein System fehlt in der Sicherung.')
      const active = (who) => accessible(people.get(who), d.system)
      d.members = d.members.filter(active)
      if (!active(d.assigned)) delete d.assigned
      if (d.kind === 'files' && system.kind === 'files') {
        d.binding = binding(new FileAdapter(system))
        if (working[key]) {
          exportTree(join(stage, 'work', key), archive.get(working[key]))
          d.folder = join(home, 'work', key)
          delete d.input
          d.origin = 'Wiederhergestellte Arbeitskopie'
        }
      }
    }
    for (const [key, value] of Object.entries(data.personal)) {
      const [owner, which] = key.split('/')
      const draft = data.drafts[which],
        who = people.get(owner)
      if (
        !draft ||
        !accessible(who, draft.system) ||
        (!draft.members.includes(owner) && !who.roles.includes('publisher')) ||
        !(value.until > Date.now())
      )
        delete data.personal[key]
    }
    writeJSON(join(stage, 'state.json'), data)
    for (const [temp, dir] of targetsToMove) {
      check(empty(dir), 'Ein Ziel wurde zwischenzeitlich belegt.')
      renameSync(temp, dir)
    }
    check(empty(home), 'Die private Ablage wurde zwischenzeitlich belegt.')
    renameSync(stage, home)
    return { project, systems: plan.length, drafts: Object.keys(data.drafts).length }
  } finally {
    rmSync(stage, { recursive: true, force: true })
    for (const [temp] of targetsToMove) rmSync(temp, { recursive: true, force: true })
  }
}

export function cleanup(studio, { apply = false, now = Date.now() } = {}) {
  const cutoff = now - studio.retention * 86400000
  const data = structuredClone(studio.data)
  const paths = []
  const records = { drafts: 0, notes: 0, receipts: 0, snapshots: 0, blobs: 0, releases: 0 }
  for (const [key, d] of Object.entries(data.drafts)) {
    if (!['closed', 'published'].includes(d.state) || !(Date.parse(d.updated) < cutoff)) continue
    settled(d)
    if (d.folder) {
      check(
        inside(join(studio.root, 'work'), d.folder) && resolve(d.folder) !== join(studio.root, 'work'),
        'Ungültige Arbeitskopie.',
      )
      if (existsSync(d.folder)) {
        if (stableTree(d.folder, { strict: true }).stamp !== d.source) continue
        paths.push([d.folder, d.source])
      }
    }
    delete data.drafts[key]
    records.drafts++
  }
  for (const [key, note] of Object.entries(data.personal)) {
    if (data.drafts[key.split('/')[1]] && note.until > now) continue
    delete data.personal[key]
    records.notes++
  }
  for (const [key, op] of Object.entries(data.operations)) {
    if (op.date > cutoff || (op.draft && data.drafts[op.draft])) continue
    delete data.operations[key]
    records.receipts++
  }
  const retained = trees(data)
  const blobs = new Set()
  for (const key of retained) {
    studio.store.get(key)
    for (const value of Object.values(readJSON(join(studio.store.trees, key)))) blobs.add(value)
  }
  for (const [path, wanted, name] of [
    [studio.store.blobs, blobs, 'blobs'],
    [studio.store.trees, retained, 'snapshots'],
  ]) {
    for (const file of readdirSync(path)) {
      if (!sha.test(file) || wanted.has(file)) continue
      const dest = join(path, file)
      if (lstatSync(dest).isFile() && statSync(dest).mtimeMs < cutoff) {
        paths.push([dest])
        records[name]++
      }
    }
  }
  for (const { adapter } of studio.systems.values()) {
    if (!adapter.managed) continue
    const current = adapter.resolve()
    const releases = join(adapter.root, 'releases')
    for (const name of readdirSync(releases)) {
      const dir = join(releases, name)
      if (
        !sha.test(name) ||
        dir === current ||
        !lstatSync(dir).isDirectory() ||
        statSync(dir).mtimeMs >= cutoff
      )
        continue
      if (stableTree(dir, { strict: true }).stamp === name) {
        paths.push([dir, name])
        records.releases++
      }
    }
  }
  if (apply) {
    studio.data = data
    studio.save()
    studio.views.clear()
    studio.books.clear()
    for (const [path, stamp] of paths) {
      if (stamp && stableTree(path, { strict: true }).stamp !== stamp) continue
      rmSync(path, { recursive: Boolean(stamp), force: true })
    }
  }
  return { apply, ...records }
}

// Compare both sets of permissions and content before staging anything. Only the
// final state.json update moves ownership. Source folders and refs stay intact.
export async function transfer(studio, raw, key, { apply = false, actor } = {}) {
  const next = await settings(raw)
  check(
    studio.project === next.project && studio.root === resolve(next.home),
    'Projekt und private Ablage müssen gleich bleiben.',
  )
  const old = studio.systems.get(safeKey(key)),
    dest = next.systems.find((s) => s.id === key)
  check(
    old && dest && old.adapter.kind !== dest.adapter.kind,
    'Bitte genau einen Wechsel zwischen Datei und Git angeben.',
  )
  const list = next.systems.filter((s) => s.id !== key)
  check(
    list.length ===
      Array.from(studio.systems.keys()).filter((id) => !studio.data.systems[id] && id !== key).length &&
      list.every(
        (s) => studio.systems.has(s.id) && binding(studio.systems.get(s.id).adapter) === binding(s.adapter),
      ),
    'Weitere Ziele haben sich geändert.',
  )
  const { adapter } = dest
  dest.project = studio.project
  dest.renderer = studio.renderer
  const people = new Map(studio.users().map((u) => [u.id, u]))
  const after = new Map(next.users().map((u) => [u.id, u]))
  const admin = people.get(actor)
  const allowed = (user) =>
    user?.roles.includes('admin') && (user.systems.includes(key) || user.systems.includes('*'))
  check(allowed(admin) && allowed(after.get(actor)), 'Projektverwaltung erforderlich.', 403)
  const identity = (user) =>
    user && digest([user.id, user.name, [...user.roles].sort(), [...user.systems].sort()])
  check(
    [...new Set([...people.keys(), ...after.keys()])].every(
      (who) => identity(people.get(who)) === identity(after.get(who)),
    ),
    'Identitäten oder Rechte stimmen nicht überein.',
    403,
  )
  const drafts = Object.values(studio.data.drafts).filter((d) => d.system === key)
  check(!drafts.some((d) => d.state === 'submitted'), 'Offenen externen Antrag zuerst klären.')
  const source = await old.adapter.target()
  const target = await adapter.target()
  check(source.stamp === target.stamp, 'Die beiden Originale stimmen nicht überein.')
  createBook(target.files, dest)
  const pending = []
  for (const d of drafts) {
    settled(d)
    if (!['active', 'closed'].includes(d.state)) continue
    check(d.base && !d.blocked && d.target === source.stamp, 'Zuerst Ausgangslage und Stand aktualisieren.')
    check(
      d.members.every((who) => accessible(after.get(who), key)) && accessible(after.get(d.owner), key),
      'Eine Zuordnung oder Berechtigung fehlt.',
      403,
    )
    const actual = await studio.inputs(d, old)
    check(
      actual.source.stamp === d.source &&
        actual.target.stamp === d.target &&
        d.sourceRev === actual.source.commit &&
        d.targetRev === actual.target.commit,
      'Bitte vor der Übergabe die aktuellen Stände einlesen.',
    )
    for (const snapshot of [d.base, d.target, d.source]) createBook(studio.store.get(snapshot), dest)
    const before = studio.review(d, old)
    const copy = structuredClone(d)
    copy.kind = adapter.kind
    copy.binding = binding(adapter)
    copy.version++
    delete copy.confirmed
    for (const field of ['folder', 'branch', 'input', 'baseCommit', 'sourceRev', 'targetRev', 'external'])
      delete copy[field]
    copy.origin =
      adapter.kind === 'files' ? 'Arbeitskopie · ohne Versionsverlauf' : 'Team-Entwurf · Verlauf ab Übergabe'
    pending.push({ copy, files: actual.source.files, stamp: before.incoming.stamp })
  }
  const plan = {
    apply,
    drafts: pending.length,
    from: old.adapter.kind,
    to: adapter.kind,
    history:
      adapter.kind === 'files'
        ? 'Der bisherige Verlauf bleibt in Git. Die Dateiablage führt ihn nicht fort.'
        : 'Die Versionsgeschichte beginnt mit der Übergabe.',
  }
  if (!apply) return plan
  if (adapter.managed) studio.locks.push(acquire(adapter.root))
  const copy = structuredClone(studio.data)
  delete copy.systems[key]
  for (const { copy: d, files, stamp } of pending) {
    if (adapter.kind === 'files') {
      d.folder = join(studio.root, 'work', id())
      exportTree(d.folder, files)
    } else {
      const op = digest(['handover', key, d.id, d.source, target.commit]).slice(0, 32)
      const branch = 'arve/draft-' + d.id + '-' + op.slice(0, 12)
      const ref = 'refs/heads/' + branch
      const commit = await adapter.commit(target.commit, files, op, admin, d)
      const exists = (await adapter.refs()).get(ref)
      if (exists) check(exists === commit, 'Ziel des Entwurfs wurde geändert.')
      else await adapter.send(commit, ref, null)
      d.branch = branch
      d.baseCommit = target.commit
      d.targetRev = target.commit
      d.sourceRev = commit
    }
    const captured = await studio.inputs(d, dest)
    check(
      captured.target.stamp === d.target &&
        captured.source.stamp === d.source &&
        captured.target.commit === d.targetRev &&
        captured.source.commit === d.sourceRev,
      'Übergabe konnte nicht bestätigt werden.',
    )
    studio.views.delete(d.id)
    const reviewed = studio.review(d, dest)
    check(stamp === reviewed.incoming.stamp, 'Ergebnis der Übergabe ist nicht identisch.')
    studio.summarize(d, reviewed)
    copy.drafts[d.id] = d
  }
  const verify = await old.adapter.target()
  const changed = await adapter.target()
  check(
    verify.stamp === source.stamp &&
      changed.stamp === target.stamp &&
      verify.commit === source.commit &&
      changed.commit === target.commit,
    'Ein Original hat sich während der Übergabe geändert.',
  )
  for (const { copy: d } of pending) {
    const previous = studio.data.drafts[d.id]
    const actual = await studio.inputs(previous, old)
    check(
      actual.source.stamp === d.source && actual.source.commit === previous.sourceRev,
      'Entwurf während Übergabe geändert.',
    )
  }
  writeJSON(studio.path, copy)
  studio.data = copy
  studio.systems.set(key, dest)
  studio.views.clear()
  studio.books.clear()
  return plan
}
