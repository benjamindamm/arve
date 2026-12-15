import { catalog } from '../../scripts/catalog.mjs'
import { join, resolve, relative, isAbsolute } from 'node:path'
import { realpathSync, statSync } from 'node:fs'
import { z } from 'zod'
import { Studio } from './service.mjs'
import { FileAdapter, readJSON, check, safeKey } from './files.mjs'
import { providerAdapter, deploymentAdapter, credential } from './integrations.mjs'
import { repo } from '../../scripts/paths.mjs'

const key = z.string().regex(/^[a-z0-9][a-z0-9_-]{0,90}$/)
const title = z.string().min(1).max(100)
const folder = z.string().refine(isAbsolute)
const link = z.object({ url: z.url(), tokenFile: folder }).strict()
const userList = z.array(
  z
    .object({
      id: key,
      name: title,
      tokenHash: z.string().regex(/^[a-f0-9]{64}$/),
      roles: z.array(z.enum(['author', 'reviewer', 'publisher', 'reader', 'agent', 'admin'])).min(1),
      systems: z.array(z.union([key, z.literal('*')])).min(1),
    })
    .strict(),
)
const general = {
  id: key,
  title,
  library: z
    .object({
      ref: key,
      version: title,
      url: z.url(),
      index: folder,
      bindings: folder.optional(),
      controls: z
        .record(z.string(), z.record(z.string(), z.array(z.union([z.number(), z.boolean(), title]))))
        .optional(),
    })
    .strict()
    .optional(),
  deployment: link.optional(),
}
export const configuration = z
  .object({
    project: key,
    home: folder,
    usersFile: folder,
    port: z.number().int().min(1024).max(65535).optional(),
    origin: z.url().optional(),
    portalOrigin: z.url().optional(),
    sessionSeconds: z.number().int().min(60).max(86400).optional(),
    renderer: title.optional(),
    editor: z.boolean().default(false),
    retention: z.number().int().min(1).max(3650).default(30),
    shared: z.boolean().default(false),
    systems: z.array(
      z.discriminatedUnion('kind', [
        z
          .object({
            ...general,
            kind: z.literal('files'),
            root: folder,
            managed: z.boolean().default(false),
            inputs: z
              .array(z.object({ id: key, title, root: folder, base: folder.optional() }).strict())
              .default([]),
          })
          .strict(),
        z
          .object({
            ...general,
            kind: z.literal('git'),
            remote: z.string(),
            prefix: z.string(),
            target: title,
            mode: z.enum(['proposal', 'direct']).default('proposal'),
            tokenFile: folder.optional(),
            provider: link.optional(),
            branches: z.array(z.union([title, z.object({ name: title, title }).strict()])).optional(),
          })
          .strict(),
      ]),
    ),
  })
  .strict()
export function accounts(file) {
  const users = userList.parse(readJSON(file))
  for (const u of users) safeKey(u.id)
  check(
    new Set(users.map((u) => u.id)).size === users.length &&
      new Set(users.map((u) => u.tokenHash)).size === users.length,
    'Doppelter Zugang.',
  )
  return users
}
export const inside = (outer, inner) => {
  const rel = relative(outer, inner)
  return !rel || (!rel.startsWith('..') && !isAbsolute(rel))
}
export async function settings(raw) {
  const config = configuration.parse(raw)
  const { project, home, usersFile } = config
  check(!inside(repo, home), 'Privaten Arbeitsbereich ausserhalb des Projektbaums anlegen.')
  for (const origin of [config.origin, config.portalOrigin].filter(Boolean)) {
    const url = new URL(origin)
    check(
      url.origin === origin &&
        (url.protocol === 'https:' ||
          (url.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(url.hostname))),
      'Ungültiger Zugriffspunkt.',
    )
  }
  const users = () => accounts(usersFile)
  users()
  const systems = []
  const integrations = {}
  const roots = []
  const secrets = [
    usersFile,
    ...config.systems.flatMap((s) =>
      [s.tokenFile, s.provider?.tokenFile, s.deployment?.tokenFile].filter(Boolean),
    ),
  ]
  check(
    secrets.every((file) => !inside(home, file) && realpathSync(file) === resolve(file)),
    'Zugänge getrennt vom Arbeitsbereich ablegen.',
  )
  for (const system of config.systems) {
    const context = { project, system: system.id }
    const library = catalog(system.library)
    check(!library || library.ref === system.id, 'Die Bibliothekskennung muss zum System passen.')
    let adapter
    if (system.kind === 'git') {
      const { GitAdapter } = await import('./git.mjs')
      adapter = new GitAdapter({
        ...system,
        root: join(home, 'git', safeKey(system.id)),
        credential: system.tokenFile ? credential(system.tokenFile) : undefined,
        provider: system.provider ? providerAdapter(system.provider, context) : undefined,
      })
    } else {
      check(new Set(system.inputs.map((i) => i.id)).size === system.inputs.length, 'Doppelte Arbeitskopie.')
      for (const dir of [system.root, ...system.inputs.flatMap((i) => [i.root, i.base].filter(Boolean))]) {
        check(
          realpathSync(dir) === resolve(dir) && statSync(dir).isDirectory(),
          'Unbekannte oder verknüpfte Quelle.',
        )
        check(
          ![home, ...secrets, ...roots].some((other) => inside(dir, other) || inside(other, dir)),
          'Inhaltsordner, private Ablage und Zugangsdaten müssen getrennt sein.',
        )
        roots.push(dir)
      }
      adapter = new FileAdapter(system)
    }
    if (system.deployment) integrations[system.id] = { deploy: deploymentAdapter(system.deployment, context) }
    systems.push({
      id: system.id,
      title: system.title,
      library,
      adapter,
      reload: system.library ? () => catalog(system.library) : undefined,
    })
  }
  return { ...config, root: home, systems, users, integrations }
}
export async function configure(raw) {
  const studio = new Studio(await settings(raw))
  return { studio }
}
