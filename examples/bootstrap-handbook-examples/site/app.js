/* Bootstrap example side of the arve-extension protocol (see docs/contracts/external-examples.md). */
(() => {
  const protocol = 'arve-extension'
  const version = 1
  const bounds = {min: 32, max: 20000}
  const overlayBounds = {modal: 460, toast: 320}
  const root = document.getElementById('root')
  const toastContainer = document.getElementById('toast-container')
  let instance = null
  let hostOrigin = null
  let lastHeight = 0
  let initialized = false
  let props = {}

  function entryId() {
    const fromQuery = new URLSearchParams(location.search).get('entry')
    if (fromQuery) return fromQuery
    return (location.pathname.match(/\/([a-z0-9-]+)\.html$/) || [])[1] || ''
  }

  function applyProps() {
    if (typeof props.label !== 'string' || !props.label.trim()) return
    for (const element of root.querySelectorAll('[data-prop="label"]')) element.textContent = props.label.slice(0, 120)
  }

  function requiredOverlayHeight() {
    let required = 0
    if (document.querySelector('.modal.show, .offcanvas.show')) required = Math.max(required, overlayBounds.modal)
    if (toastContainer && toastContainer.childElementCount > 0) required = Math.max(required, overlayBounds.toast)
    // Absolutely positioned content does not contribute to the root's height.
    // Reserve room below the trigger as well: Popper may initially flip upward
    // while the iframe is still short. Never measure viewport-sized body height.
    const padding = parseFloat(getComputedStyle(root).paddingBottom) || 16
    for (const overlay of document.querySelectorAll('.dropdown-menu.show, .popover, .tooltip')) {
      const rect = overlay.getBoundingClientRect()
      if (!rect.width || !rect.height) continue
      const trigger = overlay.matches('.dropdown-menu') ? overlay.parentElement.querySelector('[data-bs-toggle="dropdown"]') : null
      required = Math.max(required, rect.bottom + padding, trigger ? trigger.getBoundingClientRect().bottom + rect.height + padding : 0)
    }
    return required
  }

  function report() {
    const content = Math.ceil(root.getBoundingClientRect().height || document.body.scrollHeight)
    const height = Math.ceil(Math.max(content, requiredOverlayHeight()))
    if (height < bounds.min || height > bounds.max || height === lastHeight) return
    lastHeight = height
    parent.postMessage({protocol, version, type: 'height', instanceId: instance, height}, hostOrigin || '*')
  }

  function announce() {
    if (initialized) return
    parent.postMessage({protocol, version, type: 'ready'}, '*')
    setTimeout(announce, 500)
  }

  function onMessage(event) {
    if (event.source !== parent) return
    const message = event.data
    if (!message || message.protocol !== protocol || message.version !== version) return
    if (message.type !== 'init' || typeof message.instanceId !== 'string' || !message.instanceId) return
    initialized = true
    instance = message.instanceId
    if (typeof event.origin === 'string' && event.origin !== '' && event.origin !== 'null') hostOrigin = event.origin
    props = message.props && typeof message.props === 'object' && !Array.isArray(message.props) ? message.props : {}
    applyProps()
    lastHeight = 0
    requestAnimationFrame(report)
  }

  function bindEntryScripts(id) { window.handbookExamples.bind(root, id) }

  async function render() {
    const id = entryId()
    try {
      const response = await fetch('entries/' + encodeURIComponent(id) + '.html', {cache: 'no-store'})
      if (!response.ok) throw new Error('unknown entry')
      root.innerHTML = await response.text()
      applyProps()
      bindEntryScripts(id)
    } catch {
      root.textContent = 'Unbekanntes Beispiel: ' + (id || '(kein Eintrag)')
    }
    requestAnimationFrame(report)
  }

  addEventListener('message', onMessage)
  addEventListener('load', () => requestAnimationFrame(report))
  addEventListener('resize', () => requestAnimationFrame(report))
  for (const type of ['shown.bs.dropdown', 'hidden.bs.dropdown', 'shown.bs.tooltip', 'hidden.bs.tooltip', 'shown.bs.popover', 'hidden.bs.popover']) document.addEventListener(type, () => requestAnimationFrame(report))
  new ResizeObserver(() => requestAnimationFrame(report)).observe(root)
  new MutationObserver(() => requestAnimationFrame(report)).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style']})
  announce()
  render()
})()
