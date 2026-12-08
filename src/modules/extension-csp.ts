import type {LoadedPackage} from './package-intake'
import {packageOrigins} from './package-intake'

export class ExtensionCspError extends Error {}

function normalizeOrigin(value: string) {
  let url: URL
  try { url = new URL(value) }
  catch { throw new ExtensionCspError('Ungültige Origin: ' + value) }
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]'
  if (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) throw new ExtensionCspError('Beispiel- und Arve-Origins müssen HTTPS sein (localhost ausgenommen): ' + value)
  if (url.username || url.password) throw new ExtensionCspError('Origins dürfen keine Zugangsdaten enthalten: ' + value)
  if (url.pathname !== '/' || url.search || url.hash) throw new ExtensionCspError('Nur eine Origin ohne Pfad, Query oder Fragment ist erlaubt: ' + value)
  return url.origin
}

export function normalizeOrigins(values: readonly string[]) {
  const origins = [...new Set(values.map(normalizeOrigin))]
  if (!origins.length) throw new ExtensionCspError('Mindestens eine Arve-Origin ist erforderlich.')
  return origins
}

/** Headers the example origin operator must send; frame-ancestors cannot be enforced by a meta tag. */
export function exampleOriginPolicy(exampleOrigin: string, arveOrigins: readonly string[]) {
  const origin = normalizeOrigin(exampleOrigin)
  const ancestors = normalizeOrigins(arveOrigins)
  const csp = [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "media-src 'self'",
    "connect-src 'self'",
    "worker-src 'none'",
    "object-src 'none'",
    `frame-ancestors ${ancestors.join(' ')}`,
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ')
  return {
    origin,
    headers: {
      'Content-Security-Policy': csp,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    },
  }
}

/** Host-side directive to merge into the Arve deployment policy; the app's other directives stay untouched. */
export function hostFrameDirective(packages: readonly LoadedPackage[], allowedOrigins: readonly string[] = []) {
  const origins = [...new Set([...packageOrigins(packages), ...allowedOrigins].map(normalizeOrigin))]
  return {directive: 'frame-src', value: origins.length ? origins.join(' ') : "'none'", origins}
}

export function buildExtensionCsp(packages: readonly LoadedPackage[], arveOrigins: readonly string[], allowedOrigins: readonly string[] = []) {
  const origins = [...new Set([...packageOrigins(packages), ...allowedOrigins].map(normalizeOrigin))]
  return {
    arveOrigins: normalizeOrigins(arveOrigins),
    examples: origins.map(origin => exampleOriginPolicy(origin, arveOrigins)),
    host: hostFrameDirective(packages, allowedOrigins),
  }
}
