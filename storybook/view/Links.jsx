import { useHandbook } from './Context'
let pending

export const visibleSections = () =>
  [
    ...document.querySelectorAll(
      '.handbook > section[id], .handbook [data-section][id], .handbook > footer[id]',
    ),
  ].filter((el) => el.getClientRects().length)

// Search and editorial deep links can point inside a filtered, nested group.
// Reveal all ancestors and focus the actionable heading, not a hidden marker.
export function revealSection(target) {
  if (target.closest('[hidden]')) target.dispatchEvent(new CustomEvent('arve-reveal', { bubbles: true }))
  let detail = target.closest('details') ?? target.querySelector(':scope > details')
  while (detail) {
    detail.open = true
    detail = detail.parentElement?.closest('details')
  }
}

export function focusSection(target, canFocus = () => true) {
  revealSection(target)
  let frame = requestAnimationFrame(() => {
    if (!target.isConnected) return
    revealSection(target)
    const focus = target.closest('a,summary') ?? target.querySelector(':scope > summary') ?? target
    if (!focus.matches('a,summary,button,input,select,[tabindex]')) focus.tabIndex = -1
    target.scrollIntoView()
    // A newly visible WebKit frame may still ignore focus on its first paint.
    // Never take focus back from another control or a newer navigation.
    function apply(remaining) {
      if (!canFocus()) return
      focus.focus({ preventScroll: true })
      if (remaining && document.activeElement === document.body) {
        frame = requestAnimationFrame(() => {
          if (focus.isConnected && document.activeElement === document.body) apply(remaining - 1)
        })
      }
    }
    apply(3)
  })
  return () => cancelAnimationFrame(frame)
}

// The manager owns the URL. A composed preview can be cross-origin, so keep
// the destination of a chapter link in this preview until the next render.
export function sectionTarget(id) {
  const next = pending
  pending = undefined
  if (next?.id === id) return next.fragment
  if (location.hash) return location.hash.slice(1)
  if (!new URLSearchParams(location.search).has('refId')) {
    try {
      return parent.location.hash.slice(1)
    } catch {
      return undefined
    }
  }
}

export function StoryLink({ id, elementId, mode = 'docs', fragment, ...props }) {
  const { navigate, url } = useHandbook()
  if (!id) return <span id={elementId} {...props} />
  const href =
    (url || '.') + '/?path=/' + mode + '/' + encodeURIComponent(id) + (fragment ? '#' + fragment : '')
  return (
    <a
      href={href}
      id={elementId}
      target="_top"
      {...props}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        if (navigate?.({ id, mode, fragment }) !== true) return
        event.preventDefault()
        pending = { id, fragment }
      }}
    />
  )
}

export function guidanceLink(url) {
  if (!url.startsWith('/handbuch/')) return { href: url, target: '_blank', rel: 'noopener noreferrer' }
  // Composed docs run in an iframe. Resolve the route against the hosting
  // portal, preserving the installation prefix even on GitHub Pages.
  if (typeof window !== 'undefined' && window.parent !== window.top) {
    const route = '?path=' + url
    try {
      if (window.parent.name === 'arve-manager') {
        return { href: window.top.location.pathname + route, target: '_top' }
      }
    } catch {
      // A separately hosted library cannot read the manager window.
      if (document.referrer) {
        const manager = new URL(document.referrer)
        if (manager.searchParams.has('arveManager')) {
          return { href: new URL('./arve/' + route, manager).href, target: '_top' }
        }
      }
    }
  }
  return { href: url, target: '_top' }
}

export function Link({ page, href, children }) {
  const { pages, url: root } = useHandbook()
  if (href?.startsWith('#'))
    return (
      <a
        href={href}
        onClick={(event) => {
          const target = document.getElementById(href.slice(1))
          if (target) {
            event.preventDefault()
            const outline = event.currentTarget.closest('details.jump-list')
            if (outline && window.matchMedia('(max-width: 600px)').matches) outline.open = false
            focusSection(target)
          }
        }}
      >
        {children}
      </a>
    )
  if (href?.startsWith('/handbuch/')) return <a {...guidanceLink(href)}>{children}</a>
  const target = page.links[href]
  if (target)
    return (
      <StoryLink id={pages.get(target.page)?.docsId} fragment={target.fragment}>
        {children}
      </StoryLink>
    )
  const url = href?.startsWith('/handbook/icons/') ? (root || '.') + href : href
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}
