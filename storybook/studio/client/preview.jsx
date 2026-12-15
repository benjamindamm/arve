import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Handbook } from '../../view/Page'
import './preview.css'

const nonce = location.hash.slice(1)
const send = (type, props = {}) =>
  parent.postMessage({ type: 'arve/' + type, nonce, ...props }, location.origin)
let current
let ignore = false
const ready = () => {
  const missing =
    Boolean(document.querySelector('.sample-frame[data-state=failed], [role=alert],.picture-error')) ||
    [...document.querySelectorAll('.arve-picture')].some((img) => img.complete && !img.naturalWidth)
  const pending =
    Boolean(document.querySelector('.sample-frame[data-state=loading]')) ||
    [...document.querySelectorAll('.arve-picture')].some((img) => !img.complete)
  send('rendered', { stamp: current.stamp, missing, pending })
}
function focusSection({ section, jump, kind }) {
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
    const details = el.closest('details') ?? el.querySelector(':scope > details')
    if (details) details.open = true
    ignore = true
    const next = el.getBoundingClientRect().top + window.scrollY
    scrollTo(0, Math.max(0, next - Math.min(100, innerHeight * 0.14)))
    requestAnimationFrame(() => {
      ignore = false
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
      const sections = [...document.querySelectorAll('.handbook > section[id]')]
      const top = sections.findLast(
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
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['data-state'] })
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
