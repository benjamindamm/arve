import assert from 'node:assert/strict'
import test from 'node:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'
import { Toggle } from './toggle'
import { ToggleGroup, ToggleGroupItem } from './toggle-group'

test('Tabs gibt Rollen, Auswahl und data-slot aus', () => {
  const html = renderToStaticMarkup(
    <Tabs defaultValue="a">
      <TabsList>
        <TabsTrigger value="a">A</TabsTrigger>
        <TabsTrigger value="b">B</TabsTrigger>
      </TabsList>
      <TabsContent value="a">Inhalt A</TabsContent>
      <TabsContent value="b">Inhalt B</TabsContent>
    </Tabs>,
  )
  assert.match(html, /role="tablist"/)
  assert.match(html, /role="tab"/)
  assert.match(html, /aria-selected="true"/)
  assert.match(html, /role="tabpanel"/)
  assert.match(html, /data-slot="tabs"/)
  assert.match(html, /data-slot="tabs-trigger"/)
  assert.match(html, /data-slot="tabs-content"/)
  assert.match(html, /Inhalt A/)
  assert.doesNotMatch(html, /Inhalt B/)
})

test('Toggle Group gibt Gruppe, Auswahl und data-slot aus', () => {
  const html = renderToStaticMarkup(
    <ToggleGroup defaultValue={['a']} aria-label="Auswahl">
      <ToggleGroupItem value="a">A</ToggleGroupItem>
      <ToggleGroupItem value="b">B</ToggleGroupItem>
    </ToggleGroup>,
  )
  assert.match(html, /role="group"/)
  assert.match(html, /aria-label="Auswahl"/)
  assert.match(html, /data-slot="toggle-group"/)
  assert.match(html, /aria-pressed="true"/)
  assert.match(html, /aria-pressed="false"/)
})

test('Toggle gibt aria-pressed und data-slot aus', () => {
  const html = renderToStaticMarkup(<Toggle defaultPressed>A</Toggle>)
  assert.match(html, /data-slot="toggle"/)
  assert.match(html, /aria-pressed="true"/)
})

test('Dialog-Trigger verweist auf einen Dialog', () => {
  const html = renderToStaticMarkup(
    <Dialog>
      <DialogTrigger>Öffnen</DialogTrigger>
      <DialogContent>
        <DialogTitle>Titel</DialogTitle>
        <DialogDescription>Beschreibung</DialogDescription>
      </DialogContent>
    </Dialog>,
  )
  assert.match(html, /aria-haspopup="dialog"/)
  assert.match(html, /aria-expanded="false"/)
  assert.match(html, /data-slot="dialog-trigger"/)
})
