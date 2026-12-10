/**
 * Map a package render URL below a public static-example base.
 * The base may be root-relative (`/examples`) or an absolute HTTPS origin.
 */
export function exampleRenderUrlAtBase(binding: {packageId: string; packageVersion: string}, entry: {renderUrl: string}, examplesBase: string) {
  const url = new URL(entry.renderUrl)
  const segments = url.pathname.split('/').filter(Boolean)
  const versionIndex = segments.indexOf(binding.packageVersion)
  const rest = versionIndex >= 0 ? segments.slice(versionIndex + 1) : segments
  const base = examplesBase.replace(/\/+$/, '')
  return `${base}/${encodeURIComponent(binding.packageId)}/${encodeURIComponent(binding.packageVersion)}${rest.length ? '/' + rest.map(encodeURIComponent).join('/') : '/'}${url.search}${url.hash}`
}

/** Static export: the publication base path plus `/examples`. */
export function staticExampleRenderUrl(binding: {packageId: string; packageVersion: string}, entry: {renderUrl: string}, basePath: string) {
  return exampleRenderUrlAtBase(binding, entry, `${basePath.replace(/\/+$/, '')}/examples`)
}

/** Validate a deployment-provided examples base. Paths must be root-relative; origins must be HTTPS. */
export function normalizeExamplesBase(value: string) {
  const trimmed = value.trim()
  if (!trimmed) throw Error('ARVE_EXAMPLE_PUBLIC_BASE ist leer.')
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed.replace(/\/+$/, '')
  let url: URL
  try { url = new URL(trimmed) } catch { throw Error('ARVE_EXAMPLE_PUBLIC_BASE ist weder ein Pfad noch eine gültige URL.') }
  if (url.protocol !== 'https:') throw Error('ARVE_EXAMPLE_PUBLIC_BASE muss HTTPS oder ein root-relativer Pfad sein.')
  if (url.username || url.password || url.search || url.hash || !url.pathname) throw Error('ARVE_EXAMPLE_PUBLIC_BASE darf keine Zugangsdaten, Query, Fragment oder leeren Pfad enthalten.')
  return url.href.replace(/\/+$/, '')
}
