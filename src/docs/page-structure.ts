/**
 * Canonical page structures for every documented design system.
 * The structure is the product contract; content is data and may stay empty.
 */
export const identityFields = ['title', 'slug', 'designSystem', 'pageType'] as const

import type {PageTypeKey} from './page-types'

export type StructureSection = {key: string; label: string; help?: string; required: false}
export type PageStructure = {key: PageTypeKey; label: string; sections: StructureSection[]}

const section = (key: string, label: string, help?: string): StructureSection => ({key, label, ...(help ? {help} : {}), required: false})

export const pageStructures: PageStructure[] = [
  {key: 'overview', label: 'Übersicht', sections: [
    section('purpose', 'Zweck und Einstieg', 'Wofür die Seite da ist und was Lesende hier finden.'),
    section('start', 'Erste Schritte', 'Der direkte Weg in die wichtigsten Kapitel oder Aufgaben.'),
    section('examples', 'Beispiele und Einstiege', 'Typische Fälle, die die Orientierung erleichtern.'),
    section('boundaries', 'Grenzen', 'Was hier bewusst nicht behandelt wird.'),
    section('sources', 'Quellen', 'Herkunft und Belege.'),
  ]},
  {key: 'foundation', label: 'Grundlagen', sections: [
    section('purpose', 'Zweck und Geltungsbereich', 'Welche Entscheidungen dieses Kapitel leitet.'),
    section('roles', 'Rollen und Verwendung', 'Bedeutung und Einsatz der Werte oder Regeln.'),
    section('source', 'Quelle und technische Referenz', 'Woher die Werte stammen.'),
    section('accessibility', 'Barrierefreiheit und Prüfkriterien', 'Was bei Kontrast, Lesbarkeit und Bedienung zu prüfen ist.'),
  ]},
  {key: 'guide', label: 'Leitfaden', sections: [
    section('task', 'Aufgabe und Kontext', 'Welche Arbeit die Lesenden unterstützen.'),
    section('example', 'Beispiel', 'Ein konkreter Fall, an dem die Regel sichtbar wird.'),
    section('rules', 'Regeln und Entscheidungen', 'Verbindliche Entscheidungen und ihre Begründung.'),
    section('states', 'Zustände und Ausnahmen', 'Was sich ändert, wenn etwas fehlt, lädt oder fehlschlägt.'),
    section('sources', 'Quellen', 'Herkunft und Belege.'),
  ]},
  {key: 'layout', label: 'Layout', sections: [
    section('purpose', 'Einsatz und Grenzen', 'Für welche Aufgabe das Layout gedacht ist.'),
    section('regions', 'Bereiche und Inhaltsreihenfolge', 'Welche Bereiche es gibt und in welcher Reihenfolge sie gelesen werden.'),
    section('grid', 'Raster, Container und Abstände', 'Breiten, Raster und Abstände.'),
    section('responsive', 'Umbruch und responsive Regeln', 'Wie sich die Anordnung auf kleinen Flächen verhält.'),
    section('accessibility', 'Lesereihenfolge und Barrierefreiheit', 'Fokus, Lesereihenfolge und Bedienung.'),
  ]},
  {key: 'pattern', label: 'UX-Pattern', sections: [
    section('task', 'Nutzeraufgabe und Kontext', 'Welche Aufgabe die Person lösen will.'),
    section('usage', 'Wann einsetzen und wann vermeiden', 'Entscheidungshilfe für oder gegen das Pattern.'),
    section('flow', 'Ablauf und beteiligte Komponenten', 'Welche Schritte und Bausteine zusammenspielen.'),
    section('states', 'Zustände, Fehler und Wiederherstellung', 'Was bei leeren, laufenden und fehlerhaften Zuständen passiert.'),
    section('accessibility', 'Barrierefreiheit und Prüfkriterien', 'Tastatur, Fokus, Ansage und Prüfpunkte.'),
  ]},
  {key: 'component', label: 'Komponente', sections: [
    section('usage', 'Einsatz und Grenzen', 'Wofür die Komponente gedacht ist und wann nicht.'),
    section('example', 'Beispiel', 'Ein konkretes Beispiel, das die Verwendung zeigt.'),
    section('anatomy', 'Aufbau', 'Welche Teile die Komponente hat und wie sie angeordnet sind.'),
    section('variants', 'Varianten', 'Zulässige Varianten und ihre Bedeutung.'),
    section('states', 'Zustände und Interaktion', 'Leer, lädt, Fehler, Erfolg, deaktiviert und was die Person erlebt.'),
    section('labels', 'Beschriftung', 'Texte, Benennung und Beispiele.'),
    section('keyboard', 'Tastatur und Fokus', 'Erreichbarkeit, Fokusreihenfolge und Tastenkürzel.'),
    section('semantics', 'Semantik und Screenreader', 'Was Assistenztechnik ansagen soll.'),
    section('sources', 'Quellen', 'Herkunft und Belege.'),
  ]},
]

export const universalSection: StructureSection = section('notes', 'Weitere Hinweise', 'Freitext für Besonderheiten. Gilt für jedes System; darf leer bleiben.')

export function structureFor(pageType: string | null | undefined) {
  return pageStructures.find(structure => structure.key === pageType)
}

export function sectionsFor(pageType: string | null | undefined) {
  const structure = structureFor(pageType)
  return structure ? [...structure.sections, universalSection] : []
}
