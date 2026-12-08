import type {Block} from 'payload'
import {blockSlugPattern, exactVersionPattern, moduleIdPattern, supportedModuleApiVersions, type ExampleCatalogEntry, type ModuleDefinition} from './definition'
import type {BlockSchemaContribution} from './contributions'
import {isPageType} from '../docs/page-types'
import {presentationRendererPattern, presentationInputKinds, type PresentationDescriptor} from './presentations'

export type RegistryIssueCode =
  | 'duplicate-id'
  | 'invalid-id'
  | 'invalid-version'
  | 'unsupported-api-version'
  | 'missing-dependency'
  | 'self-dependency'
  | 'dependency-cycle'
  | 'duplicate-block'
  | 'invalid-block-slug'
  | 'undeclared-block'
  | 'invalid-example'
  | 'duplicate-example'
  | 'invalid-presentation'
  | 'duplicate-presentation'
  | 'missing-presentation-dependency'
export type RegistryIssue = {code: RegistryIssueCode; message: string}
export type ModuleRegistry = {
  definitions: readonly ModuleDefinition[]
  get(id: string): ModuleDefinition | undefined
  blockOwner(slug: string): string | undefined
  ownsBlock(slug: string): boolean
  /** Payload block definitions in registration order. */
  contentBlocks(): readonly Block[]
  blockContribution(slug: string): BlockSchemaContribution | undefined
  /** Published semantic text for a contributed block, if the module provides one. */
  semanticText(block: {blockType: string} & Record<string, unknown>): string | undefined
  exampleOptions(system: string): readonly ExampleCatalogEntry[]
  example(system: string, value: string): ExampleCatalogEntry | undefined
  examples(): readonly ExampleCatalogEntry[]
  presentations(): readonly PresentationDescriptor[]
  presentation(id: string, version?: string): PresentationDescriptor | undefined
  presentationsFor(pageType: string): readonly PresentationDescriptor[]
}

