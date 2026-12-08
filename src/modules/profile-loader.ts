import {readdir, readFile, stat} from 'node:fs/promises'
import {join, resolve} from 'node:path'
import {authoringSkills} from '../docs/authoring-skills'
import {ProfileFormatError, validateProfile, type StructureProfile} from './profiles'

/** Read-only intake: every JSON file is validated as a complete profile before use. */
export async function loadProfiles(directory: string): Promise<StructureProfile[]> {
  const entries = await readdir(directory, {withFileTypes: true})
  const files: string[] = []
  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith('.json')) files.push(join(directory, entry.name))
    else if (entry.isDirectory()) {
      for (const child of await readdir(join(directory, entry.name), {withFileTypes: true})) {
        if (child.isFile() && child.name.endsWith('.json')) files.push(join(directory, entry.name, child.name))
      }
    }
  }
  files.sort((a, b) => a.localeCompare(b))
  const profiles: StructureProfile[] = []
  const seen = new Set<string>()
  for (const file of files) {
    const name = file.slice(directory.length + 1)
    let value: unknown
    try {
      value = JSON.parse(await readFile(file, 'utf8'))
    } catch {
      throw new ProfileFormatError(`${name}: Ungültiges JSON.`)
    }
    const profile = validateProfile(value)
    const skillIds = new Set((await authoringSkills()).map(skill => skill.id))
    for (const [index, chapter] of profile.chapters.entries()) {
      for (const skill of chapter.skills ?? []) if (!skillIds.has(skill)) throw new ProfileFormatError(`${name}: chapters.${index}.skills: Skill ${skill} ist nicht installiert.`)
    }
    const key = `${profile.id}@${profile.version}`
    if (seen.has(key)) throw new ProfileFormatError(`${name}: Doppeltes Profil ${key}.`)
    seen.add(key)
    profiles.push(profile)
  }
  return profiles
}

export function profileDirectories() {
  const extra = (process.env.ARVE_STRUCTURE_PROFILES ?? '').split(':').filter(Boolean)
  return [resolve('profiles'), ...extra.map(directory => resolve(directory))]
}

/** Built-in profiles ship with the image; additional directories are deployment-controlled. */
export async function loadArveProfiles(): Promise<StructureProfile[]> {
  const profiles: StructureProfile[] = []
  for (const directory of profileDirectories()) {
    try {
      await stat(directory)
    } catch {
      continue
    }
    profiles.push(...await loadProfiles(directory))
  }
  return profiles
}
