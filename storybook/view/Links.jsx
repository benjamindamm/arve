import { useHandbook } from './Context'
let pending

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
            if (target.tagName === 'DETAILS') target.open = true
            target.scrollIntoView()
            const focus = target.querySelector(':scope > summary') ?? target
            focus.focus({ preventScroll: true })
          }
        }}
      >
        {children}
      </a>
    )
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
