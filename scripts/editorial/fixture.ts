import pg from 'pg'
import { cp, mkdtemp, writeFile, rm, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { upgradePublishing } from '../lib/publishing-migration'
import assert from 'node:assert/strict'
import { connect } from '../bootstrap-handbook'
import { exportSystem } from '../lib/export-system'
import { liveProvider } from '../../src/mcp/live-provider'
import { payloadData } from '../../src/docs/payload-data'

const url = new URL(process.env.DATABASE_URI!)
assert(url.hostname === '127.0.0.1' && /^\/arve_stability(_[a-z0-9]+)?$/.test(url.pathname))
const password = process.env.ARVE_FIXTURE_PASSWORD
assert(password)
const initialize = process.argv[2] === 'init'
if (process.argv[2] === 'migrate') {
  const client = new pg.Client({ connectionString: url.href })
  await client.connect()
  try {
    await upgradePublishing(client, { apply: true })
    await client.query(await readFile('scripts/migrations/20261213-editorial-evidence.sql', 'utf8'))
  } finally {
    await client.end()
  }
}
const dir = await mkdtemp(join(tmpdir(), 'arve-fixture-'))
const p = await connect(url.href, undefined, initialize)
try {
  if (initialize) {
    p.collections.media.config.upload.staticDir = dir
    for (const email of ['admin', 'second'])
      await p.create({
        collection: 'users',
        data: { email: email + '@editor.test', password, accountKind: 'human', isAdministrator: true },
      })
    const admin = (await p.find({ collection: 'users', where: { email: { equals: 'admin@editor.test' } } }))
      .docs[0]
    const actor = {
      user: { ...admin, collection: 'users' as const },
      overrideAccess: false,
      draft: true,
      depth: 0,
    }
    for (const slug of ['alpha', 'beta']) {
      const system = await p.create({
        collection: 'design-systems',
        data: { slug, name: 'Editorial ' + slug },
      })
      const designSystem = system.id
      const home = await p.create({
        collection: 'pages',
        data: {
          designSystem,
          slug: slug + '-home',
          title: 'Home',
          pageType: 'overview',
          structureRole: 'home',
          _status: 'published',
        },
      })
      await p.update({ collection: 'design-systems', id: designSystem, data: { home: home.id } })
      const chapter = await p.create({
        collection: 'pages',
        data: {
          designSystem,
          slug: slug + '-chapter',
          title: 'Chapter',
          pageType: 'overview',
          structureRole: 'chapter',
          chapterRole: 'foundation',
          parent: home.id,
          _status: 'published',
        },
      })
      const page = await p.create({
        collection: 'pages',
        data: {
          designSystem,
          slug: slug + '-guide',
          title: 'Public ' + slug,
          pageType: 'guide',
          parent: chapter.id,
          summary: 'Published reference',
          content: [
            {
              blockType: 'guideline',
              recommendation: 'do',
              explanation: 'Example',
              blockName: 'example-' + slug,
            },
          ],
          authoringSkillMode: 'override',
          authoringSkill: 'arve-spacing-handbook',
          _status: 'published',
        },
      })
      if (url.pathname !== '/arve_stability_benchmark') {
        const component = await p.create({
          collection: 'pages',
          data: {
            designSystem,
            title: 'Fixture component',
            slug: slug + '-component',
            pageType: 'component',
            component: 'sample',
            _status: 'published',
          },
        })
        const implementation = await p.create({
          collection: 'implementations',
          ...actor,
          data: {
            name: 'Sample',
            componentPage: component.id,
            platform: 'web',
            releaseStatus: 'preview',
            _status: 'draft',
          },
        })
        await p.update({
          collection: 'implementations',
          ...actor,
          id: implementation.id,
          data: { editorialStatus: 'checked', _status: 'draft' },
        })
        await p.create({
          collection: 'system-module-configurations',
          ...actor,
          data: {
            designSystem,
            modules: [
              {
                moduleId: 'arve.color-specimens',
                moduleVersion: '0.3.0',
                moduleApiVersion: 1,
                enabled: true,
              },
            ],
            _status: 'draft',
          },
        })
        await p.create({
          collection: 'payload-preferences',
          user: actor.user,
          data: {
            key: 'arve-review-' + component.id,
            user: { relationTo: 'users', value: admin.id },
            value: {
              note: 'Private fixture',
              status: 'Klären',
              date: component.updatedAt,
              stamp: 'historical',
              evidence: [],
            },
          },
        })
      }
      const bytes = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64')
      const media = await p.create({
        collection: 'media',
        data: { alt: 'Test ' + slug, designSystem },
        file: { data: bytes, name: slug + '.gif', mimetype: 'image/gif', size: bytes.length },
      })
      for (const role of ['author', 'publisher', 'reader'] as const) {
        const user = await p.create({
          collection: 'users',
          data: {
            email: role + '-' + slug + '@editor.test',
            password,
            accountKind: role === 'author' ? 'agent' : 'human',
            memberships: [{ designSystem, role, assignment: 'Fixture ' + slug }],
          },
        })
        if (role === 'author')
          await p.update({
            collection: 'pages',
            id: page.id,
            user: { ...user, collection: 'users' },
            overrideAccess: false,
            draft: true,
            data: {
              title: 'PrivateDraftMarker ' + slug,
              summary: 'Draft reference',
              content: [
                {
                  id: page.content![0].id,
                  blockName: 'example-' + slug,
                  blockType: 'guideline',
                  recommendation: 'do',
                  explanation: 'Moved example',
                  image: media.id,
                },
              ],
              editorialStatus: 'review',
              _status: 'draft',
            },
          })
      }
      if (url.pathname !== '/arve_stability_benchmark') {
        const current = await p.findByID({ collection: 'pages', id: page.id, draft: true, depth: 0 })
        await p.create({
          collection: 'review-messages',
          user: actor.user,
          overrideAccess: false,
          data: { page: page.id, kind: 'comment', revision: current.updatedAt, message: 'Version history' },
        })
      }
    }
  }
  if (initialize && process.env.ARVE_BACKUP_MEDIA && url.pathname === '/arve_stability_seed')
    await cp(dir, process.env.ARVE_BACKUP_MEDIA, { recursive: true, force: false, errorOnExist: true })
  const exports = []
  for (const system of await payloadData.systems()) {
    const slug = system.slug
    const page = await liveProvider.getDocumentationPage(slug, 'guide')
    assert(page)
    const outputs = [
      page,
      (await liveProvider.searchDocumentationDetailed(slug, 'PrivateDraftMarker', 10))!.results,
      await payloadData.pages(system),
      await exportSystem(p, slug, 'published'),
    ] as const
    exports.push(outputs[3])
    const draft = (
      await p.find({
        collection: 'pages',
        draft: true,
        depth: 1,
        where: { slug: { equals: slug + '-guide' } },
      })
    ).docs[0]
    const block = draft.content?.[0]
    assert(
      block?.blockType === 'guideline' &&
        typeof block.image === 'object' &&
        block.image?.alt === 'Test ' + slug,
    )
    for (const value of outputs) assert(!JSON.stringify(value).includes('PrivateDraftMarker'))
    assert(JSON.stringify(outputs[3]).includes('Public ' + slug))
  }
  assert.equal(exports.length, 2)
  process.env.ARVE_STATIC_SNAPSHOT = join(dir, 'published.json')
  await writeFile(
    process.env.ARVE_STATIC_SNAPSHOT,
    JSON.stringify({ ...exports[0], systems: exports.flatMap((s) => s.systems) }),
  )
  const { snapshotData } = await import('../../src/docs/snapshot-data')
  const systems = await snapshotData.systems()
  assert.equal(systems.length, 2)
  for (const system of systems) {
    const output = JSON.stringify(await snapshotData.pages(system))
    assert(output.includes('Public ' + system.slug) && !output.includes('PrivateDraftMarker'))
  }
  console.log('PASS media relationships, portal, MCP, search, published export and static read model')
} finally {
  await p.destroy()
  await rm(dir, { recursive: true, force: true })
}
process.exit(0)
