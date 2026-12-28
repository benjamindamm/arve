import { Fault, parseCommand } from './options.mjs'
import { init } from './init.mjs'
import { dev } from './dev.mjs'
import { admin, connection, studio } from './studio.mjs'
import { build } from './build.mjs'

async function main(argv) {
  const { cmd, values, positionals, output } = parseCommand(argv)
  if (output) return console.log(output)
  if (cmd === 'init') return init(values)
  if (cmd === 'dev') return dev(values, connection)
  if (cmd === 'studio') return studio(values)
  if (cmd === 'admin') return admin(values, positionals)
  if (cmd === 'build') return build(values)
  throw new Fault('Bitte arve --help prüfen.')
}

try {
  await main(process.argv.slice(2))
} catch (error) {
  console.error(
    error instanceof Fault
      ? error.message
      : 'Arve konnte den Vorgang nicht abschliessen. Prüfe die Pfade und Zugriffsrechte.',
  )
  process.exitCode = error instanceof Fault ? error.status : 1
}
