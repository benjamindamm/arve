/** Same-origin executable examples are allowed only in the explicitly DB-free static publication. */
export function exampleFrameAllowed(renderUrl: string, hostUrl: string, staticPublication = false) {
  try {
    const host = new URL(hostUrl)
    const example = new URL(renderUrl, host)
    if (!['https:', 'http:'].includes(example.protocol) || example.username || example.password) return false
    return staticPublication || example.origin !== host.origin
  } catch { return false }
}
