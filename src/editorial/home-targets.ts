export const homeTargetPaths = [
  ['page', 'primary'],
  ['page', 'secondary'],
  ['flow', 'primary'],
  ['flow', 'secondary'],
  ['components', 'primary'],
  ['foundations', 'primary'],
  ['foundations', 'secondary'],
  ['collaboration', 'primary'],
  ['collaboration', 'secondary'],
  ['example', 'primary'],
] as const

/** Map only declared page relationships, between database IDs and portable snapshot slugs. */
export function mapHomeTargets(value: any, resolve: (target: any) => any): any {
  if (!value) return value
  const result = structuredClone(value)
  for (const [group, key] of homeTargetPaths)
    if (result[group]?.[key] != null) result[group][key] = resolve(result[group][key])
  return result
}
