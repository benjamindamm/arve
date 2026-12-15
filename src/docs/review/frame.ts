import type { Side, Evidence } from './model'

const selectors: Record<string, string> = {
  title: '[data-review-field="title"]',
  summary: '[data-review-field="summary"]',
  externalLinks: '[data-review-field="externalLinks"]',
  editorialNote: '[data-review-field="context"]',
  editorialOwner: '[data-review-field="context"]',
}
export function target(doc: Document, key?: string) {
  if (!key) return null
  if (key.startsWith('block:'))
    return doc.querySelector<HTMLElement>('[data-review-block="' + CSS.escape(key.slice(6)) + '"]')
  if (key.startsWith('section:'))
    return doc.querySelector<HTMLElement>('.editorial-page [id="' + CSS.escape(key.slice(8)) + '"]')
  return selectors[key] ? doc.querySelector<HTMLElement>('.editorial-page ' + selectors[key]) : null
}
export function prepare(doc: Document) {
  if (doc.getElementById('review-styles')) return
  const style = doc.createElement('style')
  style.id = 'review-styles'
  style.textContent = `
 body>header,body>footer,.editorial-actions,.docs-layout>.docs-nav,.docs-layout>aside,.docs-layout>nav{display:none!important}
 main.docs-layout{display:block!important;width:100%!important;max-width:none!important;padding:20px!important}
 .editorial-page{margin:0 auto!important;max-width:100%!important}
 [data-review-mark]{outline:2px dashed #3178ae!important;outline-offset:3px}
 [data-review-mark="Entfernt"]{outline-color:#bb4939!important}
 [data-review-mark="Hinzugefügt"]{outline-color:#16815f!important}
 [data-review-active]{outline-style:solid!important;outline-width:3px!important}
 [data-review-mark]:focus-visible{outline:3px double currentColor!important}
 `
  doc.head.append(style)
  // Keep navigation inside the comparison on the intended page.
  doc.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element)?.closest('a')
      if (a && a.pathname !== doc.location.pathname) e.preventDefault()
    },
    true,
  )
}
export function evidence(doc: Document, side: Side): Evidence {
  const content = doc.querySelector('.editorial-page')!
  const items = Array.from(
    content.querySelectorAll<HTMLElement>(
      'h2,img,iframe,.fo-card,.extension-example-state,svg[role="img"],.handbook-block',
    ),
  ).flatMap((el) => {
    if (!el.getClientRects().length) return []
    if (el.tagName === 'IMG')
      return [
        'Bild · ' +
          el.getAttribute('src') +
          ((el as HTMLImageElement).complete && !(el as HTMLImageElement).naturalWidth ? ' (defekt)' : ''),
      ]
    if (el.tagName === 'IFRAME') return ['Einbettung · ' + el.getAttribute('src')?.split('#')[0]]
    if (el.matches('.handbook-block'))
      return [
        'Inhaltsblock · ' +
          (el.querySelector('h2')?.textContent || el.firstElementChild?.className || 'Text'),
      ]
    if (el.matches('.fo-card')) return ['Karte · ' + el.getAttribute('href')]
    return [(el.textContent || el.getAttribute('aria-label') || 'Grafik').trim().slice(0, 130)]
  })
  for (const ex of side.examples) items.push('Verweis · ' + ex.name + ' · ' + (ex.url || ex.state))
  const states = side.examples.map((ex) => {
    const block = target(doc, 'block:' + ex.key)
    if (!block) return 'Keine zugeordnete Stelle'
    const fallback = block.querySelector('.extension-example-state')
    if (fallback) return fallback.textContent || 'Keine Antwort'
    if (block.querySelector('[data-example-state="ready"]')) return 'Bereit'
    if (block.querySelector('[data-example-state="loading"]')) return 'Noch keine Antwort'
    return block.querySelector('iframe') ? 'Eingebettet · Bedienung prüfen' : 'Noch nicht geprüft'
  })
  return { items, states }
}
