export type Action = 'publish' | 'approve' | 'clarify'
export function parseAction(value: unknown) {
  if (!value || typeof value !== 'object') return
  const { action, note, stamp } = value as Record<string, unknown>
  if (action !== 'publish' && action !== 'approve' && action !== 'clarify') return
  if (typeof stamp !== 'string' || !/^[a-f0-9]{64}$/.test(stamp)) return
  if (action === 'clarify' && (typeof note !== 'string' || !note.trim() || note.length > 2000)) return
  return { action, stamp, note: action === 'clarify' ? String(note).trim() : '' }
}
