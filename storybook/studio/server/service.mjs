import { existsSync } from 'node:fs'
import { join } from 'node:path'
import {
  check,
  id,
  digest,
  safeKey,
  directory,
  acquire,
  readJSON,
  writeJSON,
  Snapshots,
  FileAdapter,
  stableTree,
  StudioError,
  revision,
} from './files.mjs'
import { createBook, scaffold, stateOf } from './book.mjs'
import { addStory, comment, decide, describe, editSource, reviewDraft, onPage } from './review.mjs'
import { imageType, picturePath } from '../../scripts/media.mjs'

const has = (user, ...roles) => roles.some((r) => user.roles.includes(r))
const allowed = (user, system) => user.systems.includes('*') || user.systems.includes(system.id)
const person = ({ id, name, roles }) => ({ id, name, roles })
const personal = (user, draft) => user.id + '/' + draft.id
const text = (s, n) => {
  check(typeof s === 'string' && s.trim() && s.length <= n, 'Bitte die Eingabe prüfen.')
  return s.trim()
}
const canWrite = (user, draft) => has(user, 'author', 'agent', 'publisher') && member(user, draft)
const canReview = (user, draft) =>
  member(user, draft) && has(user, 'author', 'reviewer', 'publisher') && !has(user, 'agent')
const canPublish = (user) => has(user, 'publisher') && !has(user, 'agent')
const member = (user, draft) => canPublish(user) || draft.members.includes(user.id)
const active = (draft) => draft.state === 'active'
const menu = {
  active: 'In Arbeit',
  closed: 'Geschlossen',
  integrated: 'Übernommen',
  submitted: 'Externe Prüfung',
  published: 'Veröffentlicht',
}
const initial = () => ({ schema: 1, systems: {}, drafts: {}, proofs: {}, personal: {}, operations: {} })
export const binding = (adapter) =>
  digest(
    adapter.kind === 'git'
      ? [
          adapter.kind,
          adapter.remote,
          adapter.prefix,
          adapter.targetRef,
          adapter.mode,
          adapter.provider?.identity ?? Boolean(adapter.provider),
        ]
      : [adapter.kind, adapter.root, adapter.managed],
  )
const descriptor = (d, who) => ({
  id: d.id,
  title: d.title,
  system: d.system,
  kind: d.kind,
  state: d.state,
  owner: d.owner,
  members: d.members,
  status: active(d) ? d.status : menu[d.state],
  updated: d.updated,
  origin: d.origin,
  pages: d.pages ?? [],
  pending: d.pending ?? 0,
  blocked: d.blocked,
  assigned: d.assigned,
  folder: who && canWrite(who, d) ? d.folder : undefined,
  lastSync: d.lastSync,
  restored: d.restored?.page,
  proposal: d.proposal,
  delivery: d.delivery,
  followUp: d.followUp,
  external: d.external,
})

