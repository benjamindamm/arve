import assert from 'node:assert/strict'

export function validateTypeSpecimen(data, file) {
  const check = (ok, field) => assert(ok, file + ': ungültige Schriftprobe (' + field + ')')
  const text = value => typeof value === 'string' && value.trim()
  const number = value => Number.isFinite(value) && value > 0
  check(Array.isArray(data.families) && data.families.length && text(data.title), 'families')
  const names = new Set()
  for (const family of data.families) {
    check(text(family?.name) && text(family.sample) && !names.has(family.name), 'name, sample')
    names.add(family.name)
    check(Array.isArray(family.faces) && family.faces.length, 'faces')
    const variants = new Set()
    for (const face of family.faces) {
      const key = face?.weight + '/' + (face?.style ?? 'normal')
      check(number(face?.weight) && face.weight <= 1000 && ['normal','italic'].includes(face.style ?? 'normal') && !variants.has(key), 'weight, style')
      variants.add(key)
      if (face.file != null) {
        check(text(data.fontRoot) && /^[\w-]+(?:\/[\w-]+)*$/.test(data.fontRoot) &&
          text(face.file) && /^[\w-]+\.(woff2?|ttf|otf)$/i.test(face.file), 'Schriftdatei')
      }
    }
    check(family.faces.every(face => !!face.file === !!family.faces[0].file), 'Schriftdateien')
  }
  for (const section of [data.reading, data.numbers, data.contrast, ...(data.scale ?? [])]) {
    if (section?.family) check(names.has(section.family), 'family')
  }
  for (const row of data.scale ?? []) {
    const family = data.families.find(f => f.name === row?.family) ?? data.families[0]
    check(text(row?.role) && text(row.sample) && number(row.size) && number(row.height) &&
      family.faces.some(face => face.weight === row.weight && (face.style ?? 'normal') === (row.style ?? 'normal')), 'scale')
  }
  if (data.reading) check(Array.isArray(data.reading.paragraphs) && data.reading.paragraphs.every(text), 'paragraphs')
  if (data.numbers) check(Array.isArray(data.numbers.rows) && data.numbers.rows.every(row =>
    Array.isArray(row) && row.length === 2 && row.every(text)), 'rows')
  if (data.contrast) check(['alternative','title','sample','body'].every(k => text(data.contrast[k])), 'contrast')
}
