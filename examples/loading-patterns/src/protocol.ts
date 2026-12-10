import {useEffect, useRef, useState} from 'react'

export type ExampleProps = Record<string, unknown>

const protocol = 'arve-extension'
const version = 1
const bounds = {min: 32, max: 20000}
/** Reserved space while an overlay is open; the base content is usually smaller. */
const overlayBounds = {popover: 320, dialog: 460}

const overlaySelector = '[data-radix-popper-content-wrapper], [data-radix-navigation-menu-viewport], [role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"], [data-sonner-toaster]'

/**
 * Example side of the arve-extension protocol (see docs/contracts/external-examples.md):
 * announce `ready`, accept `init` only from the parent, report the rendered height to the
 * host origin captured from `init`. Props stay read-only data; nothing from the host is executed.
 *
 * Overlays render inside the iframe viewport, so the frame reserves space while a popover,
 * menu, dialog or toast is open. The host follows the reported height; the page keeps its flow.
 */
export function useArveExtension() {
  const [props, setProps] = useState<ExampleProps>({})
  const instance = useRef<string | null>(null)
  const hostOrigin = useRef<string | null>(null)
  const lastHeight = useRef(0)

  useEffect(() => {
    let initialized = false
    let timer: number | undefined
    function announce() {
      if (initialized) return
      parent.postMessage({protocol, version, type: 'ready'}, '*')
      timer = window.setTimeout(announce, 500)
    }
    function requiredOverlayHeight() {
      let required = 0
      for (const element of document.querySelectorAll(overlaySelector)) {
        if (element.closest('[data-slot="tooltip-content"]')) continue
        const role = element.getAttribute('role')
        if (role === 'dialog' || role === 'alertdialog') {
          if ((element as HTMLElement).offsetHeight > 0) required = Math.max(required, overlayBounds.dialog)
          continue
        }
        if (element.hasAttribute('data-sonner-toaster')) {
          const toaster = element as HTMLElement
          if (toaster.childElementCount > 0) required = Math.max(required, overlayBounds.popover)
          continue
        }
        const rect = element.getBoundingClientRect()
        if (!rect.height) continue
        required = Math.max(required, Math.ceil(rect.bottom) + 16, overlayBounds.popover)
      }
      return required
    }
    function report() {
      // The iframe viewport may be taller than the content; measure the rendered root.
      const rootElement = document.getElementById('root')
      const content = Math.ceil(rootElement?.getBoundingClientRect().height ?? document.body.scrollHeight)
      const height = Math.max(content, requiredOverlayHeight())
      if (height < bounds.min || height > bounds.max || height === lastHeight.current) return
      lastHeight.current = height
      parent.postMessage({protocol, version, type: 'height', instanceId: instance.current, height}, hostOrigin.current ?? '*')
    }
    function onMessage(event: MessageEvent) {
      if (event.source !== parent) return
      const message = event.data
      if (!message || message.protocol !== protocol || message.version !== version) return
      if (message.type !== 'init') return
      if (typeof message.instanceId !== 'string' || !message.instanceId) return
      initialized = true
      window.clearTimeout(timer)
      instance.current = message.instanceId
      if (typeof event.origin === 'string' && event.origin !== '' && event.origin !== 'null') hostOrigin.current = event.origin
      setProps(message.props && typeof message.props === 'object' && !Array.isArray(message.props) ? message.props : {})
      // The first height may have been rejected before init; report the rendered height again.
      lastHeight.current = 0
      requestAnimationFrame(report)
    }
    addEventListener('message', onMessage)
    // The host may attach its listener after this frame has loaded. Repeat the
    // announcement until the host answers with init.
    announce()
    const observer = new ResizeObserver(report)
    observer.observe(document.getElementById('root') ?? document.body)
    // Overlays are portaled outside the root; their open/close changes the required height.
    const mutations = new MutationObserver(() => requestAnimationFrame(report))
    mutations.observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['data-state']})
    return () => {
      initialized = true
      window.clearTimeout(timer)
      removeEventListener('message', onMessage)
      observer.disconnect()
      mutations.disconnect()
    }
  }, [])

  return props
}

export function textProp(value: unknown, fallback: string, maxLength = 80) {
  return typeof value === 'string' && value.trim() ? value.slice(0, maxLength) : fallback
}

export function flagProp(value: unknown) {
  return value === true
}
