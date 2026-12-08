import * as React from 'react'
import {ChevronRightIcon, SearchIcon} from 'lucide-react'

import {Button} from '@/components/ui/button'
import {NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger} from '@/components/ui/navigation-menu'
import {Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious} from '@/components/ui/pagination'
import {Separator} from '@/components/ui/separator'

export function NavigationMenuExample() {
  return <NavigationMenu><NavigationMenuList><NavigationMenuItem><NavigationMenuTrigger>Komponenten</NavigationMenuTrigger><NavigationMenuContent><div className="grid w-56 gap-1 p-1 text-sm"><NavigationMenuLink href="#forms">Formulare</NavigationMenuLink><NavigationMenuLink href="#display">Anzeige</NavigationMenuLink><NavigationMenuLink href="#overlays">Overlays</NavigationMenuLink></div></NavigationMenuContent></NavigationMenuItem><NavigationMenuItem><NavigationMenuLink href="#guide" className="px-4 py-2">Leitfaden</NavigationMenuLink></NavigationMenuItem></NavigationMenuList></NavigationMenu>
}

export function PaginationExample() {
  return <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#seite-1" /></PaginationItem><PaginationItem><PaginationLink href="#seite-1">1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#seite-2" isActive>2</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#seite-3">3</PaginationLink></PaginationItem><PaginationItem><PaginationEllipsis /></PaginationItem><PaginationItem><PaginationNext href="#seite-3" /></PaginationItem></PaginationContent></Pagination>
}

export function SidebarExample() {
  const sections = ['Übersicht', 'Komponenten', 'Muster', 'Betrieb']
  return (
    <div className="flex h-56 w-full max-w-md overflow-hidden rounded-md border">
      <aside className="bg-muted/40 flex w-40 shrink-0 flex-col border-r">
        <div className="flex h-10 items-center gap-2 border-b px-3 text-sm font-medium">Arve</div>
        <nav className="grid gap-1 p-2 text-sm">
          {sections.map((section, index) => <a key={section} href={'#' + section.toLowerCase()} className={(index === 1 ? 'bg-background shadow-xs ' : 'hover:bg-background/60 ') + 'flex items-center justify-between rounded-sm px-2 py-1.5'}>{section}<ChevronRightIcon className="size-3 opacity-50" /></a>)}
        </nav>
        <div className="mt-auto border-t p-3 text-xs text-muted-foreground">Referenz v1.0.0</div>
      </aside>
      <div className="flex flex-1 flex-col">
        <div className="flex h-10 items-center gap-2 border-b px-3 text-sm text-muted-foreground"><SearchIcon className="size-4" /> Suche und Inhalt</div>
        <div className="flex flex-1 items-center justify-center p-4 text-sm text-muted-foreground">Inhaltsbereich</div>
      </div>
    </div>
  )
}
