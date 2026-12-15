import { useEffect } from 'react'

const panelSelector =
  '[role="dialog"],[role="alertdialog"],[role="listbox"],[role="menu"],[data-slot="popover-content"]'

/** Report geometry only. Earlier v1 hosts can ignore the optional message or its panel bounds. */
export function useExampleFocus() {
  useEffect(() => {
    if (window.parent === window) return
    let origin = ''
    let instanceId = ''
    let next = 0
    const init = (e: MessageEvent) => {
      const m = e.data
      if (e.source !== parent || !e.origin || e.origin === 'null') return
      if (m?.protocol !== 'arve-extension' || m.version !== 1 || m.type !== 'init') return
      if (!m.instanceId || typeof m.instanceId !== 'string') return
      origin = e.origin
      instanceId = m.instanceId
    }
    const report = () => {
      cancelAnimationFrame(next)
      next = requestAnimationFrame(() => {
        const control = document.activeElement
        if (!origin || !document.hasFocus() || !control || control === document.body) return
        const id = control.getAttribute('aria-activedescendant')
        // Some command lists start with a selected first result before an active id is set.
        const controls = control.getAttribute('aria-controls')
        const list =
          control.getAttribute('aria-expanded') === 'true' && controls && document.getElementById(controls)
        const selected =
          list &&
          list.matches('[role="listbox"]') &&
          list.querySelector('[role="option"][aria-selected="true"]')
        const target = (id && document.getElementById(id)) || selected || control
        const rect = target.getBoundingClientRect()
        const top = Math.max(0, Math.floor(rect.top))
        const bottom = Math.min(innerHeight, Math.ceil(rect.bottom))
        if (rect.width < 2 || rect.height < 2 || top >= bottom) return

        // Prefer the field label to a bare value on return from an option or dialog.
        // An explicit companion can instead group a short error or outcome with its control.
        const companion = control.getAttribute('data-focus-with')
        const label = control.matches(
          'input:not([type=radio],[type=checkbox]), textarea, select, [role=combobox]',
        )
          ? (control as HTMLInputElement).labels?.[0]
          : null
        const panel = (
          (companion && document.getElementById(companion)) ||
          (target === control && label) ||
          target.closest(panelSelector)
        )?.getBoundingClientRect()
        const anchor = control.getBoundingClientRect()
        const bounds = panel && {
          panelTop: Math.max(0, Math.floor(Math.min(panel.top, anchor.top, top))),
          panelBottom: Math.min(innerHeight, Math.ceil(Math.max(panel.bottom, anchor.bottom, bottom))),
        }
        parent.postMessage(
          { protocol: 'arve-extension', version: 1, type: 'focus', instanceId, top, bottom, ...bounds },
          origin,
        )
      })
    }
    // Arrow keys in a combobox move the active result while focus stays on the input.
    const changes = new MutationObserver(report)
    function onFocus() {
      changes.disconnect()
      const control = document.activeElement
      if (control)
        changes.observe(control, {
          attributes: true,
          attributeFilter: [
            'aria-activedescendant',
            'aria-expanded',
            'aria-invalid',
            'aria-busy',
            'data-focus-with',
          ],
        })
      report()
    }
    // An entering layer may still be moving at focusin.
    function settled(event: Event) {
      if (event.target instanceof Element && event.target.contains(document.activeElement)) report()
    }
    addEventListener('message', init)
    document.addEventListener('focusin', onFocus)
    document.addEventListener('animationend', settled, true)
    document.addEventListener('transitionend', settled, true)
    addEventListener('resize', report)
    return () => {
      cancelAnimationFrame(next)
      changes.disconnect()
      removeEventListener('message', init)
      document.removeEventListener('focusin', onFocus)
      document.removeEventListener('animationend', settled, true)
      document.removeEventListener('transitionend', settled, true)
      removeEventListener('resize', report)
    }
  }, [])
}