export class Studio {
  constructor({
    root,
    project,
    systems,
    users,
    editor = false,
    renderer = '1',
    retention = 30,
    shared = false,
    integrations = {},
    reauthorize,
  }) {
    this.root = directory(root)
    this.locks = [acquire(this.root)]
    this.project = safeKey(project)
    this.users = users
    this.reauthorize = reauthorize
    this.shared = shared
    this.editor = editor
    this.renderer = renderer
    this.retention = retention
    this.integrations = integrations
    this.path = join(root, 'state.json')
    this.store = new Snapshots(join(root, 'snapshots'))
    this.books = new Map()
    this.views = new Map()
    this.activeOutputs = new Map()
    this.queue = Promise.resolve()
    this.systems = new Map()
    try {
      this.data = existsSync(this.path) ? readJSON(this.path) : initial()
      check(
        this.data.schema === 1 && (!this.data.project || this.data.project === project),
        'Dieses Projekt passt nicht zum Arbeitsbereich.',
      )
      this.data.project = project
      for (const sys of systems) this.register(sys)
      for (const sys of Object.values(this.data.systems))
        this.register({ ...sys, adapter: this.managed(sys.id) })
      for (const draft of Object.values(this.data.drafts)) {
        const sys = this.systems.get(draft.system)
        if (sys && ['active', 'submitted', 'closed'].includes(draft.state)) {
          check(
            sys.adapter.kind === draft.kind && (!draft.binding || draft.binding === binding(sys.adapter)),
            'Bitte den Adapterwechsel zuerst mit der Übergabe prüfen.',
          )
          draft.binding = binding(sys.adapter)
        }
      }
      this.expire()
      this.save()
    } catch (e) {
      this.close()
      throw e
    }
  }
  close() {
    for (const release of this.locks.splice(0).reverse()) release()
  }
  expire(now = Date.now()) {
    const users = new Map(this.users().map((u) => [u.id, u]))
    let removed = 0
    for (const [key, record] of Object.entries(this.data.personal)) {
      const [owner, id] = key.split('/')
      const who = users.get(owner)
      const draft = this.data.drafts[id]
      if (
        record.until > now &&
        who &&
        draft &&
        member(who, draft) &&
        allowed(who, { id: draft.system }) &&
        has(who, 'author', 'reviewer', 'agent', 'publisher')
      )
        continue
      delete this.data.personal[key]
      removed++
    }
    return removed
  }
  save() {
    writeJSON(this.path, this.data)
  }
  managed(id) {
    return new FileAdapter({ root: join(this.root, 'projects', safeKey(id)), managed: true })
  }
  register(s) {
    safeKey(s.id)
    check(!this.systems.has(s.id), 'Doppelte Systemkennung.')
    if (s.adapter.kind === 'files' && s.adapter.managed) this.locks.push(acquire(s.adapter.root))
    this.systems.set(s.id, { project: this.project, renderer: this.renderer, ...s })
  }
  async addSystem(user, { system, title, profile }) {
    check(has(user, 'admin') && user.systems.includes('*'), 'Projektverwaltung erforderlich.', 403)
    const key = safeKey(system)
    check(!this.systems.has(key), 'Systemkennung ist bereits belegt.', 409)
    const record = { id: key, title: text(title, 70) }
    const files = scaffold(key, record.title, profile)
    createBook(files, record)
    const adapter = this.managed(key)
    adapter.initialize(files)
    this.register({ ...record, adapter })
    this.data.systems[key] = record
    return key
  }
  system(user, key) {
    const sys = this.systems.get(key)
    check(sys && allowed(user, sys), 'Kein Zugriff auf dieses System.', 403)
    return sys
  }
  draft(user, key) {
    const draft = this.data.drafts[safeKey(key)]
    check(
      draft && member(user, draft) && has(user, 'author', 'reviewer', 'publisher', 'agent'),
      'Kein Zugriff auf diese Prüfung.',
      403,
    )
    this.system(user, draft.system)
    return draft
  }
  dashboard(user) {
    const systems = [...this.systems.values()].filter((s) => allowed(user, s))
    const permitted = (d) =>
      systems.some((s) => s.id === d.system) &&
      member(user, d) &&
      has(user, 'author', 'reviewer', 'publisher', 'agent')
    return {
      user: person(user),
      people: this.users()
        .filter(
          (u) =>
            systems.some((s) => allowed(u, s)) &&
            Object.values(this.data.drafts).some((d) => permitted(d) && d.members.includes(u.id)),
        )
        .map(person),
      editor: this.editor,
      shared: this.shared,
      systems: systems.map(({ id, title, adapter, library }) => ({
        id,
        title,
        kind: adapter.kind,
        capabilities: adapter.capabilities,
        inputs: has(user, 'author', 'agent', 'publisher')
          ? adapter.inputs?.map(({ id, title }) => ({ id, title }))
          : undefined,
        library: library?.url,
        deploy: Boolean(this.integrations[id]?.deploy),
      })),
      drafts: Object.values(this.data.drafts)
        .filter(permitted)
        .map((d) => descriptor(d, user))
        .sort((a, b) => b.updated.localeCompare(a.updated)),
    }
  }
  book(system, files) {
    const key = digest([system.id, system.renderer, system.library?.stamp, revision(files)])
    if (!this.books.has(key)) {
      if (this.books.size >= 12) this.books.delete(this.books.keys().next().value)
      this.books.set(key, createBook(files, system))
    }
    return this.books.get(key)
  }
  reload(system) {
    if (!system.reload) return
    let library
    try {
      library = system.reload()
    } catch {
      throw new StudioError('Bibliotheksstand kann derzeit nicht geprüft werden.', 409)
    }
    if (system.library?.stamp !== library.stamp) {
      system.library = library
      this.views.clear()
    }
  }
  async create(user, payload) {
    const system = this.system(user, payload.system)
    const { adapter } = system
    check(has(user, 'author', 'publisher', 'agent'), 'Keine Berechtigung für einen neuen Entwurf.', 403)
    const key = id()
    const draft = {
      id: key,
      title: text(payload.title, 100),
      owner: user.id,
      members: [user.id],
      system: system.id,
      kind: adapter.kind,
      binding: binding(adapter),
      state: 'active',
      version: 1,
      updated: new Date().toISOString(),
      decisions: {},
      requests: {},
      approvals: {},
      edits: {},
      comments: [],
      origin: 'Arbeitskopie',
    }
    if (payload.assign) this.assign(user, draft, payload.assign)
    const target = await adapter.target()
    const initial = this.book(system, target.files)
    if (payload.include === true) {
      check(!payload.input && initial.byId.has(payload.page), 'Seite nicht verfügbar.')
      draft.included = [payload.page]
    }
    draft.target = this.store.put(target.files)
    draft.base = draft.target
    if (adapter.kind === 'files') {
      if (payload.input) {
        const input = adapter.inputs.find((i) => i.id === payload.input)
        check(input, 'Unbekannte Arbeitskopie.')
        draft.input = input.id
        draft.origin = input.title
        const base = input.base ? stableTree(input.base).files : null
        if (base) this.book(system, base)
        draft.base = base ? this.store.put(base) : null
      } else {
        draft.folder = join(this.root, 'work', key)
        adapter.begin(draft, target.files)
      }
    } else {
      this.reauthorize?.(user)
      const start = await adapter.begin(draft, target, payload, () => this.reauthorize?.(user))
      if (start.base) this.book(system, start.base)
      draft.base = start.base ? this.store.put(start.base) : null
    }
    draft.source = draft.target
    this.data.drafts[key] = draft
    await this.refresh(draft, system)
    if (!draft.result) this.summarize(draft, this.review(draft, system))
    return draft
  }
  assign(user, draft, who) {
    const person = this.users().find((u) => u.id === who)
    check(
      person &&
        allowed(person, this.system(user, draft.system)) &&
        has(person, 'reviewer', 'author', 'publisher', 'agent'),
      'Diese Person kann hier nicht mitarbeiten.',
    )
    if (!draft.members.includes(who)) draft.members.push(who)
    draft.assigned = who
  }
  async inputs(draft, system) {
    const { adapter } = system
    if (adapter.kind === 'git') return adapter.read(draft)
    return { target: adapter.target(), source: adapter.source(draft) }
  }
  async verifyOutput(draft, system) {
    const deployment = this.integrations[system.id]?.deploy
    if (!deployment?.isActive) return
    const known = Object.values(this.data.drafts).find(
      (d) =>
        d.state === 'published' &&
        d.system === system.id &&
        d.integrated === draft.target &&
        d.commit === draft.targetRev &&
        d.renderer === system.renderer &&
        d.library === system.library?.stamp &&
        d.binding === draft.binding,
    )
    if (!known) return
    const key = system.id + '/' + draft.target
    if (this.activeOutputs.get(key)?.until > Date.now()) return
    let active = false
    try {
      active = await deployment.isActive(known)
    } catch {}
    this.activeOutputs.set(key, {
      active,
      commit: known.commit,
      library: known.library,
      renderer: known.renderer,
      until: Date.now() + 30000,
    })
  }
  async refresh(draft, system) {
    if (!active(draft)) return
    const state = () =>
      digest([
        draft.target,
        draft.source,
        draft.blocked,
        draft.sourceRev,
        draft.targetRev,
        draft.library,
        draft.renderer,
      ])
    const previous = state()
    const original = { ...draft }
    try {
      this.reload(system)
      const { target, source, external } = await this.inputs(draft, system)
      this.book(system, target.files)
      this.book(system, source.files)
      const a = this.store.put(target.files)
      const b = this.store.put(source.files)
      draft.target = a
      draft.source = b
      draft.sourceRev = source.commit
      draft.targetRev = target.commit
      draft.external = external
      draft.library = system.library?.stamp
      draft.renderer = system.renderer
      await this.verifyOutput(draft, system)
      draft.lastSync = new Date().toISOString()
      delete draft.blocked
      if (previous !== state()) {
        draft.version++
        this.views.delete(draft.id)
        // Validate the possible composition with private edits before replacing the last good preview.
        this.review(draft, system)
      }
    } catch (e) {
      Object.assign(draft, original)
      this.views.delete(draft.id)
      draft.blocked =
        e instanceof StudioError
          ? e.message
          : 'Quelle nicht erreichbar. Der letzte vollständige Stand bleibt erhalten.'
    }
    const current = state()
    if (previous !== current) {
      if (draft.version === original.version) draft.version++
      this.summarize(draft, this.review(draft, system))
      this.save()
    }
  }
  review(draft, system) {
    const cached = this.views.get(draft.id)
    if (cached?.version === draft.version) return cached.view
    const get = (key) => this.book(system, this.store.get(key))
    const target = get(draft.target)
    const source = get(draft.source)
    const base = draft.base ? get(draft.base) : source
    const view = reviewDraft({
      draft,
      system,
      store: this.store,
      base,
      target,
      source,
      proofs: this.data.proofs,
    })
    if (this.views.size >= 6) this.views.delete(this.views.keys().next().value)
    this.views.set(draft.id, { version: draft.version, view })
    return view
  }
  summarize(draft, view) {
    draft.status = view.ready
      ? 'Produktionsbereit'
      : view.errors.length || view.open.length || view.pending.length
        ? 'Zu klären'
        : Object.values(view.statuses).includes('review') || view.complete
          ? 'Im Review'
          : 'Entwurf'
    draft.pending = view.open.length + view.pending.length
    draft.pages = [...new Set([...view.pages, ...view.changes.map((c) => c.page)])]
    draft.updated = new Date().toISOString()
    draft.result = this.store.put(view.candidate)
  }
  targetPublished(draft, system) {
    const entry = this.activeOutputs.get(system.id + '/' + draft.target)
    return Boolean(
      entry?.active &&
        entry.until > Date.now() &&
        entry.commit === draft.targetRev &&
        entry.library === system.library?.stamp &&
        entry.renderer === system.renderer,
    )
  }
  open(user, draft, page) {
    const system = this.system(user, draft.system)
    const review = this.review(draft, system)
    const mine = this.data.personal[personal(user, draft)]
    return {
      ...describe(review, page, draft, mine?.until > Date.now() ? mine.pages : undefined, system),
      targetPublished: this.targetPublished(draft, system),
      draft: descriptor(draft, user),
      access: {
        write: !!draft.base && canWrite(user, draft),
        review: !!draft.base && canReview(user, draft),
        publish: canPublish(user),
      },
      people: this.users()
        .filter((u) => allowed(u, system) && has(u, 'author', 'reviewer', 'publisher', 'agent'))
        .map(person),
    }
  }
  picture(user, payload) {
    const draft = this.draft(user, payload.draft)
    const view = this.review(draft, this.system(user, draft.system))
    check(['target', 'base', 'incoming', 'result'].includes(payload.side), 'Unbekannte Fassung.')
    const book = view[payload.side]
    check(book.stamp === payload.stamp, 'Bild wurde aktualisiert.', 409)
    const data = book.files.get(payload.path)
    check(data && picturePath.test(payload.path), 'Bild nicht verfügbar.', 404)
    return { data, type: imageType(payload.path, data) }
  }
  approvedTarget(system, files) {
    this.reload(system)
    const book = this.book(system, files)
    check(
      !book.issues.size &&
        book.pages.every((p) => !p.editorial || stateOf(book, p.id, system, this.data.proofs) === 'checked'),
      'Es fehlen Freigaben oder Abhängigkeiten im Ziel. Bitte die betroffenen Seiten erneut prüfen.',
      409,
    )
    return book
  }
  async projectView(user, key, page) {
    const system = this.system(user, key)
    check(has(user, 'author', 'publisher', 'reviewer', 'agent'), 'Kein Redaktionszugang.', 403)
    this.reload(system)
    const { files } = await system.adapter.target()
    const book = this.book(system, files)
    const rows = book.model.nav.map((p) => ({ ...p, status: stateOf(book, p.id, system, this.data.proofs) }))
    const selected = book.byId.get(page) ?? book.pages.find((p) => p.role === 'home')
    return { rows, selected, model: book.model, stamp: book.stamp }
  }
  note(user, draft, { page, note, marked, selection }) {
    const key = personal(user, draft)
    check(
      Object.hasOwn(this.review(draft, this.system(user, draft.system)).statuses, page),
      'Seite nicht auffindbar.',
    )
    const record = (this.data.personal[key] ??= { pages: {} })
    record.until = Date.now() + this.retention * 86400000
    const entry = (record.pages[page] ??= {})
    if (note !== undefined) {
      check(typeof note === 'string' && note.length <= 10000, 'Notiz zu lang.')
      entry.note = note
    }
    if (marked !== undefined) entry.marked = Boolean(marked)
    if (selection !== undefined) entry.selection = text(selection, 160)
  }
  scratch(user, draft, system, payload) {
    check(
      active(draft) && canWrite(user, draft) && this.editor,
      'Keine Berechtigung für diese Korrektur.',
      403,
    )
    const { page, section, value, block, stamp } = payload
    const key = personal(user, draft)
    if (payload.clear === true) {
      const current = this.data.personal[key]?.pages[page]
      if (current) delete current.scratch
      return
    }
    const review = this.review(draft, system)
    check(
      review.incoming.byId.get(page)?.sections.some((s) => s.text && (s.name ?? 'intro') === section),
      'Textstelle inzwischen geändert.',
      409,
    )
    check(
      Number.isSafeInteger(block) &&
        block >= 0 &&
        typeof value === 'string' &&
        value.length <= 100000 &&
        /^[a-f0-9]{64}$/.test(stamp),
      'Zwischensicherung ist unvollständig.',
    )
    const record = (this.data.personal[key] ??= { pages: {} })
    record.until = Date.now() + this.retention * 86400000
    const entry = (record.pages[page] ??= {})
    entry.scratch = { section, block, value, stamp, updated: Date.now() }
  }
  async verify(draft, system, view, user) {
    this.reauthorize?.(user)
    const { target, source } = await this.inputs(draft, system)
    this.reload(system)
    check(
      target.stamp === draft.target &&
        source.stamp === draft.source &&
        draft.library === system.library?.stamp &&
        draft.renderer === system.renderer &&
        source.commit === draft.sourceRev &&
        target.commit === draft.targetRev &&
        view.signature === draft.confirmed,
      'Neuere Änderung vorhanden. Bitte erneut prüfen.',
      409,
    )
  }
  async integrate(user, draft, system, review, op) {
    check(review.ready && canPublish(user), 'Vollständige Freigabe erforderlich.', 403)
    check(system.adapter.capabilities.integrate, 'Übernahme für dieses Ziel gesperrt.', 409)
    draft.pendingWrite = {
      op,
      stamp: review.stamp,
      previous: draft.target,
      signature: review.signature,
      by: user.id,
    }
    this.save()
    await this.verify(draft, system, review, user)
    const result = await system.adapter.integrate({
      draft,
      op,
      files: review.candidate,
      target: review.target,
      user,
      verify: () => {
        this.reauthorize?.(user)
        this.reload(system)
        check(
          draft.library === system.library?.stamp,
          'Die Bibliothek wurde geändert. Bitte erneut prüfen.',
          409,
        )
        if (draft.kind === 'files')
          check(system.adapter.source(draft).stamp === draft.source, 'Neue Fassung eingetroffen.', 409)
      },
    })
    check(result.stamp === review.stamp, 'Unbestätigter Übernahmestand.', 409)
    this.finish(draft, result)
    this.save()
  }
  finish(draft, result) {
    draft.followUp = result.followUp
    draft.state = result.status
    draft.proposal = result.proposal
    draft.integrated = result.stamp
    draft.commit = result.commit
    delete draft.pendingWrite
  }
  async recover(draft, system) {
    if (draft.pendingSync) {
      const pending = draft.pendingSync
      const saved = await system.adapter.recoverSync(draft)
      if (saved) {
        draft.version++
        this.summarize(draft, this.review(draft, system))
        this.data.operations[pending.by + '/' + pending.op] = {
          fingerprint: pending.fingerprint,
          draft: draft.id,
          date: Date.now(),
        }
      }
      this.save()
    }
    const pending = draft.pendingWrite
    if (!pending) return
    const result = system.adapter.recover
      ? await system.adapter.recover(draft, pending)
      : await system.adapter.target()
    if (result?.stamp === pending.stamp) this.finish(draft, { status: 'integrated', ...result })
    else {
      check(result?.stamp === pending.previous, 'Unklarer Zielstand. Bitte den Vorgang prüfen lassen.', 409)
      delete draft.pendingWrite
    }
    this.save()
  }
  async change(user, action, payload, draft, system, review) {
    const write = canWrite(user, draft),
      reviewer = canReview(user, draft),
      publish = canPublish(user)
    const { page } = payload
    const ctx = {
      action,
      payload,
      user,
      draft,
      system,
      review,
      proofs: this.data.proofs,
      store: this.store,
      verifyAccess: () => this.reauthorize?.(user),
      prepareSync: (pending) => {
        draft.pendingSync = { ...pending, fingerprint: digest([action, payload]) }
        this.save()
      },
    }
    if (action === 'note') return this.note(user, draft, payload)
    if (action === 'publish') {
      const deployment = this.integrations[system.id]?.deploy
      check(publish && deployment && draft.state === 'integrated', 'Auslieferung nicht möglich.', 403)
      check(
        !draft.followUp,
        'Der Stand hat sich während der Übernahme geändert oder konnte nicht bestätigt werden. Bitte erneut prüfen.',
        409,
      )
      const state = await system.adapter.target()
      check(
        state.stamp === draft.integrated && state.commit === draft.commit,
        'Übernommener Stand wurde inzwischen verändert.',
        409,
      )
      this.approvedTarget(system, state.files)
      this.reauthorize?.(user)
      draft.delivery = await deployment(draft)
      this.activeOutputs.clear()
      if (draft.delivery?.active === draft.integrated) draft.state = 'published'
      return
    }
    if (action === 'checkProposal') {
      check(publish && draft.state === 'submitted', 'Antrag nicht verfügbar.', 403)
      if (draft.proposal.retry) {
        this.reload(system)
        check(
          draft.library === system.library?.stamp && draft.renderer === system.renderer && review.ready,
          'Die Ausgabe hat sich geändert. Bitte eine neue Prüfung beginnen.',
          409,
        )
        draft.proposal = await system.adapter.retry(draft, user, () => this.reauthorize?.(user))
        return
      }
      const update = await system.adapter.status(draft)
      if (['integrated', 'closed'].includes(update.status)) this.finish(draft, update)
      else draft.proposal = update.proposal
      return
    }
    check(active(draft), 'Dieser Entwurf wurde bereits abgeschlossen.', 409)
    check(payload.token === review.token, 'Es gibt einen neueren Stand. Bitte aktualisieren.', 409)
    if (action === 'includePage' || action === 'excludePage') {
      check(
        write && draft.base && review.result.byId.has(page),
        'Seite kann nicht zur Prüfung hinzugefügt werden.',
        403,
      )
      const included = new Set(draft.included)
      if (action === 'includePage') included.add(page)
      else {
        check(included.has(page), 'Die Seite ist bereits durch eine Änderung Teil der Prüfung.')
        included.delete(page)
        delete draft.requests[page]
        delete draft.approvals[page]
      }
      draft.included = [...included]
      delete draft.confirmed
    } else if (action === 'comment') {
      check(reviewer || write, 'Keine Berechtigung.', 403)
      comment(ctx)
    } else if (action === 'resolve') {
      const item = draft.comments.find((c) => c.id === payload.comment && c.task)
      check(item && reviewer, 'Aufgabe kann nicht geschlossen werden.', 403)
      item.resolved = !item.resolved
    } else if (action === 'assign' || action === 'removeMember') {
      check(user.id === draft.owner || publish, 'Keine Berechtigung für die Übergabe.', 403)
      if (action === 'assign') this.assign(user, draft, payload.who)
      else {
        check(payload.who !== draft.owner, 'Ersteller bleibt beteiligt.')
        draft.members = draft.members.filter((w) => w !== payload.who)
        delete this.data.personal[payload.who + '/' + draft.id]
        if (draft.assigned === payload.who) delete draft.assigned
      }
    } else if (action === 'close') {
      check(user.id === draft.owner || publish, 'Keine Berechtigung zum Schliessen.', 403)
      draft.state = 'closed'
    } else if (action === 'select') {
      check(reviewer && draft.base, 'Keine Berechtigung zur Zusammenführung.', 403)
      const selection = review.changes.filter(
        (c) => onPage(c, page) && (!payload.key || c.key === payload.key),
      )
      check(
        selection.length && ['keep', 'take', 'ask', 'reset'].includes(payload.choice),
        'Bitte Änderung auswählen.',
      )
      if (payload.key && selection[0].section && ['text', 'example'].includes(selection[0].kind)) {
        const current = selection[0]
        // A new or removed block and its YAML entry must be selected together.
        if (
          review.changes.some(
            (c) =>
              c.kind === 'text' &&
              c.page === page &&
              c.section === current.section &&
              (c.before === undefined || c.after === undefined),
          )
        ) {
          selection.push(
            ...review.changes.filter(
              (c) => c.page === page && c.section === current.section && c !== current,
            ),
          )
        }
      }
      for (const item of selection) {
        if (payload.choice === 'reset') delete draft.decisions[item.key]
        else draft.decisions[item.key] = payload.choice
      }
      delete draft.confirmed
    } else if (action === 'addStory') {
      check(write && draft.base, 'Keine Berechtigung zum Ergänzen von Beispielen.', 403)
      addStory(ctx)
      delete draft.confirmed
    } else if (['edit', 'image', 'removeEdit', 'keepEdit'].includes(action)) {
      check(
        write && draft.base && (this.editor || ['removeEdit', 'keepEdit'].includes(action)),
        'Editor nicht verfügbar.',
        403,
      )
      editSource(ctx)
      if (action === 'edit') {
        const mine = this.data.personal[personal(user, draft)]?.pages[page]
        if (mine?.scratch?.section === payload.section) delete mine.scratch
      }
      delete draft.confirmed
    } else if (['request', 'clarify', 'approve', 'confirm'].includes(action)) {
      check(
        action === 'request' ? write : action === 'clarify' ? reviewer : publish,
        'Berechtigung für diese Entscheidung fehlt.',
        403,
      )
      decide(ctx)
      if (payload.deploy) {
        check(
          publish &&
            ['approve', 'confirm'].includes(action) &&
            this.integrations[system.id]?.deploy &&
            (system.adapter.managed || system.adapter.capabilities.direct),
          'Gemeinsame Auslieferung nicht eingerichtet.',
          403,
        )
        draft.version++
        const next = this.review(draft, system)
        check(next.ready, 'Bitte zuerst die weiteren Seiten freigeben.')
        this.summarize(draft, next)
        await this.change(user, 'integrate', { ...payload, token: next.token }, draft, system, next)
      }
    } else if (action === 'integrate') {
      if (payload.deploy) check(this.integrations[system.id]?.deploy, 'Auslieferung nicht eingerichtet.')
      await this.integrate(user, draft, system, review, payload.op)
      if (payload.deploy && !draft.followUp && draft.state === 'integrated') {
        await this.change(user, 'publish', payload, draft, system, review)
      }
    } else if (action === 'discardRestore') {
      check(write, 'Keine Berechtigung.', 403)
      delete draft.restored
    } else if (action === 'sync' || action === 'restore') {
      check(write && draft.kind === 'git', 'Diese Funktion steht nicht zur Verfügung.', 403)
      await system.adapter[action](ctx)
    } else throw new StudioError('Unbekannte Aktion.', 404)
  }
  // One serial write queue. Reread authorization after waiting and before irreversible actions.
  dispatch(user, action, payload = {}) {
    const task = this.queue.then(() => this.execute(user, action, payload))
    this.queue = task.catch(() => {})
    return task
  }
  async execute(user, action, payload) {
    this.reauthorize?.(user)
    check(
      this.users().some((u) => u.id === user.id),
      'Sitzung abgelaufen.',
      401,
    )
    if (this.expire()) this.save()
    if (action === 'list') return this.dashboard(user)
    if (action === 'project') return this.projectView(user, payload.system, payload.page)
    if (action === 'scratch' || action === 'position') {
      const draft = this.draft(user, payload.draft)
      const system = this.system(user, draft.system)
      if (action === 'scratch') this.scratch(user, draft, system, payload)
      else {
        const { page, selection } = payload
        check(
          this.review(draft, system).changes.some((c) => onPage(c, page) && c.key === selection),
          'Die Änderung wurde inzwischen aktualisiert.',
          409,
        )
        this.note(user, draft, { page, selection })
      }
      this.save()
      return { saved: true }
    }
    if (action === 'sources') {
      const sys = this.system(user, payload.system)
      check(has(user, 'author', 'publisher', 'agent'), 'Keine Berechtigung.', 403)
      return (await sys.adapter.sources?.()) ?? []
    }
    if (['open', 'poll', 'history', 'search'].includes(action)) {
      const draft = this.draft(user, payload.draft)
      const system = this.system(user, draft.system)
      if (action === 'history')
        return draft.kind === 'git' && draft.sourceRev
          ? ((await system.adapter.history?.(draft, payload.page)) ?? [])
          : []
      if (action === 'search')
        return this.review(draft, system).result.pages.map((p) => ({
          id: p.id,
          title: p.title,
          type: p.type,
          role: p.role,
          chapterRole: p.chapterRole,
          summary: p.summary,
          chapter: p.storyTitle.split('/')[0],
          keywords: p.catalogue?.keywords,
          searchMetadata: p.searchMetadata,
          sections: p.sections.flatMap(({ name, text, data }) => {
            if (text) return [{ name, text }]
            if (!['presentationCard', 'workflowStudy'].includes(data?.type)) return []
            // Expose just the searchable labels of visual entries within this draft.
            return [
              {
                name,
                data: {
                  type: data.type,
                  title: data.title,
                  summary: data.summary,
                  steps: data.steps?.map((step) => ({ title: step.title })),
                },
              },
            ]
          }),
        }))
      await this.recover(draft, system)
      if (payload.refresh || action === 'poll') await this.refresh(draft, system)
      if (
        draft.state === 'submitted' &&
        !draft.proposal.retry &&
        canPublish(user) &&
        (payload.refresh || action === 'poll')
      ) {
        const status = await system.adapter.status(draft)
        if (status.status !== draft.state || digest(status.proposal) !== digest(draft.proposal)) {
          if (['integrated', 'closed'].includes(status.status)) this.finish(draft, status)
          else draft.proposal = status.proposal
          draft.version++
          this.summarize(draft, this.review(draft, system))
          this.save()
        }
      }
      if (action === 'poll')
        return {
          token: this.review(draft, system).token,
          state: draft.state,
          targetPublished: this.targetPublished(draft, system),
        }
      return this.open(user, draft, payload.page)
    }
    check(typeof payload.op === 'string' && /^[a-f0-9-]{36}$/.test(payload.op), 'Vorgangskennung fehlt.')
    const key = user.id + '/' + payload.op
    const prior = this.data.operations[key]
    const fingerprint = digest([action, payload])
    if (prior) {
      check(prior.fingerprint === fingerprint, 'Vorgangskennung bereits vergeben.', 409)
      return prior.draft ? this.open(user, this.draft(user, prior.draft), payload.page) : this.dashboard(user)
    }
    let draft
    try {
      if (action === 'addSystem') await this.addSystem(user, payload)
      else if (action === 'create') draft = await this.create(user, payload)
      else {
        draft = this.draft(user, payload.draft)
        const system = this.system(user, draft.system)
        if (draft.pendingSync) {
          await this.recover(draft, system)
          const receipt = this.data.operations[key]
          if (receipt) {
            check(receipt.fingerprint === fingerprint, 'Vorgangskennung bereits vergeben.', 409)
            return this.open(user, draft, payload.page)
          }
        }
        if (draft.pendingWrite) {
          const recovered = draft.pendingWrite.op === payload.op
          await this.recover(draft, system)
          if (recovered && !active(draft)) return this.open(user, draft, payload.page)
        }
        if (action === 'reopen' && draft.state === 'closed') {
          check(draft.owner === user.id || canPublish(user), 'Fehlende Berechtigung.', 403)
          draft.state = 'active'
          delete draft.proposal
          delete draft.confirmed
          draft.version++
        } else {
          if (action !== 'note') await this.refresh(draft, system)
          this.reauthorize?.(user)
          await this.change(user, action, payload, draft, system, this.review(draft, system))
          if (action !== 'note') draft.version++
        }
        if (action !== 'note') this.summarize(draft, this.review(draft, system))
      }
      this.data.operations[key] = { fingerprint, draft: draft?.id, date: Date.now() }
      this.save()
      return draft ? this.open(user, draft, payload.page) : this.dashboard(user)
    } catch (e) {
      this.data = readJSON(this.path)
      this.views.clear()
      throw e
    }
  }
}
