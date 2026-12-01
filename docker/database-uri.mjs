/** Build a connection URI from runtime properties without logging credentials. */
import { pathToFileURL } from 'node:url'
export function databaseURI(env) {
  if (env.DATABASE_URI) return env.DATABASE_URI
  if (!env.POSTGRES_PASSWORD) throw new Error('Set DATABASE_URI or POSTGRES_PASSWORD.')
  const port = env.POSTGRES_PORT || '5432'
  if (!/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535) throw new Error('POSTGRES_PORT must be between 1 and 65535.')
  const url = new URL('postgresql://postgres')
  url.hostname = env.POSTGRES_HOST || 'postgres'
  url.port = port
  url.username = encodeURIComponent(env.POSTGRES_USER || 'arve')
  url.password = encodeURIComponent(env.POSTGRES_PASSWORD)
  url.pathname = '/' + encodeURIComponent(env.POSTGRES_DB || 'arve')
  return url.href
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { process.stdout.write(databaseURI(process.env)) }
  catch (error) { console.error(error.message); process.exit(1) }
}
