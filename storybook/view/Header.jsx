import { Menu } from '@base-ui/react/menu'
import { useEffect, useRef } from 'react'
import { Ellipsis } from 'lucide-react'
import './header.css'

export const brand = __BRAND__
export const studioName = brand.name + ' Studio'

export function Brand({ studio, onClick }) {
  const action = studio ? 'Alle Entwürfe' : 'Startseite'
  const label = (studio ? studioName : brand.name) + ' · ' + action
  return (
    <button className="brand" onClick={onClick} title={label}>
      {brand.logo && <img src={brand.logo} alt={brand.showName ? '' : brand.name} />}
      {brand.showName && (
        <span className="brand-name">
          {brand.shortName ? (
            <>
              <span className="full-name">{brand.name}</span>
              <span className="short-name">{brand.shortName}</span>
            </>
          ) : (
            brand.name
          )}
        </span>
      )}
      {studio && <span className="brand-studio"> Studio</span>}
      <span className="header-sr"> · {action}</span>
    </button>
  )
}

export function HeaderMenu({ children, indicator, onOpen, dialog }) {
  const actions = useRef(null)
  useEffect(() => {
    if (dialog) actions.current?.close()
  }, [dialog])
  return (
    <Menu.Root actionsRef={actions} onOpenChange={(open) => open && onOpen()}>
      <Menu.Trigger className="more" title="Weitere Optionen">
        <span className="header-sr">Weitere Optionen</span>
        {indicator}
        <Ellipsis />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner className="more-position" align="end" sideOffset={5} collisionPadding={8}>
          <Menu.Popup className="more-menu" aria-label="Weitere Optionen">
            {children}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
