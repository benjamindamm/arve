/**
 * Map a package render URL below the static publication prefix.
 * Shared by the static snapshot reader and the pure example resolution.
 */
export function staticExampleRenderUrl(binding: {packageId: string; packageVersion: string}, entry: {renderUrl: string}, basePath: string) {
  const url = new URL(entry.renderUrl)
  const segments = url.pathname.split('/').filter(Boolean)
  const versionIndex = segments.indexOf(binding.packageVersion)
  const rest = versionIndex >= 0 ? segments.slice(versionIndex + 1) : segments
  const base = `${basePath.replace(/\/+$/, '')}/examples/${encodeURIComponent(binding.packageId)}/${encodeURIComponent(binding.packageVersion)}`
  return `${base}${rest.length ? '/' + rest.map(encodeURIComponent).join('/') : '/'}${url.search}${url.hash}`
}
