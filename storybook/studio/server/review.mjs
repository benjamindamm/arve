import { posix } from 'node:path'
import { validateSize, check, digest, hash, id, revision, StudioError } from './files.mjs'
import { createBook, changedPages, pageProof, stateOf, validApproval } from './book.mjs'
import { merge, changeText, setEditorial, validateTransitions, appendStory } from './merge.mjs'
import { imageType, picturePath } from '../../scripts/media.mjs'
import { storyURL } from '../../scripts/view-model.mjs'

export const onPage = (change, page) => change.page === page || change.affected?.includes(page)
export const sectionKey = (page, section) => JSON.stringify([page, section])
const previewText = (text) => text?.slice(0, 5000)
const safeText = (s, max) => {
  check(typeof s === 'string' && s.trim() && s.length <= max, 'Bitte die Eingabe prüfen.')
  return s.trim()
}
function overlays(source, draft, store, system) {
  const edits = Object.values(draft.edits)
  if (!edits.length) return { incoming: source, stale: [] }
  const files = new Map(source.files)
  const stale = []
  for (const edit of edits) {
    const p = source.byId.get(edit.page)
    if (edit.story) {
      if (!p || p.sections.some((s) => s.name === edit.section)) {
        stale.push({ ...edit, text: edit.story.title })
        continue
      }
      appendStory(files, p, edit.section, edit.story)
      continue
    }
    const now = p?.sections.find((s) => (s.name ?? 'intro') === edit.section)?.text
    if (now === edit.text) continue
    if (!now || hash(now) !== edit.original) {
      stale.push({ ...edit, now })
      continue
    }
    files.set(p.file, changeText(files.get(p.file), edit.section, edit.text))
    for (const [name, blob] of Object.entries(edit.pictures ?? {})) {
      const bytes = store.get(blob).get(name)
      check(!files.has(name) || files.get(name).equals(bytes), 'Bildname bereits vergeben.')
      files.set(name, bytes)
    }
  }
  return { incoming: createBook(files, system), stale }
}

