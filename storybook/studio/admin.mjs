import { runAdmin } from './commands.mjs'
import { StudioError } from './server/files.mjs'

process.umask(0o077)
try {
  console.log(JSON.stringify(await runAdmin(process.argv.slice(2)), null, 2))
} catch (e) {
  console.error(
    e instanceof StudioError
      ? e.message
      : e.name === 'AssertionError'
        ? String(e.message).split('\n')[0].slice(0, 160)
        : 'Bitte Konfiguration, Pfade und Zugriffsrechte prüfen.',
  )
  process.exitCode = 1
}
