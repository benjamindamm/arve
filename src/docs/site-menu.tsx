'use client'
import Link from 'next/link'
import {Menu} from '@base-ui/react/menu'
import {cn} from '../components/ui/lib/utils'

/** shadcn's Base UI dropdown composition, styled with Arve's semantic tokens. */
export function SiteMenu({cmsEnabled,version}:{cmsEnabled:boolean;version:string}){
 const linkClass = 'flex min-h-11 items-center justify-between gap-4 rounded-sm px-3 py-2 text-sm leading-[1.4] no-underline outline-none hover:bg-muted data-[highlighted]:bg-muted focus-visible:outline-[3px] focus-visible:outline-ring focus-visible:outline-offset-[-2px]'
 return <Menu.Root><Menu.Trigger className="site-menu-trigger inline-flex size-11 cursor-pointer items-center justify-center rounded-md border border-transparent bg-transparent p-0 text-foreground outline-none hover:bg-muted data-[popup-open]:bg-muted focus-visible:outline-[3px] focus-visible:outline-ring focus-visible:outline-offset-[3px]" aria-label="Arve-Menü öffnen"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="size-[22px] fill-current"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg></Menu.Trigger><Menu.Portal><Menu.Positioner className="z-[100] outline-none" align="end" sideOffset={8} collisionPadding={16}><Menu.Popup className={cn('site-menu-popup max-w-[calc(100vw-32px)] max-h-[var(--available-height)] overflow-auto rounded-lg border border-border bg-background p-[5px] text-foreground shadow-[0_8px_28px_#0000001a] outline-none')} aria-label="Arve-Navigation" data-slot="dropdown-menu-content">
  {[['Startseite','/'],['Zusammenarbeit','/#workflows'],['Mit KI arbeiten','/#mcp'],['Design-Systeme','/#systeme'],['Arve-Handbuch','/handbuch']].map(([label,href])=><Menu.LinkItem key={href} closeOnClick render={<Link href={href}/>} className={linkClass}>{label}</Menu.LinkItem>)}
  {cmsEnabled&&<><Menu.Separator className="my-[5px] h-px bg-border"/><Menu.LinkItem closeOnClick render={<Link href="/admin/handbook"/>} className={linkClass}>Handbuch pflegen <span aria-hidden="true">↗</span></Menu.LinkItem></>}
  <Menu.Separator className="my-[5px] h-px bg-border"/><Menu.LinkItem closeOnClick render={<a href="https://github.com/benjamindamm/arve/blob/main/CHANGELOG.md" target="_blank" rel="noopener noreferrer"/>} className={cn(linkClass, 'text-[0.8rem] text-muted-foreground')}>Arve {version}<span className="text-xs">Änderungen ↗</span></Menu.LinkItem>
 </Menu.Popup></Menu.Positioner></Menu.Portal></Menu.Root>
}
