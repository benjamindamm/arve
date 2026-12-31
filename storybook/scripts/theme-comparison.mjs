// The same semantic roles drive specimens, swatches and contrast checks.
export const themeRoles = {
  text: 'Text', muted: 'Zusatztext', surface: 'Fläche', border: 'Feldgrenze', focus: 'Fokus',
  primary: 'Primärfläche', onPrimary: 'Text auf Primärfläche', hover: 'Hover', pressed: 'Gedrückt',
  selected: 'Auswahl', selectedHover: 'Auswahl mit Hover', danger: 'Löschen', onDanger: 'Auf Löschen',
  info: 'Information', success: 'Erfolg', warning: 'Warnung', error: 'Fehler',
}

export function themeIssue(block) {
  const filled = value => typeof value === 'string' && value.trim().length
  if (!Array.isArray(block.themes) || !block.themes.length) return 'Mindestens ein Theme angeben.'
  if (block.messages != null && (typeof block.messages !== 'object' || Array.isArray(block.messages)))
    return 'Meldungen nach Art zuordnen.'
  const seen = new Set()
  for (const theme of block.themes) {
    if (!filled(theme?.name) || seen.has(theme.name)) return 'Themes eindeutig benennen.'
    seen.add(theme.name)
    for (const role of Object.keys(themeRoles))
      if (theme[role] != null && (typeof theme[role] !== 'string' || !/^#[0-9a-f]{6}$/i.test(theme[role])))
        return theme.name + ': ' + role + ' braucht einen sechsstelligen Hexwert.'
    if (!theme.surface || !theme.text) return theme.name + ': Fläche und Text fehlen oder sind unvollständig.'
  }
  for (const key of ['title', 'item', 'detail', 'action', 'toggle', 'field', 'value', 'invalid', 'hint', 'remove'])
    if (block[key] != null && !filled(block[key])) return key + ' muss Text enthalten.'
  for (const role of ['info','success','warning','error'])
    if (block.messages?.[role] != null && !filled(block.messages[role])) return role + ' braucht eine Meldung.'
}
