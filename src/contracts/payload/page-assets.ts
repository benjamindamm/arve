import {APIError, type CollectionBeforeChangeHook, type CollectionConfig, type Endpoint, type Field, type PayloadRequest} from 'payload'
import {hasSystemRole, isAdministrator, relationID} from '../../access/permissions'
import {buildAssetSet, type AssetFileInput, type StoredAssetFile} from '../page-assets'
import {componentManifest, componentManifestBytes, isContractField, validateFieldUploads, type ContractFieldKey} from '../structured-assets'
import {assetSetBelongsToSystem} from '../asset-set-access'
import {publishedModuleState} from '../../modules/publication-state'

export const contractAssetStatuses = [
  {value: 'complete', label: 'Vollständige Contract-Struktur'},
  {value: 'draft', label: 'Entwurf'},
  {value: 'unstructured', label: 'Ohne Contract-Struktur'},
] as const

/**
 * Immutable, database-backed contract files for one component page.
 * Files never touch the library folder or the contract registry.
 */
export const ContractAssetSets: CollectionConfig = {
  slug: 'contract-asset-sets',
  labels: {singular: 'Contract-Dateisatz', plural: 'Contract-Dateisätze'},
  admin: {
    group: 'Erweiterungen',
    useAsTitle: 'label',
    defaultColumns: ['page', 'component', 'revision', 'fileCount', 'createdAt'],
    description: 'Datenbankgestützte Contract-Dateien pro Komponentenseite. Sätze sind unveränderlich und werden nur über die Komponentenseite hochgeladen.',
  },
  access: {
    read: ({req}) => isAdministrator(req.user),
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  indexes: [{fields: ['page', 'revision'], unique: true}],
  hooks: {beforeChange:[async ({data,originalDoc,req}) => {
    const existing = relationID(originalDoc?.designSystem)
    if (existing !== undefined) {
      if (data.designSystem != null && relationID(data.designSystem) !== existing) throw new APIError('Die Systemzuordnung eines Dateisatzes ist unveränderlich.',403)
      data.designSystem = existing
      return data
    }
    const source = relationID(data.page ?? originalDoc?.page)
    const page = source ? await req.payload.findByID({collection:'pages',id:source,depth:0,draft:true,overrideAccess:true,disableErrors:true,req}) : undefined
    const system = relationID(page?.designSystem)
    if (system === undefined || data.designSystem != null && relationID(data.designSystem) !== system) throw new APIError('Ein neuer Dateisatz benötigt eine Ursprungsseite im zugeordneten System.',400)
    data.designSystem = system
    return data
  }]},
  fields: [
    {name:'designSystem',label:'Design-System',type:'relationship',relationTo:'design-systems',index:true,admin:{readOnly:true,description:'Dauerhafte Zuordnung, unabhängig von der Ursprungsseite.'}},
    {name: 'page', type: 'relationship', relationTo: 'pages', index: true, admin: {readOnly: true, description: 'Ursprungsseite des Uploads. Eine Seite kann denselben Satz nach dem Duplizieren weiterverwenden.'}},
    {name: 'component', type: 'text', required: true, index: true, admin: {readOnly: true}},
    {name: 'label', type: 'text', admin: {readOnly: true}},
    {name: 'revision', type: 'text', required: true, index: true, admin: {readOnly: true, description: 'SHA-256 über Pfad, Datei-Hash und Grösse. Keine Bibliotheksrevision.'}},
    {name: 'files', type: 'json', required: true, admin: {hidden: true, readOnly: true}},
    {name: 'sources', type: 'json', admin: {hidden: true, readOnly: true}},
    {name: 'status', type: 'select', options: contractAssetStatuses.map(({value, label}) => ({value, label})), defaultValue: 'unstructured', required: true, admin: {readOnly: true}},
    {name: 'fileCount', type: 'number', required: true, min: 0, admin: {readOnly: true}},
    {name: 'totalBytes', type: 'number', required: true, min: 0, admin: {readOnly: true}},
    {name: 'note', type: 'textarea', maxLength: 2000, admin: {readOnly: true}},
    {name: 'basedOn', type: 'relationship', relationTo: 'contract-asset-sets', admin: {readOnly: true, description: 'Vorheriger Satz, wenn die Dateien zusammengeführt wurden.'}},
    {name: 'uploadedBy', type: 'relationship', relationTo: 'users', admin: {readOnly: true}},
  ],
}

/** Hidden page pin plus the admin-only upload field on component pages. */
export const pageContractAssetFields: Field[] = [
  {
    name: 'contractUpload',
    type: 'ui',
    admin: {
      components: {Field: '/src/contracts/payload/contract-upload#ContractUpload'},
      condition: (_, siblings) => siblings.pageType === 'component',
    },
  },
  {name: 'contractAssets', type: 'relationship', relationTo: 'contract-asset-sets', index: true, admin: {hidden: true}},
]

/**
 * A pin may be reused by a duplicate inside the same system, never to expose
 * another system's draft files. Trusted imports create their own local sets.
 */
export const validatePageContractAssets: CollectionBeforeChangeHook = async ({data, originalDoc, req}) => {
  const value = Object.hasOwn(data, 'contractAssets') ? data.contractAssets : originalDoc?.contractAssets
  if (!value) return data
  const id = relationID(value)
  if (!id) throw new APIError('Der Contract-Dateisatz ist ungültig.', 400)
  const set = await req.payload.findByID({
    collection: 'contract-asset-sets', id, depth: 0, overrideAccess: true, disableErrors: true, req,
  })
  if (!set) throw new APIError('Der verknüpfte Contract-Dateisatz ist nicht verfügbar.', 400)
  if (!Array.isArray(set.files) || !set.files.length) throw new APIError('Der verknüpfte Contract-Dateisatz enthält keine Dateien.', 400)
  const system = relationID(data.designSystem ?? originalDoc?.designSystem)
  if (system === undefined || !await assetSetBelongsToSystem(req.payload, set, system, req)) {
    throw new APIError('Contract-Dateisätze müssen aus demselben Design-System stammen. Für ein anderes System die Dateien kopieren oder importieren.', 403)
  }
  if (req.user && !hasSystemRole(req.user, system, 'author')) throw new APIError('Keine Berechtigung für diesen Contract-Dateisatz.', 403)
  if (id !== relationID(originalDoc?.contractAssets) && !(req.context as any)?.arveModuleMigration && !(req.context as any)?.arveReferenceSeed) await requireContractModule(req,system)
  return data
}

async function requireContractModule(req: PayloadRequest, system: number) {
  const state = await publishedModuleState(req.payload,system)
  if (state.modules.find(module => module.moduleId === 'arve.ui-contracts')?.state !== 'enabled') throw new APIError('UI Contracts ist für dieses System nicht aktiv.',403)
}

function requireAdministrator(req: PayloadRequest) {
  if (!req.user) throw new APIError('Anmeldung erforderlich.', 403)
  if (!isAdministrator(req.user)) throw new APIError('Nur Administratoren können Contract-Dateien verwalten.', 403)
}

function pageFromQuery(req: PayloadRequest) {
  const value = new URL(req.url!).searchParams.get('page')
  if (!value || !/^\d+$/.test(value)) throw new APIError('Bitte eine gespeicherte Komponentenseite wählen.', 400)
  return Number(value)
}

async function loadComponentPage(req: PayloadRequest, id: number) {
  const page = await req.payload.findByID({collection: 'pages', id, depth: 0, draft: true, overrideAccess: true, disableErrors: true, req})
  if (!page) throw new APIError('Seite nicht gefunden.', 404)
  if (page.pageType !== 'component' || !page.component) throw new APIError('Contract-Dateien sind nur für Komponentenseiten verfügbar.', 400)
  return page
}

function setMetadata(set: any) {
  const files = Array.isArray(set.files) ? set.files as StoredAssetFile[] : []
  return {
    id: set.id,
    label: set.label ?? set.component,
    component: set.component,
    revision: set.revision,
    status: set.status,
    fileCount: set.fileCount,
    totalBytes: set.totalBytes,
    note: set.note ?? null,
    basedOn: relationID(set.basedOn) ?? null,
    uploadedBy: relationID(set.uploadedBy) ?? null,
    createdAt: set.createdAt,
    files: files.map(file => ({path: file.path, sha256: file.sha256, size: file.size, encoding: file.encoding, mime: file.mime})),
  }
}

const noStore = {'Cache-Control': 'private, no-store'}

/** Admin-only history for one component page. File contents are never returned here. */
export const contractAssetOptions: Endpoint = {
  path: '/contract-assets/options',
  method: 'get',
  handler: async req => {
    requireAdministrator(req)
    const page = await loadComponentPage(req, pageFromQuery(req))
    const currentID = relationID(page.contractAssets)
    const result = await req.payload.find({
      collection: 'contract-asset-sets',
      where: {page: {equals: page.id}},
      sort: '-createdAt', pagination: false, depth: 0, overrideAccess: true, req,
    })
    let sets = result.docs
    if (currentID && !sets.some(set => set.id === currentID)) {
      const current = await req.payload.findByID({collection: 'contract-asset-sets', id: currentID, depth: 0, overrideAccess: true, disableErrors: true, req})
      if (current) sets = [current, ...sets]
    }
    return Response.json({
      page: {id: page.id, title: page.title, component: page.component, pageType: page.pageType, contractAssets: currentID ?? null},
      sets: sets.map(setMetadata),
    }, {headers: noStore})
  },
}

/** Create an immutable set; the page is deliberately not changed here. */
export const contractAssetUpload: Endpoint = {
  path: '/contract-assets/upload',
  method: 'post',
  handler: async req => {
    requireAdministrator(req)
    const page = await loadComponentPage(req, pageFromQuery(req))
    const request = req as PayloadRequest & {formData?: () => Promise<FormData>}
    await requireContractModule(req,relationID(page.designSystem)!)
    if (typeof request.formData !== 'function') throw new APIError('Der Upload konnte nicht gelesen werden.', 400)
    const form = await request.formData()
    const uploaded = form.getAll('files').filter((value): value is File => typeof value === 'object' && value !== null && 'arrayBuffer' in value)
    let paths: unknown
    try { paths = JSON.parse(String(form.get('paths') ?? '[]')) }
    catch { throw new APIError('Die Dateipfade konnten nicht gelesen werden.', 400) }
    if (!Array.isArray(paths) || paths.some(value => typeof value !== 'string') || paths.length !== uploaded.length) {
      throw new APIError('Dateien und Pfade passen nicht zusammen.', 400)
    }
    if (!uploaded.length) throw new APIError('Bitte mindestens eine Datei auswählen.', 400)
    const mode = form.get('mode') === 'replace' ? 'replace' : 'merge'
    const note = String(form.get('note') ?? '').trim().slice(0, 2000)
    const label = String(form.get('label') ?? page.title).trim().slice(0, 200) || page.title
    const fieldsValue = form.get('fields')
    let fields: unknown[] | undefined
    if (fieldsValue != null) {
      try { fields = JSON.parse(String(fieldsValue)) }
      catch { throw new APIError('Die Feldzuordnung konnte nicht gelesen werden.', 400) }
      if (!Array.isArray(fields) || fields.length !== uploaded.length || fields.some(value => !isContractField(value))) {
        throw new APIError('Die Feldzuordnung passt nicht zu den Dateien.', 400)
      }
    }
    let inputs: AssetFileInput[] = []
    for (let index = 0; index < uploaded.length; index++) {
      inputs.push({path: String(paths[index]), bytes: Buffer.from(await uploaded[index].arrayBuffer())})
    }
    const currentID = relationID(page.contractAssets)
    let baseFiles: StoredAssetFile[] = []
    if (mode === 'merge' && currentID) {
      const base = await req.payload.findByID({collection: 'contract-asset-sets', id: currentID, depth: 0, overrideAccess: true, disableErrors: true, req})
      if (base && Array.isArray(base.files)) baseFiles = base.files as StoredAssetFile[]
    }
    if (fields) {
      // Prescribed ui-contracts fields: validate filenames per domain and generate component.json.
      let structured: AssetFileInput[]
      try {
        structured = validateFieldUploads(inputs.map((input, index) => ({field: fields[index] as ContractFieldKey, path: input.path, bytes: input.bytes})))
      } catch (error) { throw new APIError(error instanceof Error ? error.message : 'Die Contract-Dateien passen nicht zu den Feldern.', 400) }
      const mergedPaths = mode === 'merge' ? baseFiles.map(file => file.path) : []
      const manifest = componentManifest([...new Set([...mergedPaths, ...structured.map(input => input.path)])])
      inputs = [...structured, {path: 'component.json', bytes: componentManifestBytes(manifest)}]
    }
    let draft
    try { draft = buildAssetSet(inputs, {baseFiles, mode}) }
    catch (error) { throw new APIError(error instanceof Error ? error.message : 'Der Dateisatz konnte nicht geprüft werden.', 400) }
    const existing = await req.payload.find({
      collection: 'contract-asset-sets',
      where: {and: [{page: {equals: page.id}}, {revision: {equals: draft.revision}}]},
      limit: 1, depth: 0, overrideAccess: true, req,
    })
    if (existing.docs[0]) return Response.json({mode: 'reused', set: setMetadata(existing.docs[0]), warnings: draft.warnings}, {headers: noStore})
    const set = await req.payload.create({
      collection: 'contract-asset-sets',
      data: {
        page: page.id,
        component: page.component!,
        label,
        revision: draft.revision,
        files: draft.files,
        sources: draft.sources,
        status: draft.status,
        fileCount: draft.fileCount,
        totalBytes: draft.totalBytes,
        note: note || undefined,
        basedOn: currentID ?? undefined,
        uploadedBy: req.user!.id,
      },
      depth: 0, overrideAccess: true, req,
    })
    return Response.json({mode: 'created', set: setMetadata(set), warnings: draft.warnings}, {headers: noStore})
  },
}
