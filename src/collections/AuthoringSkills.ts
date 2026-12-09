import {createHash} from 'node:crypto'
import {APIError, type CollectionConfig} from 'payload'
import {administrators, isAdministrator} from '../access/permissions'
import {skillPackageLimits} from '../docs/skill-packages'

const hash = (value: string) => createHash('sha256').update(value).digest('hex')
const maxFiles = skillPackageLimits.filesPerSkill
const maxFileBytes = skillPackageLimits.fileBytes
const maxTotalBytes = skillPackageLimits.packageBytes

function revisionOf(files: {path: string; sha256: string}[]) {
  return hash(files.map(file => file.path + ':' + file.sha256).sort().join('\n'))
}

export const AuthoringSkills: CollectionConfig = {
  slug: 'authoring-skills',
  labels: {singular: 'Autoren-Skill', plural: 'Autoren-Skills'},
  admin: {useAsTitle: 'title', defaultColumns: ['skillId', 'title', 'status', 'scope', 'baseSkillId', 'updatedAt'], components: {beforeListTable: ['/src/admin/builtin-skill-copy#BuiltinSkillCopy']}},
  access: {
    read: ({req}) => req.user ? true : {status: {equals: 'published'}},
    create: administrators,
    update: administrators,
    delete: administrators,
  },
  hooks: {
    beforeChange: [async ({data, originalDoc}) => {
      if (typeof data.skillId === 'string' && !/^[a-z0-9]+(?:[.-][a-z0-9-]+)+$/.test(data.skillId)) throw new APIError('Skill-ID als Namespace angeben, z. B. custom.meine-checkliste.', 400)
      const files = (data.files ?? []) as {path: string; content: string; sha256?: string}[]
      if (!files.length) throw new APIError('Ein Autoren-Skill braucht mindestens eine Markdown-Datei.', 400)
      if (files.length > maxFiles) throw new APIError(`Höchstens ${maxFiles} Dateien pro Skill.`, 400)
      let total = 0
      for (const file of files) {
        if (!/^[A-Za-z0-9._/-]+\.md$/.test(file.path) || file.path.includes('..')) throw new APIError('Nur relative Markdown-Pfade sind erlaubt.', 400)
        if (/<script\b|<iframe\b|<object\b|<embed\b|javascript:|on[a-z]+\s*=/i.test(file.content ?? '')) throw new APIError('Ausführbare Inhalte sind in Autoren-Skills nicht erlaubt.', 400)
        const bytes = Buffer.byteLength(file.content ?? '', 'utf8')
        if (bytes > maxFileBytes) throw new APIError(`Datei ${file.path} überschreitet ${maxFileBytes} Bytes.`, 400)
        total += bytes
        file.sha256 = hash(file.content ?? '')
      }
      if (total > maxTotalBytes) throw new APIError(`Ein Skill darf insgesamt ${maxTotalBytes} Bytes nicht überschreiten.`, 400)
      data.revision = revisionOf(files as {path: string; sha256: string}[])
      if (data.skillId && data.skillId !== originalDoc?.skillId) {
        const {authoringSkills} = await import('../docs/authoring-skills')
        if ((await authoringSkills()).some(skill => skill.id === data.skillId)) throw new APIError('Built-in- und Paket-IDs sind unveränderlich. Bitte eine eigene Namespace-ID wählen.', 400)
      }
      if (data.status !== 'published') data.status = 'draft'
      return data
    }],
    beforeDelete: [async ({id, req}) => {
      const skill = await req.payload.findByID({collection: 'authoring-skills', id, depth: 0, overrideAccess: true, req})
      const bound = await req.payload.find({collection: 'pages', where: {authoringSkill: {equals: skill.skillId}}, limit: 1, depth: 0, draft: true, overrideAccess: true, req})
      if (bound.totalDocs) throw new APIError('Dieser Skill ist an Seiten gebunden. Bitte zuerst die Bindung lösen.', 400)
    }],
  },
  endpoints: [
    {
      path: '/installed',
      method: 'get',
      handler: async (req) => {
        if (!isAdministrator(req.user)) return Response.json({error: 'Nicht erlaubt.'}, {status: 403})
        const {authoringSkills} = await import('../docs/authoring-skills')
        const builtin = await authoringSkills()
        const database = (await req.payload.find({collection: 'authoring-skills', pagination: false, depth: 0, overrideAccess: true, req})).docs as any[]
        const skills = [...builtin.map(skill => ({id: skill.id, title: skill.title, source: skill.source})), ...database.map(skill => ({id: skill.skillId, title: skill.title, source: 'database'}))]
        return Response.json({skills})
      },
    },
    {
      path: '/copy-builtin',
      method: 'post',
      handler: async (req) => {
        if (!isAdministrator(req.user)) return Response.json({error: 'Nicht erlaubt.'}, {status: 403})
        const body = await req.json?.() as {sourceId?: string; skillId?: string; title?: string} | undefined
        const sourceId = body?.sourceId, skillId = body?.skillId
        if (!sourceId || !skillId || !/^[a-z0-9]+(?:[.-][a-z0-9-]+)+$/.test(skillId)) return Response.json({error: 'Quelle und neue Skill-ID im Namespace angeben.'}, {status: 400})
        const {authoringSkills} = await import('../docs/authoring-skills')
        const source = (await authoringSkills()).find(skill => skill.id === sourceId)
        if (!source) return Response.json({error: 'Mitgelieferter Skill nicht gefunden.'}, {status: 404})
        const existing = await req.payload.find({collection: 'authoring-skills', where: {skillId: {equals: skillId}}, limit: 1, depth: 0, overrideAccess: true, req})
        if (existing.totalDocs) return Response.json({error: 'Diese Skill-ID ist bereits vergeben.'}, {status: 409})
        const created = await req.payload.create({
          collection: 'authoring-skills',
          data: {
            skillId,
            title: body?.title?.trim() || source.title + ' (Kopie)',
            description: source.description,
            scope: 'global',
            status: 'draft',
            baseSkillId: source.id,
            files: source.files.map(file => ({path: file.name, content: file.content, sha256: hash(file.content)})),
          },
          overrideAccess: true,
          req,
        })
        return Response.json({id: created.id, skillId: created.skillId}, {status: 201})
      },
    },
  ],
  fields: [
    {name: 'skillId', label: 'Skill-ID', type: 'text', required: true, unique: true, index: true, admin: {description: 'Namespace-ID, z. B. custom.meine-checkliste. Built-in-IDs bleiben unverändert.'}},
    {name: 'title', label: 'Titel', type: 'text', required: true},
    {name: 'description', label: 'Beschreibung', type: 'textarea', maxLength: 500},
    {name: 'status', label: 'Status', type: 'select', required: true, defaultValue: 'draft', index: true, options: [{value: 'draft', label: 'Entwurf'}, {value: 'published', label: 'Veröffentlicht'}], admin: {description: 'Nur veröffentlichte Skills erscheinen in Portal, MCP und Statik.'}},
    {name: 'scope', label: 'Geltungsbereich', type: 'select', required: true, defaultValue: 'global', options: [{value: 'global', label: 'Alle Systeme'}, {value: 'system', label: 'Ein Design-System'}]},
    {name: 'designSystem', label: 'Design-System', type: 'relationship', relationTo: 'design-systems', admin: {condition: (data) => data.scope === 'system'}},
    {name: 'baseSkillId', label: 'Kopie von', type: 'text', admin: {description: 'Optional: ID des mitgelieferten oder kopierten Skills, aus dem diese Fassung entstand.'}},
    {name: 'revision', label: 'Revision', type: 'text', admin: {readOnly: true, description: 'Inhalts-Hash aller Dateien; wird beim Speichern gesetzt.'}},
    {name: 'files', label: 'Dateien', type: 'array', minRows: 1, maxRows: maxFiles, fields: [
      {name: 'path', label: 'Pfad', type: 'text', required: true},
      {name: 'content', label: 'Markdown', type: 'textarea', required: true, maxLength: maxFileBytes},
      {name: 'sha256', label: 'SHA-256', type: 'text', admin: {readOnly: true, description: 'Wird beim Speichern aus dem Inhalt berechnet.'}},
    ]},
  ],
}
