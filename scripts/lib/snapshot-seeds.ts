import {normalizeSnapshot} from '../../src/docs/snapshot-format'

/** Normalized views over the committed handbook snapshot; formats 1 and 2 become format 3. */
export function snapshotSeeds(snapshot: any) {
  return normalizeSnapshot(snapshot).systems
}

/** Published read model: drafts never reach static files, MCP or the portal. */
export function publishedSeeds(snapshot: any) {
  return snapshotSeeds(snapshot)
    .map((seed: any) => ({...seed, pages: seed.pages.filter((page: any) => page._status === 'published')}))
    .filter((seed: any) => seed.pages.length > 0)
}

export function shadcnSeed(snapshot: any) {
  const seeds = snapshotSeeds(snapshot)
  return seeds.find((seed: any) => seed.system.slug === 'shadcn') ?? seeds[0]
}

export function formatOneSnapshot(snapshot: any) {
  const seed = shadcnSeed(snapshot)
  return {format: 1, sourceCommit: snapshot.sourceCommit, capturedAt: snapshot.capturedAt, contractRevision: seed.contractRevision, system: seed.system, pages: seed.pages, implementations: seed.implementations, media: snapshot.media}
}
