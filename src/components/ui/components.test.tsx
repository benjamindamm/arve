import assert from 'node:assert/strict'
import test from 'node:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { Badge } from './badge'
import { Button } from './button'
import { Field, FieldDescription, FieldError, FieldLabel } from './field'
import { Input } from './input'
import { Toggle } from './toggle'

test('Button gibt Variante, Grösse und data-slot aus', () => {
  const html = renderToStaticMarkup(<Button variant="destructive" size="lg">Löschen</Button>)
  assert.match(html, /data-slot="button"/)
  assert.match(html, /bg-destructive/)
  assert.match(html, /h-12/)
})

test('Button kann ein Link-Element rendern', () => {
  const html = renderToStaticMarkup(<Button render={<a href="/weiter">Weiter</a>} />)
  assert.match(html, /<a[^>]*href="\/weiter"/)
  assert.match(html, />Weiter</)
  assert.match(html, /data-slot="button"/)
})

test('Input gibt Fehlerzustand und data-slot aus', () => {
  const html = renderToStaticMarkup(<Input aria-invalid="true" placeholder="E-Mail" />)
  assert.match(html, /data-slot="input"/)
  assert.match(html, /aria-invalid="true"/)
  assert.match(html, /aria-invalid:border-destructive/)
})

test('Field verbindet Label, Beschreibung und Steuerelement', () => {
  const html = renderToStaticMarkup(
    <Field>
      <FieldLabel htmlFor="test-email">E-Mail-Adresse</FieldLabel>
      <Input id="test-email" aria-describedby="test-help" />
      <FieldDescription id="test-help">Nur für Kontomitteilungen.</FieldDescription>
    </Field>,
  )
  assert.match(html, /data-slot="field"/)
  assert.match(html, /data-slot="field-label"/)
  assert.match(html, /data-slot="field-description"/)
  assert.match(html, /aria-describedby="test-help"/)
})

test('FieldError rendert Meldungen und bleibt ohne Fehler leer', () => {
  const html = renderToStaticMarkup(<FieldError errors={[{ message: 'Pflichtfeld' }, { message: 'Pflichtfeld' }]} />)
  assert.match(html, /role="alert"/)
  assert.match(html, /Pflichtfeld/)
  assert.equal((html.match(/Pflichtfeld/g) ?? []).length, 1)
  assert.equal(renderToStaticMarkup(<FieldError />), '')
})

test('Outline-Variante bleibt über den Variantennamen verfügbar', () => {
  assert.match(renderToStaticMarkup(<Button variant="outline">Kontur</Button>), /border-border/)
  assert.match(renderToStaticMarkup(<Badge variant="outline">Kontur</Badge>), /border-border/)
  assert.match(renderToStaticMarkup(<Toggle variant="outline">Kontur</Toggle>), /border-border/)
})

test('Badge gibt Variante und data-slot aus', () => {
  const html = renderToStaticMarkup(<Badge variant="status">Geprüft</Badge>)
  assert.match(html, /data-slot="badge"/)
  assert.match(html, /data-variant="status"/)
  assert.match(html, /Geprüft/)
})
