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
    return required
  }

  function report() {
    const content = Math.ceil(root.getBoundingClientRect().height || document.body.scrollHeight)
    const height = Math.max(content, requiredOverlayHeight())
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

  function bindEntryScripts(id) {
    if (!window.bootstrap) return
    if (id === 'toast') {
      document.getElementById('demo-toast-button')?.addEventListener('click', () => {
        const toast = document.getElementById('demo-toast')
        if (toast) bootstrap.Toast.getOrCreateInstance(toast).show()
      })
    }
    if (id === 'tooltips') for (const element of root.querySelectorAll('[data-bs-toggle="tooltip"]')) bootstrap.Tooltip.getOrCreateInstance(element)
    if (id === 'popovers') for (const element of root.querySelectorAll('[data-bs-toggle="popover"]')) bootstrap.Popover.getOrCreateInstance(element)
    if (id === 'carousel') for (const element of root.querySelectorAll('.carousel')) bootstrap.Carousel.getOrCreateInstance(element, {interval: 5000, pause: 'hover'})
    if (id === 'scrollspy') for (const element of root.querySelectorAll('[data-bs-spy="scroll"]')) bootstrap.ScrollSpy.getOrCreateInstance(element)
    if (id === 'range') {
      const range = document.getElementById('demo-range'), output = document.getElementById('demo-range-value')
      if (range && output) {
        const update = () => { output.value = range.value; output.textContent = range.value }
        range.addEventListener('input', update)
        update()
      }
    }
  }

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
  new ResizeObserver(() => requestAnimationFrame(report)).observe(root)
  new MutationObserver(() => requestAnimationFrame(report)).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style']})
  announce()
  render()
})()
