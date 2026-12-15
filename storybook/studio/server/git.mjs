import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, realpathSync } from 'node:fs'
import { join, isAbsolute } from 'node:path'
import { frontmatter, parse } from '../../scripts/content.mjs'
import { splitPage, joinPage } from './merge.mjs'
import {
  check,
  directory,
  maxFiles,
  maxText,
  maxTotal,
  revision,
  safeKey,
  validPath,
  hash,
  includesPath,
  readJSON,
  writeJSON,
  StudioError,
} from './files.mjs'
import { maxImage, picturePath } from '../../scripts/media.mjs'

const oid = /^[\da-f]{40,64}$/
const cleanBranch = (branch) => {
  check(
    typeof branch === 'string' &&
      /^[a-zA-Z0-9][a-zA-Z0-9_./-]{0,149}$/.test(branch) &&
      !/(?:\.\.|\/\.|\/\/|\.lock(?:$|\/)|[.\/]$)/.test(branch),
    'Ungültige Entwurfskennung.',
  )
  return 'refs/heads/' + branch
}
const commitID = (value) => {
  check(oid.test(value), 'Ungültiger Versionsbezug.')
  return value
}
const cleanPrefix = (value) => {
  check(
    typeof value === 'string' &&
      value.length < 240 &&
      value.split('/').every((part) => /^[a-zA-Z0-9][\w.-]*$/.test(part)),
    'Ungültiger Handbuchpfad.',
  )
  return value + '/'
}

