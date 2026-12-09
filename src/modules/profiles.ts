import {z} from 'zod'
import {pageTemplates} from '../docs/page-templates'
import {arveRegistry} from './native'

export class ProfileFormatError extends Error {}

const pageTypeValues = pageTemplates.map(template => template.key) as [string, ...string[]]
const pageType = z.enum(pageTypeValues.filter(key => key !== 'overview') as [string, ...string[]])
const moduleReference = z.object({
  moduleId: z.string().regex(/^[a-z0-9]+(?:\.[a-z0-9-]+)+$/),
  moduleVersion: z.string().regex(/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/),
  moduleApiVersion: z.number().int().positive(),
}).strict()
const chapter = z.object({
  key: z.string().regex(/^[a-z][a-z0-9-]{0,79}$/),
  title: z.string().trim().min(1).max(200),
  pageType,
  questions: z.array(z.string().trim().min(1).max(500)).min(1).max(20),
  skills: z.array(z.string().regex(/^[a-z0-9][a-z0-9.-]*$/)).max(20).optional(),
  modules: z.array(moduleReference).max(20).optional(),
}).strict()
export const profileSchema = z.object({
  format: z.literal(1),
  id: z.string().regex(/^[a-z0-9]+(?:\.[a-z0-9-]+)+$/),
  version: z.string().regex(/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/),
  chapters: z.array(chapter).min(1).max(100),
}).strict()
export type StructureProfile = z.infer<typeof profileSchema>

/** Declarative structure profile: questions only, validated against the installed module registry. */
export function validateProfile(value: unknown): StructureProfile {
  const result = profileSchema.safeParse(value)
  if (!result.success) throw new ProfileFormatError(result.error.issues.slice(0, 12).map(issue => `${issue.path.join('.') || '$'}: ${issue.message}`).join('\n'))
  const profile = result.data
  const keys = new Set<string>()
  for (const [index, entry] of profile.chapters.entries()) {
    if (keys.has(entry.key)) throw new ProfileFormatError(`chapters.${index}.key: Doppelter Kapitel-Schlüssel ${entry.key}`)
    keys.add(entry.key)
    for (const [position, module] of (entry.modules ?? []).entries()) {
      const installed = arveRegistry.get(module.moduleId)
      if (!installed) throw new ProfileFormatError(`chapters.${index}.modules.${position}: Modul ${module.moduleId} ist nicht installiert.`)
      const compatible = installed.kind === 'package' ? module.moduleVersion === installed.version : module.moduleApiVersion === installed.moduleApiVersion
      if (!compatible) throw new ProfileFormatError(`chapters.${index}.modules.${position}: Modul ${module.moduleId} ist in dieser Fassung nicht kompatibel.`)
    }
  }
  return profile
}
