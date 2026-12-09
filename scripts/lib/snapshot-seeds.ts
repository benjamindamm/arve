/** Normalized views over the committed handbook snapshot; format 1 carried exactly one system. */
export function snapshotSeeds(snapshot: any) {
  return snapshot.format === 2
    ? snapshot.systems
    : [{system: snapshot.system, pages: snapshot.pages, implementations: snapshot.implementations, contractRevision: snapshot.contractRevision}]
}

export function shadcnSeed(snapshot: any) {
  const seeds = snapshotSeeds(snapshot)
  return seeds.find((seed: any) => seed.system.slug === 'shadcn') ?? seeds[0]
}

export function formatOneSnapshot(snapshot: any) {
  const seed = shadcnSeed(snapshot)
  return {format: 1, sourceCommit: snapshot.sourceCommit, capturedAt: snapshot.capturedAt, contractRevision: seed.contractRevision, system: seed.system, pages: seed.pages, implementations: seed.implementations, media: snapshot.media}
}