// Read and write Git objects only. There is no customer checkout, hook, filter or build step.
export class GitAdapter {
  constructor({
    root,
    remote,
    prefix,
    target = 'main',
    mode = 'proposal',
    provider,
    credential,
    git = 'git',
    timeout = 45000,
    branches,
  }) {
    check(
      isAbsolute(remote)
        ? realpathSync(remote) === remote && existsSync(join(remote, 'HEAD'))
        : /^https:\/\/[a-zA-Z\d.-]+(?::\d+)?\/[\w./-]+$/.test(remote),
      'Nur ein konfiguriertes Bare-Repository oder HTTPS-Ziel ist zulässig.',
    )
    check(
      ['proposal', 'direct'].includes(mode) && !(mode === 'direct' && provider),
      'Anbieterzugang kann nicht umgangen werden.',
    )
    this.kind = 'git'
    this.root = directory(root)
    this.repo = join(root, 'objects.git')
    this.log = directory(join(root, 'receipts'))
    this.git = git
    this.timeout = timeout
    this.remote = remote
    this.local = isAbsolute(remote)
    this.prefix = cleanPrefix(prefix)
    this.targetRef = cleanBranch(target)
    this.mode = mode
    this.provider = provider
    this.credential = credential
    this.branches = branches?.map((item) => (typeof item === 'string' ? item : item.name))
    this.branchTitles = new Map(
      (branches ?? []).filter((item) => typeof item !== 'string').map((item) => [item.name, item.title]),
    )
    if (this.branches)
      check(
        new Set(this.branches.map(cleanBranch)).size === this.branches.length,
        'Doppelte externe Zuordnung.',
      )
    this.capabilities = {
      integrate: true,
      history: true,
      provider: Boolean(provider),
      direct: mode === 'direct',
    }
    this.cache = new Map()
  }
  async run(
    args,
    { data, env = {}, cwd = this.repo, allow = [], limit = 4 * 1024 * 1024, network = false } = {},
  ) {
    const settings = [
      ['core.hooksPath', '/dev/null'],
      ['core.fsmonitor', 'false'],
      ['credential.helper', ''],
      ['protocol.allow', 'never'],
      ['protocol.' + (this.local ? 'file' : 'https') + '.allow', 'always'],
      ['http.followRedirects', 'false'],
      ['gc.auto', '0'],
      ['maintenance.auto', 'false'],
      ['commit.gpgsign', 'false'],
    ]
    if (!this.local && network && this.credential)
      settings.push(['http.extraHeader', 'Authorization: Bearer ' + (await this.credential())])
    const config = { GIT_CONFIG_COUNT: String(settings.length) }
    settings.forEach(([key, value], i) => {
      config['GIT_CONFIG_KEY_' + i] = key
      config['GIT_CONFIG_VALUE_' + i] = value
    })
    return new Promise((resolve, reject) => {
      const child = spawn(this.git, args, {
        cwd,
        stdio: ['pipe', 'pipe', 'ignore'],
        env: {
          PATH: process.env.PATH,
          HOME: this.root,
          LANG: 'C',
          GIT_TERMINAL_PROMPT: '0',
          GIT_CONFIG_GLOBAL: '/dev/null',
          GIT_CONFIG_NOSYSTEM: '1',
          GIT_LITERAL_PATHSPECS: '1',
          GIT_NO_REPLACE_OBJECTS: '1',
          ...config,
          ...env,
        },
        timeout: this.timeout,
      })
      const chunks = []
      let size = 0
      child.stdout.on('data', (chunk) => {
        size += chunk.length
        if (size > limit) child.kill()
        else chunks.push(chunk)
      })
      child.on('error', () => reject(new StudioError('Git ist hier nicht verfügbar.', 503)))
      child.stdin.on('error', () => {})
      child.on('close', (code) => {
        if (size > limit) return reject(new StudioError('Antwort überschreitet das Projektlimit.'))
        if (code !== 0 && !allow.includes(code))
          return reject(
            new StudioError(
              network
                ? 'Verbindung oder Zugriff fehlgeschlagen. Stand erneut abrufen.'
                : 'Git konnte den Stand nicht sicher verarbeiten.',
              503,
            ),
          )
        const bytes = Buffer.concat(chunks)
        resolve({ bytes, text: bytes.toString().trim(), code })
      })
      child.stdin.end(data)
    })
  }
  async setup() {
    if (!existsSync(join(this.repo, 'HEAD'))) {
      await this.run(['init', '--bare', '--template=', this.repo], { cwd: this.root })
      if (!this.local) {
        await this.run(['remote', 'add', 'origin', this.remote])
        await this.run(['config', 'remote.origin.promisor', 'true'])
        await this.run(['config', 'remote.origin.partialclonefilter', 'blob:none'])
      }
    }
    if (!this.local) {
      const { text } = await this.run(['remote', 'get-url', 'origin'])
      check(text === this.remote, 'Git-Ziel und lokale Ablage stimmen nicht überein.')
    }
  }
  async refs() {
    await this.setup()
    const lines = (await this.run(['ls-remote', '--heads', this.remote], { network: true })).text
    const values = new Map()
    for (const line of lines.split('\n')) {
      const [sha, name] = line.split('\t')
      if (oid.test(sha) && name?.startsWith('refs/heads/')) values.set(name, sha)
    }
    return values
  }
  async sources() {
    const refs = await this.refs()
    const list = []
    for (const [name] of refs) {
      if (name === this.targetRef || name.startsWith('refs/heads/arve/')) continue
      const branch = name.slice(11)
      if (this.branches && !this.branches.includes(branch)) continue
      try {
        cleanBranch(branch)
      } catch {
        continue
      }
      list.push({
        id: branch,
        title: this.branchTitles.get(branch) ?? branch.split('/').at(-1).replace(/[-_]+/g, ' '),
      })
    }
    return list
  }
  async fetchRefs(...names) {
    const refs = await this.refs()
    const ids = names.map((n) => refs.get(n))
    check(
      ids.every(Boolean),
      'Dieser Entwurf oder das Ziel wurde extern entfernt. Die lokale Prüfung bleibt erhalten.',
      409,
    )
    const missing = []
    for (const sha of ids) {
      const test = await this.run(['cat-file', '-e', sha + '^{commit}'], {
        allow: [1, 128],
        env: { GIT_NO_LAZY_FETCH: '1' },
      })
      if (test.code) missing.push(sha)
    }
    if (missing.length)
      await this.run(
        [
          'fetch',
          '--no-tags',
          '--no-recurse-submodules',
          ...(this.local ? [] : ['--filter=blob:none']),
          this.remote,
          ...new Set(missing),
        ],
        { network: true },
      )
    return ids
  }
  async snapshot(commit) {
    commitID(commit)
    if (this.cache.has(commit)) return this.cache.get(commit)
    const list = await this.run(['ls-tree', '-r', '-l', '-z', commit, '--', this.prefix], { network: true })
    const blobs = []
    let total = 0
    for (const line of list.bytes.toString().split('\0').filter(Boolean)) {
      const [meta, ...rest] = line.split('\t')
      const name = rest.join('\t')
      check(name.startsWith(this.prefix), 'Projektgrenze verletzt.')
      const path = name.slice(this.prefix.length)
      if (!includesPath(path)) continue
      validPath(path)
      const [mode, type, key, rawSize] = meta.trim().split(/\s+/)
      const size = Number(rawSize)
      total += size
      check(
        mode === '100644' &&
          type === 'blob' &&
          oid.test(key) &&
          size >= 0 &&
          size <= (picturePath.test(path) ? maxImage : maxText) &&
          total <= maxTotal &&
          blobs.length < maxFiles,
        'Unzulässige oder zu grosse Datei im Handbuch.',
      )
      blobs.push({ path, key, size })
    }
    check(blobs.length, 'Kein Handbuch unter diesem Projektpfad.')
    const input = blobs.map((b) => b.key + '\n').join('')
    const { bytes } = await this.run(['cat-file', '--batch'], {
      data: input,
      limit: maxTotal + maxFiles * 100,
      network: true,
    })
    const files = new Map()
    let start = 0
    for (const { path, key, size } of blobs) {
      const end = bytes.indexOf(10, start)
      check(
        end > start && bytes.toString('ascii', start, end) === key + ' blob ' + size,
        'Versionsdaten unvollständig.',
      )
      files.set(path, bytes.subarray(end + 1, end + 1 + size))
      start = end + size + 2
    }
    const result = { commit, files, stamp: revision(files) }
    if (this.cache.size > 4) this.cache.delete(this.cache.keys().next().value)
    this.cache.set(commit, result)
    return result
  }
  async target() {
    const [commit] = await this.fetchRefs(this.targetRef)
    return this.snapshot(commit)
  }
  async begin(draft, target, { input }, verify) {
    const branch = input || 'arve/draft-' + safeKey(draft.id)
    const ref = cleanBranch(branch)
    check(ref !== this.targetRef && !branch.startsWith('arve/review-'), 'Ziel kann kein Entwurf sein.')
    draft.branch = branch
    draft.origin = input ? (this.branchTitles.get(input) ?? 'Externer Entwurf') : 'Gemeinsamer Entwurf'
    if (!input) {
      await this.send(target.commit, ref, null, verify)
      draft.baseCommit = target.commit
      return { base: target.files }
    }
    check(
      !branch.startsWith('arve/') && (!this.branches || this.branches.includes(input)),
      'Dieser Entwurf ist nicht freigegeben.',
      403,
    )
    const [sha, actual] = await this.fetchRefs(ref, this.targetRef)
    check(actual === target.commit, 'Ziel wurde aktualisiert. Bitte erneut öffnen.', 409)
    const result = await this.run(['merge-base', '--all', actual, sha], { allow: [1] })
    if (!oid.test(result.text)) return {}
    draft.baseCommit = result.text
    return { base: (await this.snapshot(result.text)).files }
  }
  async ancestor(a, b) {
    return (
      (await this.run(['merge-base', '--is-ancestor', commitID(a), commitID(b)], { allow: [1] })).code === 0
    )
  }
  async read(draft) {
    const [target, source] = await this.fetchRefs(this.targetRef, cleanBranch(draft.branch))
    let external
    if (draft.baseCommit) {
      check(
        (await this.ancestor(draft.baseCommit, source)) && (await this.ancestor(draft.baseCommit, target)),
        'Die gemeinsame Basis hat sich geändert. Bitte eine neue Prüfung beginnen.',
        409,
      )
      if (source !== draft.baseCommit && (await this.ancestor(source, target)))
        throw new StudioError(
          'Dieser Beitrag wurde bereits ausserhalb von Studio übernommen. Bitte das Ziel prüfen.',
          409,
        )
      const { bytes } = await this.run([
        'diff',
        '--no-ext-diff',
        '--no-renames',
        '--name-only',
        '-z',
        draft.baseCommit,
        source,
        '--',
      ])
      const outside = bytes
        .toString()
        .split('\0')
        .filter(
          (path) => path && (!path.startsWith(this.prefix) || !includesPath(path.slice(this.prefix.length))),
        )
      if (outside.length)
        external =
          outside.length +
          ' weitere Dateien ausserhalb dieser Prüfung. Die Übernahme enthält nur die geprüften Handbuchänderungen.'
    }
    return { target: await this.snapshot(target), source: await this.snapshot(source), external }
  }
  async tree(parent, files) {
    const base = await this.snapshot(parent)
    if (revision(files) === base.stamp) return null
    const dir = mkdtempSync(join(this.root, 'index-'))
    const env = { GIT_INDEX_FILE: join(dir, 'index') }
    try {
      await this.run(['read-tree', parent], { env })
      let lines = ''
      for (const path of new Set([...files.keys(), ...base.files.keys()])) {
        validPath(path)
        const data = files.get(path)
        if (base.files.get(path)?.equals(data)) continue
        const key = data
          ? commitID((await this.run(['hash-object', '-w', '--stdin', '--no-filters'], { data })).text)
          : '0'.repeat(parent.length)
        lines += (data ? '100644' : '0') + ' ' + key + '\t' + this.prefix + path + '\0'
      }
      await this.run(['update-index', '-z', '--index-info'], { env, data: lines })
      return commitID((await this.run(['write-tree'], { env })).text)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  }
  async commit(parent, files, op, user, draft) {
    const receipt = join(this.log, safeKey(op))
    const stamp = revision(files)
    if (existsSync(receipt)) {
      const previous = readJSON(receipt)
      check(
        previous.stamp === stamp && previous.parent === parent && previous.draft === draft.id,
        'Vorgangskennung bereits belegt.',
        409,
      )
      return previous.commit
    }
    const tree = await this.tree(parent, files)
    if (!tree) return parent
    const name = String(user.name)
      .replace(/[<>\r\n\0]/g, ' ')
      .slice(0, 80)
    const { text: commit } = await this.run(['commit-tree', tree, '-p', parent], {
      data: 'Arve · ' + draft.title.replace(/[\r\n]/g, ' ') + '\n\nArve-Operation: ' + op + '\n',
      env: {
        GIT_AUTHOR_NAME: name,
        GIT_AUTHOR_EMAIL: safeKey(user.id) + '@arve.invalid',
        GIT_COMMITTER_NAME: 'Arve Studio',
        GIT_COMMITTER_EMAIL: 'studio@arve.invalid',
      },
    })
    commitID(commit)
    check((await this.snapshot(commit)).stamp === stamp, 'Integrationsstand stimmt nicht überein.')
    writeJSON(receipt, { commit, parent, stamp, draft: draft.id })
    return commit
  }
  async send(commit, ref, expected, verify, draft) {
    commitID(commit)
    const refs = await this.refs()
    if (draft)
      check(
        refs.get(cleanBranch(draft.branch)) === draft.sourceRev &&
          refs.get(this.targetRef) === draft.targetRev,
        'Ziel oder Entwurf wurde aktualisiert.',
        409,
      )
    const now = refs.get(ref) ?? null
    if (now === commit && expected !== null) return
    check(now === expected, 'Neue Beiträge eingetroffen. Bitte aktualisieren.', 409)
    if (expected) check(await this.ancestor(expected, commit), 'Übertragung würde Beiträge verlieren.', 409)
    verify?.()
    try {
      // Keep the fast-forward check above. An exact lease additionally prevents
      // recreating a deleted branch between ls-remote and the push handshake.
      const lease = '--force-with-lease=' + ref + ':' + (expected ?? '')
      await this.run(['push', '--atomic', '--porcelain', lease, this.remote, commit + ':' + ref], {
        network: true,
      })
    } catch (e) {
      const latest = (await this.refs()).get(ref)
      if (latest === commit) return
      check(
        latest || !expected,
        'Dieser Entwurf oder das Ziel wurde extern entfernt. Bitte aktualisieren.',
        409,
      )
      if (latest && latest !== expected) {
        await this.fetchRefs(ref)
        if (await this.ancestor(commit, latest)) return
        throw new StudioError('Neuere Änderung vorhanden. Bitte aktualisieren.', 409)
      }
      throw e
    }
  }
  async sync({ draft, payload, user, review, store, prepareSync, verifyAccess }) {
    check(!review.stale.length && !review.errors.length, 'Bitte zuerst die offenen Änderungen prüfen.')
    const ref = cleanBranch(draft.branch)
    const commit = await this.commit(draft.sourceRev, review.incoming.files, payload.op, user, draft)
    if (commit === draft.sourceRev) return
    const snapshot = store.put(review.incoming.files)
    prepareSync({ commit, snapshot, previous: draft.sourceRev, op: payload.op, by: user.id })
    verifyAccess()
    await this.send(commit, ref, draft.sourceRev, verifyAccess)
    this.acceptSync(draft)
  }
  acceptSync(draft) {
    draft.sourceRev = draft.pendingSync.commit
    draft.source = draft.pendingSync.snapshot
    delete draft.pendingSync
    draft.edits = {}
    delete draft.restored
    delete draft.confirmed
  }
  async recoverSync(draft) {
    const { commit, previous, snapshot } = draft.pendingSync
    const [remote] = await this.fetchRefs(cleanBranch(draft.branch))
    if (await this.ancestor(commit, remote)) {
      check((await this.snapshot(commit)).stamp === snapshot, 'Übertragungsnachweis ist unvollständig.', 409)
      this.acceptSync(draft)
      return true
    }
    check(await this.ancestor(previous, remote), 'Der gemeinsame Verlauf wurde extern geändert.', 409)
    delete draft.pendingSync
    return false
  }
  async integrate({ files, draft, user, op, verify }) {
    const commit = await this.commit(draft.targetRev, files, op, user, draft)
    const ref = cleanBranch('arve/review-' + draft.id + '-' + op)
    const [target, source] = await this.fetchRefs(this.targetRef, cleanBranch(draft.branch))
    check(
      target === draft.targetRev && source === draft.sourceRev,
      'Ziel oder Entwurf wurde aktualisiert.',
      409,
    )
    verify()
    await this.send(commit, ref, null, verify, draft)
    const result = { commit, stamp: revision(files) }
    if (this.mode === 'direct') {
      verify()
      await this.send(commit, this.targetRef, draft.targetRev, verify, draft)
      return this.directResult(draft, result)
    }
    const proposal = {
      head: ref.slice(11),
      base: this.targetRef.slice(11),
      expected: draft.targetRev,
      commit,
      message: 'Der geprüfte Stand wartet auf externe Integration.',
    }
    if (this.provider) {
      verify()
      Object.assign(proposal, await this.provider.submit(proposal, user, draft, op))
    }
    return { ...result, status: 'submitted', proposal }
  }
  async directResult(draft, result) {
    // A different branch can advance during the target push. Never report the
    // accepted commit as a failed push, or auto-deploy with an unconfirmed source.
    const confirmed = await this.refs().then(
      (refs) =>
        refs.get(cleanBranch(draft.branch)) === draft.sourceRev && refs.get(this.targetRef) === result.commit,
      () => false,
    )
    return { ...result, status: 'integrated', followUp: !confirmed }
  }
  async status(draft) {
    const { proposal } = draft
    if (this.provider) {
      const state = await this.provider.status(proposal, draft)
      if (!state.approved)
        return {
          status: state.closed ? 'closed' : 'submitted',
          proposal: { ...proposal, message: state.message },
        }
    }
    const target = await this.target()
    // Comparing just the handbook subtree would also accept additional code
    // or changes to a second system. Verify the whole tree and its parents.
    if (target.stamp === draft.integrated) {
      const [tree, ...parents] = (await this.run(['show', '-s', '--format=%T %P', target.commit])).text.split(
        ' ',
      )
      const checked = (await this.run(['rev-parse', commitID(proposal.commit) + '^{tree}'])).text
      const exact =
        target.commit === proposal.commit ||
        (parents.length === 2 && parents[0] === proposal.expected && parents[1] === proposal.commit)
      if (tree === checked && exact)
        return { status: 'integrated', stamp: target.stamp, commit: target.commit, proposal }
    }
    const refs = await this.refs()
    if (!this.provider && !refs.has(cleanBranch(proposal.head)) && target.commit === proposal.expected)
      return {
        status: 'closed',
        proposal: {
          ...proposal,
          message: 'Der Vorschlag wurde extern entfernt. Der Entwurf ist im Archiv gesichert.',
        },
      }
    const message =
      refs.get(cleanBranch(proposal.head)) !== proposal.commit
        ? 'Antrag wurde entfernt oder geändert. Bitte erneut prüfen.'
        : target.commit !== proposal.expected
          ? 'Das Ziel wurde geändert. Eine neue Prüfung ist erforderlich.'
          : 'Externe Integration steht aus.'
    return { status: 'submitted', proposal: { ...proposal, message } }
  }
  async recover(draft, pending) {
    const receipt = join(this.log, safeKey(pending.op))
    const target = await this.target()
    // A matching handbook alone does not prove integration of this operation.
    const unchanged = { stamp: pending.previous }
    if (!existsSync(receipt)) return unchanged
    const { commit, stamp, parent, draft: owner } = readJSON(receipt)
    if (stamp !== pending.stamp || parent !== draft.targetRev || owner !== draft.id) return unchanged
    check((await this.snapshot(commit)).stamp === stamp, 'Übertragungsnachweis unvollständig.', 409)
    if (this.mode === 'direct') {
      if (await this.ancestor(commit, target.commit))
        return this.directResult(draft, { stamp: pending.stamp, commit })
      // An intermediate review ref is not an external proposal in direct mode.
      return unchanged
    }
    const branch = 'arve/review-' + draft.id + '-' + pending.op
    if ((await this.refs()).get(cleanBranch(branch)) === commit) {
      const proposal = {
        head: branch,
        base: this.targetRef.slice(11),
        expected: draft.targetRev,
        commit,
        message: 'Übertragung vorhanden. Externe Bestätigung prüfen.',
      }
      // Opening a draft can discover a successful push, but may never file a request.
      if (this.provider)
        Object.assign(proposal, {
          retry: pending.op,
          message: 'Der geprüfte Stand liegt vor. Bitte den Antrag erneut bestätigen.',
        })
      return { status: 'submitted', stamp: pending.stamp, commit, proposal }
    }
    return unchanged
  }
  async retry(draft, user, verify) {
    const { retry, ...proposal } = draft.proposal
    check(this.provider && retry, 'Keine ausstehende Übertragung.')
    const [head, base, source] = await this.fetchRefs(
      cleanBranch(proposal.head),
      this.targetRef,
      cleanBranch(draft.branch),
    )
    check(
      head === proposal.commit && base === proposal.expected && source === draft.sourceRev,
      'Der Antrag oder der Entwurf hat sich geändert. Bitte erneut prüfen.',
      409,
    )
    verify()
    return { ...proposal, ...(await this.provider.submit(proposal, user, draft, retry)) }
  }
  async history(draft, page) {
    const files = (await this.snapshot(draft.sourceRev)).files
    const path = [...files.keys()].find(
      (f) => f.endsWith('.md') && parse(frontmatter.exec(files.get(f).toString())[1]).id === page,
    )
    if (!path) return []
    const output = await this.run([
      'log',
      '--max-count=40',
      '-z',
      '--format=%H%x00%an%x00%aI%x00%s',
      draft.sourceRev,
      '--',
      this.prefix + validPath(path),
      this.prefix + path.replace(/\.md$/, '.yaml'),
    ])
    const fields = output.bytes.toString().split('\0')
    const list = []
    for (let i = 0; i + 3 < fields.length; i += 4)
      list.push({ id: fields[i], author: fields[i + 1], date: fields[i + 2], title: fields[i + 3] })
    return list
  }
  async restore({ draft, review, payload, store, system }) {
    const { page, version, section } = payload
    const history = await this.history(draft, page)
    check(
      history.some((v) => v.id === version),
      'Diese frühere Fassung ist nicht verfügbar.',
    )
    const { createBook } = await import('./book.mjs')
    const old = createBook((await this.snapshot(version)).files, system)
    const p = old.byId.get(page)
    check(p && review.source.byId.get(page)?.file === p.file, 'Bitte verschobene Seiten extern abgleichen.')
    const files = new Map(review.source.files)
    if (section) {
      const available = (entry) => entry.sections.some((s) => s.text && (s.name ?? 'intro') === section)
      check(available(p) && available(review.source.byId.get(page)), 'Abschnitt fehlt in einer Fassung.')
      const current = splitPage(files.get(p.file))
      current.parts.set(section, splitPage(old.files.get(p.file)).parts.get(section))
      files.set(p.file, joinPage(current))
    } else {
      files.set(p.file, old.files.get(p.file))
      const yaml = p.file.replace(/\.md$/, '.yaml')
      if (old.files.has(yaml)) files.set(yaml, old.files.get(yaml))
      else files.delete(yaml)
    }
    for (const image of p.images ?? []) {
      if (section && image.section !== section) continue
      const bytes = old.files.get(image.path)
      check(
        !files.has(image.path) || bytes.equals(files.get(image.path)),
        'Ein gemeinsam genutztes Bild hat sich geändert. Bitte extern abgleichen.',
      )
      files.set(image.path, bytes)
    }
    createBook(files, system)
    draft.restored = { base: draft.source, snapshot: store.put(files), page }
    delete draft.confirmed
  }
}
