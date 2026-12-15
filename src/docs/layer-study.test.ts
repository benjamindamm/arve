import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createElement, type ComponentProps } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { LayerStudy } from './layer-study'
import { BreakableTitle } from './breakable-title'

type Study = ComponentProps<typeof LayerStudy>
function render(blockName: string, rows: string[][]) {
  const data: Study = {
    blockName,
    blockType: 'workflowStudy',
    title: 'Ziel und Lage',
    summary: 'Welche Ebene ist oben?',
    steps: rows.map(([key, title, description, next]) => ({ key, title, description, next, tone: 'normal' })),
    caption: 'Der Fokus folgt der Aufgabe.',
    source: 'Lokale Studie',
  }
  const html = renderToStaticMarkup(createElement(LayerStudy, data))
  assert.equal(html.split('<figure>').length - 1, rows.length)
  assert.doesNotMatch(html, /<(button|input|select|details)\b|tabindex=|role="(tab|dialog)"/i)
  return html
}
test('data, not the system, defines the anchored and blocking surfaces and both dialog decisions', () => {
  for (const [action, scope] of [
    ['Archivieren', 'Projekt'],
    ['Exportieren', 'Bericht'],
  ]) {
    const html = render('layer-comparison', [
      ['popover', 'Kontext', 'Details', 'Im Mai'],
      ['sheet', 'Aufgabe', scope, 'Monat\nQuartal'],
      ['dialog', 'Frage', scope + ' wählen?\nJetzt prüfen', 'Abbrechen\n' + action],
    ])
    assert.match(html, /data-layer="popover" data-modal="false"/)
    assert.match(html, /data-layer="sheet" data-modal="true"/)
    assert.match(html, /data-layer="dialog" data-modal="true"/)
    assert.ok(html.includes(scope + ' wählen?') && html.includes('Jetzt prüfen'))
    assert.ok(html.includes('<span>Abbrechen</span><span>' + action + '</span>'))
  }
})
test('a list shows the same selection as the field and preserves the surrounding layer', () => {
  const html = render('layer-sequence', [
    ['menu', 'Am Auslöser', 'Aktionen', 'Format wählen'],
    ['field', 'Ausgangslage', 'Ausgabe', 'Format\nPDF'],
    ['options', 'Auswahl', 'Ausgabe', 'Format\r\nPDF\r\nCSV'],
  ])
  assert.equal(html.split('>PDF<').length - 1, 3)
  assert.ok(html.includes('>CSV<'))
  assert.equal(html.split('data-focus="true"').length - 1, 2)
  assert.match(html, /class="ls-list"/)
})
test('an incomplete option list or unknown kind falls back to its text without active controls', () => {
  const html = render('layer-sequence', [
    ['options', 'Feld', 'Dokument', 'Format'],
    ['unbekannt', 'Plan', 'Kurs', 'Juni'],
  ])
  for (const text of ['Feld', 'Dokument', 'Format', 'Plan', 'Kurs', 'Juni']) assert.ok(html.includes(text))
  assert.doesNotMatch(html, /ls-list/)
})
test('component and page names wrap on internal capitals without changing the name', () => {
  for (const title of ['DepotZeitraumWahl', 'KontenÜbersicht', 'UI', 'Scroll Area']) {
    const html = renderToStaticMarkup(createElement(BreakableTitle, { title }))
    assert.equal(html.replaceAll('<wbr/>', ''), title)
    assert.equal(html.includes('<wbr/>'), title.includes('Depot') || title.includes('Übersicht'))
  }
})

test('long German compounds may break without adding characters to the title', () => {
  for (const title of ['Datenverarbeitung', 'Seitenbeschreibung', 'Neue Benutzerverwaltung']) {
    const html = renderToStaticMarkup(createElement(BreakableTitle, { title }))
    assert.match(html, /class="compound-prefix"/)
    assert.equal(html.replace(/<[^>]*>/g, ''), title)
  }
  for (const title of ['Datenschutz', 'Metadatenbeschreibung', 'Seitenzahl']) {
    assert.equal(renderToStaticMarkup(createElement(BreakableTitle, { title })), title)
  }
})
