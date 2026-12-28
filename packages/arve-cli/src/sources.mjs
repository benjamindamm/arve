import { createBook } from '../../../storybook/studio/server/book.mjs'
import { stableTree } from '../../../storybook/studio/server/files.mjs'
import { catalog } from '../../../storybook/scripts/catalog.mjs'
import { ensure, Fault } from './options.mjs'

export function tree(dir, strict = false) {
  try {
    return stableTree(dir, { strict })
  } catch {
    throw new Fault(
      'Handbuchordner prüfen. Nur lesbare Dateien ohne Verknüpfungen und einen stabilen Quellstand verwenden.',
    )
  }
}

export function libraryFor(system, url) {
  if (!system.library) return
  try {
    return catalog({ ...system.library, url })
  } catch {
    throw new Fault('Bibliotheksindex, Zuordnung und Version für ' + system.id + ' prüfen.')
  }
}

export function loadBook(system, files, renderer, url = system.storybook?.url ?? 'http://127.0.0.1') {
  const library = libraryFor(system, url)
  let book
  try {
    book = createBook(files, { id: system.id, renderer, library })
  } catch {
    throw new Fault(
      'Handbuch ' +
        system.id +
        ' prüfen. System, Pflichtkapitel, Dateinamen, YAML und interne Links abgleichen.',
    )
  }
  ensure(
    book.issues.size === 0,
    'Handbuch ' +
      system.id +
      ' · Vorlagen und Bibliotheksverweise prüfen. Eine eingebettete Story benötigt einen passenden library-Eintrag.',
  )
  return { ...book, library }
}
