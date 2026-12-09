import {createHash} from 'node:crypto'

export type DatabaseAuthoringSkill = {
  id: string
  title: string
  description: string
  source: 'database'
  scope: 'global' | 'system'
  status: 'draft' | 'published'
  revision: string
  designSystem?: number | null
  baseSkillId?: string | null
  files: {name: string; content: string; sha256: string}[]
}

function toSkill(doc: any): DatabaseAuthoringSkill {
  return {
    id: doc.skillId,
    title: doc.title,
    description: doc.description ?? '',
    source: 'database',
    status: doc.status ?? 'draft',
    revision: doc.revision ?? '',
    scope: doc.scope,
    designSystem: doc.designSystem,
    baseSkillId: doc.baseSkillId ?? null,
    files: (doc.files ?? []).map((file: any) => ({
      name: file.path,
      content: file.content,
      sha256: file.sha256 ?? createHash('sha256').update(file.content).digest('hex'),
    })),
  }
}

async function read(instance: any): Promise<DatabaseAuthoringSkill[]> {
  const docs = (await instance.find({collection: 'authoring-skills', where: {status: {equals: 'published'}}, pagination: false, depth: 0})).docs as any[]
  return docs.map(toSkill)
}

/** Live-only merge; static exports receive database skills through the snapshot instead. */
export async function databaseAuthoringSkills(instance?: any): Promise<DatabaseAuthoringSkill[]> {
  if (instance) return read(instance)
  if (process.env.ARVE_STATIC_EXPORT === '1' || !process.env.DATABASE_URI) return []
  const [{getPayload}, {default: config}] = await Promise.all([import('payload'), import('../payload.config')])
  // getPayload returns the process-wide singleton; destroying it would break
  // every later live read. The pool belongs to the application lifecycle.
  const payload = await getPayload({config})
  return read(payload)
}