export function editSource({ action, payload, draft, review, store }) {
  const { page, section } = payload
  const key = sectionKey(page, section)
  const original = review.source.byId.get(page)
  const current = review.incoming.byId.get(page)
  const find = (p) => p?.sections.find((s) => (s.name ?? 'intro') === section && s.text)?.text
  const text = find(current)
  const previous = draft.edits[key]
  if (action === 'removeEdit') {
    check(previous, 'Keine Korrektur vorhanden.')
    delete draft.edits[key]
    return
  }
  check(text && find(original), 'Diesen Bereich bitte im externen Werkzeug ändern.')
  if (action === 'keepEdit') {
    check(
      previous && review.stale.some((i) => i.page === page && i.section === section),
      'Die Auswahl ist nicht mehr aktuell.',
      409,
    )
    previous.original = hash(find(original))
    return
  }
  check(
    !review.stale.some((i) => i.page === page && i.section === section),
    'Bitte zuerst beide Fassungen vergleichen.',
    409,
  )
  const pictures = { ...previous?.pictures }
  let next
  if (action === 'edit') {
    next = safeText(payload.text, 100000).replaceAll('\r\n', '\n')
    check(!/<!--\s*(?:section|text|block)\b|^---$/m.test(next), 'Strukturänderungen bitte extern vornehmen.')
  } else {
    const existing = current.images?.[payload.index]
    if (payload.index !== undefined)
      check(existing?.section === section, 'Bildzuordnung ist nicht mehr aktuell.', 409)
    let tag = ''
    if (!payload.detach) {
      const alt = payload.decorative === true ? '' : safeText(payload.alt, 300)
      const source = safeText(payload.credit, 250)
      check(
        payload.rights === true && !/[\[\]\r\n<>\\]/.test(alt) && !/["\n\r<>\\]/.test(source),
        'Bitte Bildrechte bestätigen und Beschreibung prüfen.',
      )
      let name = payload.path
      if (payload.upload) {
        check(typeof payload.upload === 'string' && typeof payload.name === 'string', 'Datei fehlt.')
        const data = Buffer.from(payload.upload, 'base64')
        const slug = posix
          .basename(payload.name)
          .replace(/[^\w.-]/g, '-')
          .slice(-100)
        name = 'assets/' + hash(data).slice(0, 16) + '-' + slug
        try {
          imageType(name, data)
        } catch {
          throw new StudioError(
            'Die Bilddatei ist ungültig oder zu gross. Bitte PNG, JPEG oder WebP bis 5 MB verwenden.',
          )
        }
        pictures[name] = store.put(new Map([[name, data]]))
      } else check(picturePath.test(name) && review.incoming.files.has(name), 'Bild nicht verfügbar.')
      tag = '![' + alt + '](' + posix.relative(posix.dirname(current.file), name) + ' "' + source + '")'
    }
    if (payload.detach) check(existing, 'Kein Bild zum Lösen ausgewählt.')
    next = existing
      ? (text.slice(0, existing.offset) + tag + text.slice(existing.offset + existing.raw.length)).trim()
      : text + '\n\n' + tag
  }
  if (next === find(original)) delete draft.edits[key]
  else {
    for (const name in pictures) if (!next.includes(posix.basename(name))) delete pictures[name]
    draft.edits[key] = { page, section, original: hash(find(original)), text: next, pictures }
  }
}
export function addStory({ payload, system, review, draft }) {
  const { page, ref, version, storyId, props = {} } = payload
  const library = system.library
  check(
    library && ref === library.ref && version === library.version && storyURL(library, storyId, props),
    'Diese Story oder ihre Einstellungen sind nicht verfügbar.',
  )
  const story = library.stories.find((s) => s.id === storyId)
  check(review.incoming.byId.has(page), 'Seite nicht verfügbar.')
  const section = 'story-' + id()
  draft.edits[sectionKey(page, section)] = {
    page,
    section,
    story: {
      type: 'story',
      title: story.name,
      ref,
      version,
      storyId,
      props,
    },
  }
}

export function reviewDraft({ draft, system, store, base, source, target, proofs }) {
  const restored = draft.restored
  const restoredSource =
    restored && draft.source === restored.base ? createBook(store.get(restored.snapshot), system) : source
  const { incoming, stale } = overlays(restoredSource, draft, store, system)
  const combined = merge([base, target, incoming], draft.decisions)
  const { changes, parallel } = combined
  const open = changes.filter((c) => c.decision === 'open' || c.decision === 'ask')
  const errors = [...combined.errors]
  if (restored && restored.base !== draft.source)
    errors.push('Die Vorlage zur Wiederherstellung ist veraltet. Bitte erneut auswählen.')
  let result
  // Never substitute an older good candidate for the one being approved.
  try {
    result = createBook(combined.files, system)
    validateTransitions(target, result)
  } catch (e) {
    if (!(e instanceof StudioError)) throw e
    errors.push(e.message)
    result = target
  }
  const changed = changedPages(target, result)
  const pages = new Set(changed)
  for (const c of changes) {
    if (c.decision === 'keep' || c.decision === 'ask' || c.decision === 'open') continue
    for (const p of c.affected?.length ? c.affected : [c.page]) pages.add(p)
  }
  // A changed renderer or an initial review can require a fresh decision without rewriting the text.
  for (const page of draft.included ?? []) if (result.byId.has(page)) pages.add(page)
  const pending = draft.comments.filter((c) => c.task && !c.resolved)
  const approvals = {}
  const statuses = {}
  const fingerprint = (page) => pageProof(result, page, target)
  const candidate = new Map(result.files)
  const list = new Set([...result.byId.keys(), ...target.byId.keys(), ...incoming.byId.keys()])
  for (const page of list) {
    const proof = proofs[draft.approvals[page]]
    const active = pages.has(page)
    const waiting =
      pending.some((c) => c.page === page) ||
      changes.some((c) => onPage(c, page) && ['ask', 'open'].includes(c.decision))
    const valid =
      active &&
      !waiting &&
      !errors.length &&
      validApproval(proof, system, page, fingerprint(page), draft.approvals[page])
    if (valid) approvals[page] = proof
    let status = stateOf(result, page, system, proofs)
    if (active) {
      const requested = draft.requests[page]
      const current = requested?.fingerprint === fingerprint(page)
      status = valid
        ? 'checked'
        : waiting
          ? 'clarify'
          : current
            ? requested.status
            : result.byId.get(page)?.editorial?.status === 'review'
              ? 'review'
              : 'draft'
      const file = result.byId.get(page)?.file
      if (file)
        candidate.set(
          file,
          setEditorial(candidate.get(file), valid ? { status, approval: proof.id } : { status }),
        )
      for (const issue of result.issues.get(page) ?? [])
        errors.push((result.byId.get(page)?.title ?? page) + ' · ' + issue)
    } else if (waiting) status = 'clarify'
    statuses[page] = status
  }
  validateSize(candidate)
  for (const issue of stale) errors.push('Externe Änderung an einer Korrektur · ' + issue.section)
  if (!draft.base) errors.push('Die gemeinsame Ausgangsfassung fehlt. Es ist nur eine Leseansicht möglich.')
  if (draft.blocked) errors.push(draft.blocked)
  const signature = digest([
    base.stamp,
    source.stamp,
    target.stamp,
    draft.sourceRev,
    draft.targetRev,
    incoming.stamp,
    combined.stamp,
    changes.map((c) => [c.key, c.decision]),
    [...pages].map((p) => [p, fingerprint(p)]),
  ])
  const complete =
    pages.size > 0 &&
    !errors.length &&
    !open.length &&
    !pending.length &&
    Object.keys(approvals).length === pages.size
  const ready = complete && draft.confirmed === signature
  const stamp = revision(candidate)
  const originals = Object.fromEntries(target.pages.map((p) => [p.id, stateOf(target, p.id, system, proofs)]))
  const proposals = Object.fromEntries(
    incoming.pages.map((p) => {
      const matches = incoming.fingerprints.get(p.id) === result.fingerprints.get(p.id)
      const known = stateOf(incoming, p.id, system, proofs)
      return [
        p.id,
        matches && draft.base
          ? statuses[p.id]
          : known === 'unassigned' && incoming.fingerprints.get(p.id) !== target.fingerprints.get(p.id)
            ? 'draft'
            : known,
      ]
    }),
  )
  const baseline = Object.fromEntries(base.pages.map((p) => [p.id, stateOf(base, p.id, system, proofs)]))
  return {
    base,
    source,
    target,
    result,
    incoming,
    changes,
    parallel,
    open,
    pending,
    approvals,
    statuses,
    originals,
    proposals,
    baseline,
    pages,
    candidate,
    stamp,
    signature,
    errors: [...new Set(errors)],
    fingerprint,
    ready,
    complete,
    stale,
    token: digest([signature, stamp, draft.version, draft.state, errors]),
  }
}

export function decide({ action, user, payload, draft, system, review, proofs }) {
  const { page } = payload
  const now = new Date().toISOString()
  check(!review.errors.length, review.errors[0])
  if (action === 'confirm') {
    check(review.complete, 'Es fehlen Freigaben oder offene Fragen.')
    draft.confirmed = review.signature
    return
  }
  check(review.pages.has(page), 'Diese Seite hat keine ausgewählten Änderungen.')
  const fingerprint = review.fingerprint(page)
  delete draft.approvals[page]
  if (action === 'request' || action === 'clarify') {
    draft.requests[page] = {
      fingerprint,
      status: action === 'request' ? 'review' : 'clarify',
      author: user.id,
      date: now,
    }
    if (action === 'clarify') comment({ user, payload: { ...payload, task: true }, draft, review })
    return
  }
  check(!review.open.length && !review.pending.length, 'Offene Fragen bitte zuerst klären.')
  check(payload.seen === fingerprint, 'Bitte zuerst die aktuelle Ausgabe prüfen.', 409)
  const key = 'apr_' + id()
  proofs[key] = {
    id: key,
    project: system.project,
    system: system.id,
    page,
    fingerprint,
    user: user.id,
    date: now,
    role: 'publisher',
    scope: review.signature,
    deleted: !review.result.byId.has(page),
  }
  draft.approvals[page] = key
  draft.confirmed = review.signature
}

export function comment({ user, payload, draft, review }) {
  const { page, section, parent, assignee } = payload
  check(Object.hasOwn(review.statuses, page), 'Seite nicht verfügbar.')
  if (parent)
    check(
      draft.comments.some((c) => c.id === parent && c.page === page),
      'Rückfrage fehlt.',
    )
  if (section)
    check(
      [review.result, review.incoming, review.target].some((book) =>
        book.byId.get(page)?.sections.some((s) => (s.name ?? 'intro') === section),
      ),
      'Abschnitt fehlt.',
    )
  if (assignee) check(draft.members.includes(assignee), 'Person gehört nicht zu dieser Prüfung.')
  draft.comments.push({
    id: id(),
    user: user.id,
    text: safeText(payload.text, 4000),
    page,
    section,
    parent,
    assignee,
    date: new Date().toISOString(),
    task: payload.task === true,
    agent: user.roles.includes('agent'),
    fingerprint: review.fingerprint(page),
  })
}

export function describe(review, page, draft, mine, system) {
  const { base, target, incoming, result, statuses, approvals, pages, signature } = review
  const rows = Object.entries(statuses)
    .map(([id, status]) => {
      const p = result.byId.get(id) ?? incoming.byId.get(id) ?? target.byId.get(id)
      return {
        id,
        status,
        original: review.originals[id],
        proposed: review.proposals[id],
        baseline: review.baseline[id],
        title: p.title,
        role: p.role,
        type: p.type,
        chapter: p.storyTitle.split('/')[0],
        order: p.order,
        parent: p.parent,
        docsId: p.docsId,
        required: pages.has(id),
        included: draft.included?.includes(id) ?? false,
        approval: approvals[id],
        deleted: !result.byId.has(id),
        changes: review.changes.filter((c) => onPage(c, id)).length,
        questions: review.pending.filter((c) => c.page === id).length,
      }
    })
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'de'))
  const selected =
    rows.find((p) => p.id === page) ?? rows.find((p) => p.changes) ?? rows.find((p) => p.required) ?? rows[0]
  const versions = {}
  for (const [key, book] of Object.entries({ base, target, incoming, result })) {
    const p = book.byId.get(selected.id)
    versions[key] = p
      ? {
          stamp: book.stamp,
          page: p,
          model: book.model,
          issues: book.issues.get(selected.id) ?? [],
          images: (p.images ?? []).map((img) => ({
            ...img,
            hash: hash(book.files.get(img.path)),
            uses: book.pages
              .filter((other) => other.images?.some((i) => i.path === img.path))
              .map(({ id, title }) => ({ id, title })),
          })),
        }
      : null
  }
  const changes = review.changes
    .filter((c) => onPage(c, selected.id))
    .map((c) => {
      const binding = draft.edits[sectionKey(selected.id, c.section)]?.story
      return {
        ...c,
        base: previewText(c.base),
        before: previewText(c.before),
        after: binding ? binding.title : previewText(c.after),
        label: binding ? 'Beispiel · ' + binding.title : c.label,
      }
    })
    .filter((c) => !(c.kind === 'example' && draft.edits[sectionKey(selected.id, c.section)]?.story))
  return {
    rows,
    selected,
    versions,
    changes,
    hasBase: Boolean(draft.base),
    signature,
    token: review.token,
    proof: review.fingerprint(selected.id),
    stamp: review.stamp,
    ready: review.ready,
    complete: review.complete,
    needed: pages.size,
    approved: Object.keys(approvals).length,
    open: review.open.length,
    pending: review.pending.length,
    errors: review.errors,
    stale: review.stale.filter((s) => s.page === selected.id),
    assets: [...incoming.files.keys()].filter((f) => picturePath.test(f)),
    edits: Object.values(draft.edits)
      .filter((s) => s.page === selected.id)
      .map((s) => s.section),
    additions: Object.values(draft.edits)
      .filter((s) => s.page === selected.id && s.story)
      .map((s) => ({ section: s.section, title: s.story.title })),
    parallel: review.parallel.filter((c) => c.page === selected.id).map((c) => c.label),
    comments: draft.comments.map((c) => ({ ...c, stale: c.fingerprint !== review.fingerprint(c.page) })),
    mine: mine ?? {},
    library: system.library && {
      ref: system.library.ref,
      title: system.title,
      url: system.library.url,
      stories: system.library.stories,
      version: system.library.version,
    },
  }
}
