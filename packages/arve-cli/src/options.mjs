import { parseArgs } from 'node:util'
import manifest from '../package.json' with { type: 'json' }

export const { version, name } = manifest
export class Fault extends Error {
  constructor(message, status = 2) {
    super(message)
    this.status = status
  }
}
export function ensure(condition, message, status) {
  if (!condition) throw new Fault(message, status)
}

const usage = {
  arve: `arve <Befehl> [Optionen]

  init     Ein Storybook oder ein Handbuch einrichten
  dev      Die lokale Vorschau öffnen
  studio   Die private Redaktion starten oder verwalten
  build    Eine statische Leseansicht erzeugen

Mit arve init --help beginnen. Beispiel für eine Vorschau ohne Änderungen
  arve init --dry-run --system atelier --title Atelier --content docs/atelier`,
  init: `arve init [--root <Ordner>] [--system <Kennung> --title <Titel>]
  --content <Ordner>           Handbuch anlegen oder einbinden
  --profile empty|starter      Leere Kapitel (Vorgabe) oder Beispielseiten
  --storybook-url <Adresse>    Laufendes Storybook
  --storybook-dir <Ordner>     Alternativ ein gebautes Storybook
  --ref <Kennung>              Eigene Bibliothekskennung bei Kombination
  --start <Docs-ID>            Sonst erster verfügbarer Eintrag
  --skills yes|no              Autorenanleitungen kopieren (Vorgabe no)
  --studio off|files|git       Redaktion vormerken (Vorgabe off)
  --no-install                 Passende lokale Installation verwenden
  --dry-run                    Nur den Plan zeigen
  --non-interactive            Keine Fragen stellen
  --yes                        Vollständigen Plan ohne Dialog anwenden

Ohne Dialog sind Kennung, Titel, eine Quelle und --yes oder --dry-run nötig.
--dry-run mit Antworten zeigt den Plan direkt, ohne Antworten im Dialog.
  arve init --system atelier --title Atelier --content docs/atelier --dry-run`,
  dev: `arve dev [--config <Datei>] [--port <Nummer>] [--settings <private Datei>]
Startet das Portal auf 127.0.0.1, standardmässig Port 6206.
Starte ein über die URL verknüpftes Storybook separat.
  arve dev --port 6260`,
  studio: `arve studio [--config <Datei>] [--settings <private Datei>]
Verwendet alternativ ARVE_STUDIO_CONFIG. Ein persönliches Konto und
eine private Ablage ausserhalb des Projekts sind erforderlich.
  arve studio --settings ../privat/studio.json
  arve studio admin --help`,
  admin: `arve studio admin <Aktion> [Argumente] [--config <Datei>]
  key                          Persönlichen Zugang im Terminal erzeugen
  validate <Quelle> [Katalog]  Quellen, Vorlage und Prüfsumme anzeigen
  init <Quelle> <neues Ziel>   Verwaltetes Original initialisieren
  check <Einstellungen> <System>
  export <Einstellungen> <System> <neuer Exportordner>
  arve studio admin validate docs/atelier`,
  build: `arve build [--config <Datei>] [--release <Freigabeliste>]
Verwendet alternativ ARVE_RELEASE_FILE. Baut ausschliesslich freigegebene
Quellen. Voreinstellung / und dist/arve. Kein Upload.
  arve build --release ../freigaben/release.json`,
}
const options = {
  init: 'root system title content profile storybook-url storybook-dir ref start studio skills !non-interactive !yes !no-install !dry-run',
  dev: 'config port settings',
  studio: 'config settings',
  admin: 'config',
  build: 'config release',
}

export function parseCommand(argv) {
  const args = [...argv]
  let cmd = args.shift()
  if (!cmd || ['-h', '--help'].includes(cmd)) return { output: usage.arve }
  if (['-v', '--version'].includes(cmd)) return { output: version }
  if (cmd === 'studio' && args[0] === 'admin') {
    args.shift()
    cmd = 'admin'
  }
  ensure(Object.hasOwn(options, cmd), 'Unbekannter Befehl. Mit arve --help die Befehle anzeigen.')
  const flags = { help: { type: 'boolean', short: 'h' }, version: { type: 'boolean', short: 'v' } }
  for (const key of options[cmd].split(' ')) {
    flags[key.replace(/^!/, '')] = { type: key.startsWith('!') ? 'boolean' : 'string' }
  }
  let parsed
  try {
    parsed = parseArgs({
      args,
      options: flags,
      tokens: true,
      allowPositionals: cmd === 'admin',
      strict: true,
    })
  } catch {
    throw new Fault(
      'Unbekannte Option oder fehlender Wert. Bitte arve ' +
        (cmd === 'admin' ? 'studio admin' : cmd) +
        ' --help prüfen.',
    )
  }
  const { values, positionals, tokens } = parsed
  const seen = new Set()
  for (const token of tokens.filter((t) => t.kind === 'option')) {
    ensure(!seen.has(token.name), 'Option --' + token.name + ' doppelt angegeben.')
    ensure(
      token.value !== '' && !/[\u0000-\u001f\u007f]/.test(token.value ?? ''),
      'Ungültiger Wert für --' + token.name + '.',
    )
    seen.add(token.name)
  }
  if (values.help || values.version) return { output: values.version ? version : usage[cmd] }
  return { cmd, values, positionals }
}
