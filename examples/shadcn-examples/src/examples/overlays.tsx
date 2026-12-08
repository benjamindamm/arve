import * as React from 'react'
import {ChevronDownIcon, CopyIcon, MoreHorizontalIcon, ShareIcon, TrashIcon} from 'lucide-react'

import {Button} from '@/components/ui/button'
import {AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger} from '@/components/ui/alert-dialog'
import {ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger} from '@/components/ui/context-menu'
import {Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger} from '@/components/ui/dialog'
import {Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger} from '@/components/ui/drawer'
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger} from '@/components/ui/dropdown-menu'
import {HoverCard, HoverCardContent, HoverCardTrigger} from '@/components/ui/hover-card'
import {Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger} from '@/components/ui/menubar'
import {Popover, PopoverContent, PopoverTrigger} from '@/components/ui/popover'
import {Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger} from '@/components/ui/sheet'
import {Tooltip, TooltipContent, TooltipTrigger} from '@/components/ui/tooltip'
import {Toaster, toast} from '@/components/ui/sonner'
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut} from '@/components/ui/command'
import type {DemoProps} from './types'
import {text} from './types'

export function AlertDialogExample() {
  return <AlertDialog><AlertDialogTrigger asChild><Button variant="destructive">Projekt löschen</Button></AlertDialogTrigger><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Projekt wirklich löschen?</AlertDialogTitle><AlertDialogDescription>Die Veröffentlichung und alle Entwürfe werden entfernt. Das lässt sich nicht rückgängig machen.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Abbrechen</AlertDialogCancel><AlertDialogAction>Löschen</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
}

export function ContextMenuExample() {
  return <ContextMenu><ContextMenuTrigger className="border-dashed flex h-28 max-w-sm items-center justify-center rounded-md border text-sm text-muted-foreground">Rechtsklick für Kontextmenü</ContextMenuTrigger><ContextMenuContent><ContextMenuItem><CopyIcon className="size-4" /> Kopieren</ContextMenuItem><ContextMenuItem><ShareIcon className="size-4" /> Teilen</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem><TrashIcon className="size-4" /> Löschen</ContextMenuItem></ContextMenuContent></ContextMenu>
}

export function DialogExample({label}: DemoProps) {
  return <Dialog><DialogTrigger asChild><Button>{text(label, 'Details öffnen')}</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>Komponente prüfen</DialogTitle><DialogDescription>Der Entwurf bleibt bearbeitbar, bis er veröffentlicht wird.</DialogDescription></DialogHeader><DialogFooter><Button variant="outline" onClick={() => {}}>Später</Button><Button>Prüfen</Button></DialogFooter></DialogContent></Dialog>
}

export function DrawerExample() {
  return <Drawer><DrawerTrigger asChild><Button variant="outline">Drawer öffnen</Button></DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Filter</DrawerTitle><DrawerDescription>Wähle die anzuzeigenden Komponenten.</DrawerDescription></DrawerHeader><div className="p-4 text-sm text-muted-foreground">Formulare · Anzeige · Navigation</div><DrawerFooter><Button>Anwenden</Button></DrawerFooter></DrawerContent></Drawer>
}

export function DropdownMenuExample() {
  return <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline"><MoreHorizontalIcon /></Button></DropdownMenuTrigger><DropdownMenuContent align="start"><DropdownMenuLabel>Aktionen</DropdownMenuLabel><DropdownMenuSeparator /><DropdownMenuItem>Bearbeiten</DropdownMenuItem><DropdownMenuItem>Duplizieren</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem variant="destructive"><TrashIcon className="size-4" /> Löschen</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
}

export function HoverCardExample() {
  return <HoverCard><HoverCardTrigger asChild><Button variant="link">@arve</Button></HoverCardTrigger><HoverCardContent><p className="text-sm font-medium">Arve</p><p className="text-muted-foreground mt-1 text-sm">Design-System-Handbuch mit Contracts und MCP.</p></HoverCardContent></HoverCard>
}

export function MenubarExample() {
  return <Menubar><MenubarMenu><MenubarTrigger>Datei</MenubarTrigger><MenubarContent><MenubarItem>Neu</MenubarItem><MenubarItem>Öffnen</MenubarItem><MenubarSeparator /><MenubarItem>Speichern</MenubarItem></MenubarContent></MenubarMenu><MenubarMenu><MenubarTrigger>Bearbeiten</MenubarTrigger><MenubarContent><MenubarItem>Rückgängig</MenubarItem><MenubarItem>Wiederholen</MenubarItem></MenubarContent></MenubarMenu></Menubar>
}

export function PopoverExample() {
  return <Popover><PopoverTrigger asChild><Button variant="outline">Öffnen</Button></PopoverTrigger><PopoverContent><div className="grid gap-2 text-sm"><p className="font-medium">Veröffentlichung</p><p className="text-muted-foreground">Nur Herausgeber dürfen eine Fassung freigeben.</p></div></PopoverContent></Popover>
}

export function SheetExample() {
  return <Sheet><SheetTrigger asChild><Button variant="outline">Seitenleiste öffnen</Button></SheetTrigger><SheetContent><SheetHeader><SheetTitle>Einstellungen</SheetTitle><SheetDescription>Darstellung des Handbuchs anpassen.</SheetDescription></SheetHeader><div className="p-4 text-sm text-muted-foreground">Themen und Filter erscheinen hier.</div></SheetContent></Sheet>
}

export function TooltipExample() {
  return <Tooltip><TooltipTrigger asChild><Button variant="outline" size="icon" aria-label="Kopieren"><CopyIcon /></Button></TooltipTrigger><TooltipContent>Link kopieren</TooltipContent></Tooltip>
}

export function ToastExample() {
  return <><Button variant="outline" onClick={() => toast('Gespeichert', {description: 'Der Entwurf wurde gespeichert.'})}>Toast auslösen</Button><Toaster position="top-right" /></>
}

export function CommandExample() {
  return <Command className="max-w-sm rounded-lg border"><CommandInput placeholder="Befehl suchen …" /><CommandList><CommandEmpty>Keine Treffer.</CommandEmpty><CommandGroup><CommandItem>Komponente öffnen</CommandItem><CommandItem>Seite veröffentlichen<CommandShortcut>⌘P</CommandShortcut></CommandItem><CommandItem>Suche öffnen<CommandShortcut>⌘K</CommandShortcut></CommandItem></CommandGroup></CommandList></Command>
}
