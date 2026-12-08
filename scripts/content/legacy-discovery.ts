/** Historical reference-only discovery data; the seed script moves it into published page metadata. */
export const legacyPatternAliases: Record<string, string[]> = {
  'UX-021': ['Gesamtbetrag', 'Gesamtsumme', 'Betrag', 'Zusammenfassung', 'Summen prüfen', 'Folgen', 'Konsequenzen'],
  'UX-024': ['Kostenvergleich', 'Preisvergleich'],
}

export const legacyGuidance = [
  {slug: 'main-sidebar', section: 'ms-rules', synonyms: ['Kosten', 'Gesamtbetrag', 'Zusammenfassung', 'Folgen', 'Konsequenzen'], why: 'Place information needed for a decision in the main task content; this is an editorial task connection, not a cost calculation rule.'},
  {slug: 'formulare-validierung', section: 'goals', synonyms: ['Zusammenfassung', 'ungewisses Ergebnis', 'ungeklärtes Ergebnis', 'ungewiss', 'ungeklärt', 'unbekannt'], why: 'Explain required information and distinguish submitted, confirmed and unknown outcomes; local form examples remain separate.'},
  {slug: 'content-design', section: 'writing-rules', synonyms: [], why: 'Name the next action precisely: checking information and transmitting it are different actions.'},
  {slug: 'content-design', section: 'writing-messages', synonyms: ['ungewisses Ergebnis', 'ungeklärtes Ergebnis', 'ungewiss', 'ungeklärt', 'unbekannt'], why: 'Match messages to known outcome evidence; the project wording and numerical limits belong to the local example.'},
  {slug: 'laden-leer-fehler', section: 'states-rules', synonyms: ['ungewisses Ergebnis', 'ungeklärtes Ergebnis', 'ungewiss', 'ungeklärt', 'unbekannt'], why: 'Distinguish unknown saving results from confirmed failure and offer only available safe next steps.'},
] as const

export const legacyPatternRelations: Record<string, {target: string; section: string; why: string; scope: 'rule'}[]> = {
  'UX-021': [
    {target: 'main-sidebar', section: 'ms-rules', why: 'Kosten und Folgen gehören zum entscheidungsrelevanten Hauptinhalt.', scope: 'rule'},
    {target: 'formulare-validierung', section: 'goals', why: 'Ungewisse Ergebnisse brauchen eine klare Erklärung der Pflichtangaben.', scope: 'rule'},
    {target: 'content-design', section: 'writing-rules', why: 'Prüfen und Übermitteln sind unterschiedliche Handlungen und müssen benannt werden.', scope: 'rule'},
  ],
}
