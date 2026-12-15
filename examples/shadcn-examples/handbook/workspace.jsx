import { useState, useRef, useEffect } from 'react'
import * as U from '../.bound'
import { House, ChartColumn, Receipt, Menu } from 'lucide-react'
import { B } from './common'
const sites = [
  ['uebersicht', 'Übersicht', 'Oktober 2026', House],
  ['umsatz', 'Umsatzbericht', 'CHF 12 400', ChartColumn],
  ['kosten', 'Kostenbericht', 'CHF 8 200', Receipt],
]
function useDestination() {
  const index = () =>
    Math.max(
      0,
      sites.findIndex(([id]) => location.hash === '#' + id),
    )
  const [current, choose] = useState(index)
  const title = useRef(null)
  useEffect(() => {
    const onChange = () => choose(index())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  const [id, label, value] = sites[current]
  const link = (i) => ({
    href: '#' + sites[i][0],
    'aria-current': i === current ? 'page' : undefined,
    onClick: (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      choose(i)
      requestAnimationFrame(() => requestAnimationFrame(() => title.current?.focus({ preventScroll: true })))
    },
  })
  return {
    current,
    link,
    title,
    content: (
      <section className="destination">
        <h2 id={id} ref={title} tabIndex={-1}>
          {label}
        </h2>
        <p>{value}</p>
      </section>
    ),
  }
}
export function Workspace({ small = false }) {
  const { current, link, content } = useDestination()
  // A mouse may be parked over the trigger on a touch laptop. Do not
  // let a pending hover reopen the menu after someone taps a link.
  const lastInput = useRef(null)
  const target = (i) => (
    <U.NavigationMenuLink key={i} active={i === current} closeOnClick {...link(i)}>
      {sites[i][1]}
    </U.NavigationMenuLink>
  )
  return (
    <>
      <U.NavigationMenu
        aria-label="Hauptnavigation"
        onPointerDownCapture={(event) => {
          lastInput.current = event.pointerType
        }}
        onPointerMoveCapture={(event) => {
          lastInput.current = event.pointerType
        }}
        onKeyDownCapture={() => {
          lastInput.current = 'keyboard'
        }}
        onValueChange={(_, details) => {
          // A delayed mouse leave must not close a group just opened with Enter.
          if (
            details.reason === 'trigger-hover' &&
            (lastInput.current === 'touch' || lastInput.current === 'keyboard')
          ) {
            details.cancel()
          }
        }}
      >
        <U.NavigationMenuList>
          {!small && <U.NavigationMenuItem>{target(0)}</U.NavigationMenuItem>}
          <U.NavigationMenuItem>
            <U.NavigationMenuTrigger>{small ? 'Bereich wählen' : 'Berichte'}</U.NavigationMenuTrigger>
            <U.NavigationMenuContent>
              <div className="nav-entries">
                {small && target(0)}
                {target(1)}
                {target(2)}
              </div>
            </U.NavigationMenuContent>
          </U.NavigationMenuItem>
        </U.NavigationMenuList>
      </U.NavigationMenu>
      {content}
    </>
  )
}
export function Side({ icons = false, mobile = false }) {
  const { current, link, title, content } = useDestination()
  const [visible, open] = useState(false)
  const chosen = useRef(false),
    toggle = useRef(null)
  useEffect(() => {
    // A fixed specimen cannot collapse. Keep the provider's document-wide
    // shortcut out of the host page and avoid storing preferences in a sandbox.
    function leaveBrowserShortcut(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'b') e.stopPropagation()
    }
    window.addEventListener('keydown', leaveBrowserShortcut, true)
    return () => window.removeEventListener('keydown', leaveBrowserShortcut, true)
  }, [])
  const nav = (
    <U.Sidebar collapsible="none" className={icons ? 'rail nav-panel' : 'nav-panel'}>
      <U.SidebarContent>
        <nav aria-label="Arbeitsbereiche">
          <U.SidebarMenu>
            {sites.map(([id, label, , Icon], i) => {
              const dest = link(i)
              return (
                <U.SidebarMenuItem key={id}>
                  <U.SidebarMenuButton
                    render={
                      <a
                        {...dest}
                        onClick={(e) => {
                          dest.onClick(e)
                          if (mobile) {
                            chosen.current = true
                            open(false)
                          }
                        }}
                      />
                    }
                    aria-label={label}
                    isActive={i === current}
                    title={icons ? label : undefined}
                  >
                    <Icon aria-hidden />
                    {!icons && <span>{label}</span>}
                  </U.SidebarMenuButton>
                </U.SidebarMenuItem>
              )
            })}
          </U.SidebarMenu>
        </nav>
      </U.SidebarContent>
    </U.Sidebar>
  )
  return (
    <U.SidebarProvider className="nav-layout">
      {mobile ? (
        <U.Sheet
          open={visible}
          onOpenChange={(v) => {
            chosen.current = false
            open(v)
          }}
        >
          <U.SheetTrigger ref={toggle} render={<B />}>
            <Menu />
            Bereiche
          </U.SheetTrigger>
          <U.SheetContent
            side="left"
            showCloseButton={false}
            className="p-4"
            finalFocus={() => (chosen.current ? title.current : toggle.current)}
          >
            <U.SheetTitle>Arbeitsbereiche</U.SheetTitle>
            {nav}
            <div>
              <B onClick={() => open(false)}>Schliessen</B>
            </div>
          </U.SheetContent>
        </U.Sheet>
      ) : (
        nav
      )}
      {content}
    </U.SidebarProvider>
  )
}
