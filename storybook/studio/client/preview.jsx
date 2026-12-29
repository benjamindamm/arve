import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Handbook } from '../../view/Page'
import { revealSection, visibleSections } from '../../view/Links'
import { homeSlots, overviewRole, overviewTemplates, templateId } from '../../scripts/overview-templates.mjs'
import { foundationCards, isFoundationOverview } from '../../scripts/foundation-overview.mjs'
import './preview.css'

const nonce = location.hash.slice(1)
const send = (type, props = {}) =>
  parent.postMessage({ type: 'arve/' + type, nonce, ...props }, location.origin)
let current
let ignore = false
function topicIssue({ data, nav }) {
  if (!isFoundationOverview(data)) return
  const children = nav.nav.filter((item) => item.parent === data.id)
  const topics = foundationCards(data.sections.filter((s) => s.data?.type === 'presentationCard'), data, children)
  const cards = document.querySelectorAll('.handbook > .fo-grid > .fo-card')
  if (cards.length !== topics.length) return `${cards.length} von ${topics.length} Themen sichtbar.`
  for (const [i, { data: topic }] of topics.entries()) {
    const card = cards[i]
    const preview = card.querySelector('.fo-preview[aria-hidden="true"]')
    if (!preview?.childElementCount || preview.dataset.topic !== topic.preview)
      return `Prüfe die Vorschau für „${topic.title}“.`
    if (
      card.querySelector('h2')?.firstChild?.textContent !== topic.title ||
      card.querySelector('p')?.textContent !== topic.summary
    )
      return `Prüfe Titel und Kurztext für „${topic.title}“.`
    const target = nav.nav.find((item) => item.id === topic.pageSlug)?.docsId
    const actual = card.href && new URL(card.href).searchParams.get('path')
    if (target ? actual !== '/docs/' + target : card.matches('a, [tabindex]'))
      return `Prüfe das Ziel für „${topic.title}“.`
  }
}
function overviewIssue({ data, nav }) {
  const role = overviewRole(data)
  if (!role) return
  const article = document.querySelector('.handbook')
  if (article?.dataset.template !== templateId(overviewTemplates[role]))
    return 'Die Vorlage für diese Seite fehlt.'
  if (role === 'foundation') {
    const issue = topicIssue({ data, nav })
    if (issue) return issue
  }
  if (role === 'home') {
    for (const { name } of data.sections) {
      if (!homeSlots.includes(name)) continue
      const slot = article.querySelector(`[data-section="${name}"]`)
      if (!slot) return 'Einstieg fehlt: ' + name
      if (
        name !== 'home-tasks' &&
        name !== 'home-references' &&
        !slot.querySelector(`h3 svg[data-icon="${name.slice(5)}"][aria-hidden="true"] > *`)
      )
        return 'Prüfe das Icon für „' + (slot.querySelector('h3')?.textContent?.trim() || name) + '“.'
    }
  }
  const items = nav.nav.filter((item) => item.parent === data.id && item.navigation !== 'contextual')
  // Filtered entries remain mounted. Check their targets, too.
  const selectors = {
    home: '.home-topics a[href]',
    component: '.component-entries a[href]',
    pattern: '.pattern-hits a[data-result][href]',
  }
  const links = new Map(
    [...article.querySelectorAll(selectors[role] ?? 'a[href]')].map((el) => [
      new URL(el.href).searchParams.get('path'),
      el,
    ]),
  )
  for (const item of items) {
    const link = links.get('/docs/' + item.docsId)
    if (!link) return `Prüfe das Ziel für „${item.title}“.`
    if (role === 'home' && !link.querySelector('svg[data-icon][aria-hidden="true"] > *'))
      return `Prüfe das Icon für „${item.title}“.`
  }
}
const ready = () => {
  const issue = overviewIssue(current)
  const missing =
    Boolean(issue) ||
    Boolean(document.querySelector('.sample-frame[data-state=failed], [role=alert],.picture-error')) ||
    [...document.querySelectorAll('.arve-picture')].some((img) => img.complete && !img.naturalWidth)
  const pending =
    Boolean(document.querySelector('.sample-frame[data-state=loading]')) ||
    [...document.querySelectorAll('.arve-picture')].some((img) => !img.complete)
  send('rendered', { stamp: current.stamp, missing, pending, issue })
}
function focusSection({ section, jump, kind, example }) {
  const old = document.querySelector('[data-changed]')
  old?.removeAttribute('data-changed')
  if (!section) {
    if (jump) scrollTo(0, 0)
    return
  }
  const el =
    document.getElementById(section) ??
    [...document.querySelectorAll('[data-section]')].find((n) => n.dataset.section === section)
  if (!el) return
  if (kind) el.dataset.changed = kind
  if (jump) {
    revealSection(el)
    ignore = true
    requestAnimationFrame(() => {
      revealSection(el)
      const rect = el.getBoundingClientRect()
      let top = rect.top + scrollY - Math.min(100, innerHeight * 0.14)
      // On a short comparison pane the caption can fill most of the visible area.
      // Align to the example itself without inspecting its embedded document.
      const sample = example && el.querySelector('iframe')
      if (sample && rect.height > innerHeight) {
        const box = sample.getBoundingClientRect()
        top = box.top + scrollY - Math.max(0, (innerHeight - box.height) / 2)
      } else if (rect.bottom + scrollY <= innerHeight) {
        const title = document.querySelector('.handbook > h1')?.getBoundingClientRect()
        if (title && top < title.bottom + scrollY) top = 0
      }
      scrollTo(0, Math.max(0, top))
      requestAnimationFrame(() => {
        ignore = false
      })
    })
  }
}
class Boundary extends React.Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    send('rendered', { stamp: current.stamp, missing: true })
  }
  render() {
    return this.state.failed ? (
      <p role="alert">Dieser Abschnitt konnte nicht dargestellt werden.</p>
    ) : (
      this.props.children
    )
  }
}
function Frame() {
  const [live, preview] = useState(null)
  const [model, setModel] = useState(null)
  useEffect(() => {
    function receive(e) {
      if (e.source !== parent || e.origin !== location.origin || e.data?.nonce !== nonce) return
      const message = e.data
      if (message.type === 'show') {
        current = message
        setModel(message)
      }
      if (!current || current.stamp !== message.stamp) return
      if (message.type === 'edit') preview(message.live)
      if (message.type === 'highlight') focusSection(message)
      if (message.type === 'scroll') {
        ignore = true
        const section = document.getElementById(message.section)
        if (section) scrollBy(0, section.getBoundingClientRect().top - message.offset)
        else scrollTo(0, message.ratio * (document.documentElement.scrollHeight - innerHeight))
        requestAnimationFrame(() => {
          ignore = false
        })
      }
    }
    const listen = () => {
      if (!current || ignore) return
      const top = visibleSections().findLast(
        (el) => el.getBoundingClientRect().top <= Math.min(110, innerHeight * 0.16),
      )
      send('position', {
        stamp: current.stamp,
        section: top?.id,
        offset: top?.getBoundingClientRect().top,
        ratio: scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight),
      })
    }
    window.addEventListener('message', receive)
    window.addEventListener('scroll', listen, { passive: true })
    window.addEventListener('keydown', (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        send('find')
      }
    })
    send('ready')
    return () => {
      window.removeEventListener('message', receive)
      window.removeEventListener('scroll', listen)
    }
  }, [])
  useEffect(() => {
    if (!model) return
    focusSection(model)
    ready()
    const observer = new MutationObserver(ready)
    observer.observe(document.body, {
      subtree: true,
      childList: Boolean(overviewRole(model.data)),
      attributes: true,
      attributeFilter: ['data-state', 'data-topic', 'data-template', 'data-icon', 'href'],
    })
    const fail = (e) => {
      if (e.target.tagName === 'IMG') {
        e.target.classList.add('picture-error')
        ready()
      }
    }
    document.addEventListener('error', fail, true)
    document.addEventListener('load', ready, true)
    return () => {
      observer.disconnect()
      document.removeEventListener('load', ready, true)
      document.removeEventListener('error', fail, true)
    }
  }, [model])
  useEffect(() => {
    if (live) focusSection({ section: live.section, jump: true, kind: 'after' })
  }, [live?.section])
  if (!model) return <p>Vorschau wird geladen …</p>
  const { data, nav, url, images } = model
  return (
    <Boundary key={model.stamp}>
      <Handbook
        data={
          !live
            ? data
            : {
                ...data,
                sections: data.sections.map((s) =>
                  s.text && (s.name ?? 'intro') === live.section ? { ...s, text: live.text } : s,
                ),
              }
        }
        model={nav}
        verify={model.verify}
        url={url}
        image={(name) => images[name]}
        navigate={(target) => {
          send('navigate', { target, stamp: model.stamp })
          return true
        }}
      />
    </Boundary>
  )
}
createRoot(document.getElementById('root')).render(<Frame />)
