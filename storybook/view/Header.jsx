import { Menu } from '@base-ui/react/menu'
import { useEffect, useState } from 'react'
import { Ellipsis } from 'lucide-react'
import './header.css'

export const brand = __BRAND__
export const studioName = brand.name + ' Studio'

export function Brand({ studio, onClick }) {
  const Tag = studio ? 'button' : 'a'
  const href = studio ? undefined : location.pathname.endsWith('/index.html') ? './index.html' : './'
  const action = studio ? 'Alle Entwürfe' : 'Startseite'
  const label = (studio ? studioName : brand.name) + ': ' + action
  return (
    <Tag className="brand" href={href} onClick={onClick} aria-label={label} title={label}>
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
      <span className="header-sr">: {action}</span>
    </Tag>
  )
}

export function HeaderMenu({ children, indicator, onOpen, dialog }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (dialog) setOpen(false)
  }, [dialog])
  return (
    <Menu.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) onOpen?.()
      }}
    >
      <Menu.Trigger className="more" title="Weitere Optionen">
        <span className="header-sr">Weitere Optionen</span>
        {indicator}
        <Ellipsis />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner className="more-position" align="end" sideOffset={14} collisionPadding={8}>
          <Menu.Popup className="more-menu" aria-label="Weitere Optionen">
            {children}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
