// The examples use one public contact address. They check its form, never deliverability.
const addressPattern =
  /^[a-z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i

export function addressError(raw) {
  const value = raw.trim()
  if (!value) return 'Gib eine E-Mail-Adresse ein.'
  const [user, domain] = value.split('@')
  if (value.includes('..')) return 'Ersetze den doppelten Punkt durch einen einzelnen.'
  if (user.startsWith('.')) return 'Entferne den Punkt am Anfang.'
  if (user.endsWith('.') && domain) return 'Entferne den Punkt vor dem @.'
  if (domain?.startsWith('.')) return 'Entferne den Punkt nach dem @.'
  if (domain?.endsWith('.')) return 'Entferne den Punkt am Ende.'
  if (!addressPattern.test(value)) return 'Gib eine vollständige Adresse ein, etwa lea@example.ch.'
  return ''
}