export function validateModuleDefinitions(definitions: readonly ModuleDefinition[]): RegistryIssue[] {
  const issues: RegistryIssue[] = []
  const ids = new Set<string>()
  const blocks = new Map<string, string>()
  const examples = new Set<string>()
  const presentationKeys = new Set<string>()
  for (const def of definitions) {
    if (!moduleIdPattern.test(def.id)) issues.push({code: 'invalid-id', message: `Ungültige Modul-ID: ${def.id}`})
    if (ids.has(def.id)) issues.push({code: 'duplicate-id', message: `Doppelte Modul-ID: ${def.id}`})
    ids.add(def.id)
    if (!exactVersionPattern.test(def.version)) issues.push({code: 'invalid-version', message: `Keine exakte Version: ${def.id}@${def.version}`})
    if (!(supportedModuleApiVersions as readonly number[]).includes(def.moduleApiVersion)) {
      issues.push({code: 'unsupported-api-version', message: `Nicht unterstützte moduleApiVersion ${def.moduleApiVersion} in ${def.id}`})
    }
    for (const dep of def.dependsOn ?? []) {
      if (dep === def.id) issues.push({code: 'self-dependency', message: `Modul ${def.id} hängt von sich selbst ab`})
      else if (!definitions.some(other => other.id === dep)) issues.push({code: 'missing-dependency', message: `Modul ${def.id} benötigt fehlendes Modul ${dep}`})
    }
    for (const slug of def.blocks ?? []) {
      if (!blockSlugPattern.test(slug)) issues.push({code: 'invalid-block-slug', message: `Ungültiger Block-Slug ${slug} in ${def.id}`})
      const owner = blocks.get(slug)
      if (owner) issues.push({code: 'duplicate-block', message: `Block-Slug ${slug} wird von ${owner} und ${def.id} beansprucht`})
      else blocks.set(slug, def.id)
    }
    for (const contribution of def.contentBlocks ?? []) {
      if (!(def.blocks ?? []).includes(contribution.slug)) {
        issues.push({code: 'undeclared-block', message: `Block-Beitrag ${contribution.slug} fehlt in der Besitzliste von ${def.id}`})
      }
    }
    for (const example of def.examples ?? []) {
      if (!/^[a-z][a-z0-9-]{0,79}$/.test(example.system) || !/^[a-z0-9][a-z0-9-]{0,79}$/.test(example.value) || !example.label.trim()) {
        issues.push({code: 'invalid-example', message: `Ungültiger Beispiel-Eintrag ${example.system}/${example.value} in ${def.id}`})
      }
      const key = `${example.system}|${example.value}`
      if (examples.has(key)) issues.push({code: 'duplicate-example', message: `Doppelter Beispiel-Eintrag ${key}`})
      examples.add(key)
    }
    for (const presentation of def.presentations ?? []) {
      const key = `${presentation.id}@${presentation.version}`
      if (!/^[a-z0-9]+(?:\.[a-z0-9-]+)+$/.test(presentation.id)) {
        issues.push({code: 'invalid-presentation', message: `Ungültige Darstellungs-ID ${presentation.id} in ${def.id}`})
      }
      if (!/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(presentation.version)) {
        issues.push({code: 'invalid-presentation', message: `Keine exakte Darstellungsversion ${key}`})
      }
      if (presentationKeys.has(key)) issues.push({code: 'duplicate-presentation', message: `Doppelte Darstellung ${key}`})
      presentationKeys.add(key)
      if (!presentation.label.trim()) issues.push({code: 'invalid-presentation', message: `Darstellung ${key} braucht eine Bezeichnung`})
      if (!presentation.supportedPageTypes.length || presentation.supportedPageTypes.some(pageType => !isPageType(pageType))) {
        issues.push({code: 'invalid-presentation', message: `Darstellung ${key} nennt einen unbekannten Seitentyp`})
      }
      if (!(presentationInputKinds as readonly string[]).includes(presentation.input)) {
        issues.push({code: 'invalid-presentation', message: `Darstellung ${key} nennt eine unbekannte Eingabeform`})
      }
      if (!presentationRendererPattern.test(presentation.renderer)) {
        issues.push({code: 'invalid-presentation', message: `Darstellung ${key} hat keinen gültigen Renderer-Schlüssel`})
      }
      for (const dependency of presentation.requiredModules ?? []) {
        if (!definitions.some(other => other.id === dependency)) {
          issues.push({code: 'missing-presentation-dependency', message: `Darstellung ${key} benötigt fehlendes Modul ${dependency}`})
        }
      }
    }
  }
  const byId = new Map(definitions.map(def => [def.id, def]))
  const visiting = new Set<string>()
  const done = new Set<string>()
  const visit = (id: string, path: string[]) => {
    if (done.has(id)) return
    if (visiting.has(id)) {
      issues.push({code: 'dependency-cycle', message: `Zyklische Abhängigkeit: ${[...path, id].join(' → ')}`})
      return
    }
    visiting.add(id)
    for (const dep of byId.get(id)?.dependsOn ?? []) if (dep !== id && byId.has(dep)) visit(dep, [...path, id])
    visiting.delete(id)
    done.add(id)
  }
  for (const def of definitions) visit(def.id, [])
  return issues
}

export function createRegistry(definitions: readonly ModuleDefinition[]): ModuleRegistry {
  const issues = validateModuleDefinitions(definitions)
  if (issues.length) throw new Error(`Ungültige Modulregistrierung:\n${issues.map(issue => `- ${issue.message}`).join('\n')}`)
  const byId = new Map(definitions.map(def => [def.id, def]))
  const blocks = new Map<string, string>()
  const contributions = new Map<string, BlockSchemaContribution>()
  const exampleEntries = definitions.flatMap(def => def.examples ?? [])
  const presentationEntries = definitions.flatMap(def => def.presentations ?? [])
  for (const def of definitions) {
    for (const slug of def.blocks ?? []) blocks.set(slug, def.id)
    for (const contribution of def.contentBlocks ?? []) contributions.set(contribution.slug, contribution)
  }
  return {
    definitions,
    get: id => byId.get(id),
    blockOwner: slug => blocks.get(slug),
    ownsBlock: slug => blocks.has(slug),
    contentBlocks: () => definitions.flatMap(def => (def.contentBlocks ?? []).map(contribution => contribution.definition)),
    blockContribution: slug => contributions.get(slug),
    semanticText: block => contributions.get(block.blockType)?.semantic(block),
    exampleOptions: system => exampleEntries.filter(entry => entry.system === system),
    example: (system, value) => exampleEntries.find(entry => entry.system === system && entry.value === value),
    examples: () => exampleEntries,
    presentations: () => presentationEntries,
    presentation: (id, version) => {
      const matches = presentationEntries.filter(presentation => presentation.id === id && (!version || presentation.version === version))
      return matches.length === 1 ? matches[0] : undefined
    },
    presentationsFor: pageType => presentationEntries.filter(presentation => (presentation.supportedPageTypes as readonly string[]).includes(pageType)),
  }
}
