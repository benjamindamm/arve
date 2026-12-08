import * as React from 'react'
import {ChevronDownIcon, FileTextIcon, InfoIcon, SearchIcon} from 'lucide-react'

import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from '@/components/ui/accordion'
import {Alert, AlertDescription, AlertTitle} from '@/components/ui/alert'
import {AspectRatio} from '@/components/ui/aspect-ratio'
import {Avatar, AvatarFallback} from '@/components/ui/avatar'
import {Badge} from '@/components/ui/badge'
import {Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator} from '@/components/ui/breadcrumb'
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from '@/components/ui/card'
import {Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious} from '@/components/ui/carousel'
import {CodeBlock} from '@/components/ui/code-block'
import {Collapsible, CollapsibleContent, CollapsibleTrigger} from '@/components/ui/collapsible'
import {Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle} from '@/components/ui/empty'
import {Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle} from '@/components/ui/item'
import {Kbd, KbdGroup} from '@/components/ui/kbd'
import {Marker} from '@/components/ui/marker'
import {Progress} from '@/components/ui/progress'
import {Separator} from '@/components/ui/separator'
import {ScrollArea} from '@/components/ui/scroll-area'
import {Skeleton} from '@/components/ui/skeleton'
import {Spinner} from '@/components/ui/spinner'
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '@/components/ui/table'
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs'
import {Button} from '@/components/ui/button'
import {Attachment, AttachmentAction, AttachmentContent, AttachmentDescription, AttachmentIcon, AttachmentTitle} from '@/components/ui/attachment'
import {Trace} from '@/components/ui/trace'
import type {DemoProps} from './types'
import {text} from './types'

export function AccordionExample() {
  return <Accordion type="single" collapsible className="w-full max-w-md"><AccordionItem value="a"><AccordionTrigger>Wie werden Beispiele eingebunden?</AccordionTrigger><AccordionContent>Als versioniertes Paket mit Manifest und Protokoll.</AccordionContent></AccordionItem><AccordionItem value="b"><AccordionTrigger>Was bleibt in Arve gespeichert?</AccordionTrigger><AccordionContent>Paket, Version, Eintrag und geprüfte Props.</AccordionContent></AccordionItem></Accordion>
}

export function AlertExample({label}: DemoProps) {
  return <Alert className="max-w-md"><InfoIcon /><AlertTitle>{text(label, 'Hinweis')}</AlertTitle><AlertDescription>Entwürfe sind nicht öffentlich, bis sie veröffentlicht werden.</AlertDescription></Alert>
}

export function AspectRatioExample() {
  return <div className="w-full max-w-sm overflow-hidden rounded-md bg-muted"><AspectRatio ratio={16 / 9}><div className="text-muted-foreground flex h-full items-center justify-center text-sm">16 : 9</div></AspectRatio></div>
}

export function AvatarExample() {
  return <div className="flex items-center gap-2"><Avatar className="size-10"><AvatarFallback>AB</AvatarFallback></Avatar><Avatar className="size-10"><AvatarFallback>CD</AvatarFallback></Avatar><Avatar className="size-10"><AvatarFallback>+3</AvatarFallback></Avatar></div>
}

export function BadgeExample() {
  return <div className="flex flex-wrap items-center gap-2"><Badge>Neu</Badge><Badge variant="secondary">Entwurf</Badge><Badge variant="outline">Geprüft</Badge><Badge variant="destructive">Gesperrt</Badge></div>
}

export function BreadcrumbExample() {
  return <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#komponenten">Komponenten</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbLink href="#forms">Formulare</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Button</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
}

export function CardExample() {
  return <Card className="w-full max-w-sm"><CardHeader><CardTitle>{text('','Projektstatus')}</CardTitle><CardDescription>Aktualisiert vor 2 Minuten</CardDescription></CardHeader><CardContent className="text-sm">Alle Prüfungen sind abgeschlossen. Die Veröffentlichung kann freigegeben werden.</CardContent><CardFooter><Button size="sm">Öffnen</Button></CardFooter></Card>
}

export function CarouselExample() {
  return <Carousel className="w-full max-w-sm"><CarouselContent>{[1, 2, 3].map(index => <CarouselItem key={index}><div className="bg-muted flex aspect-square items-center justify-center rounded-md text-2xl font-semibold">{index}</div></CarouselItem>)}</CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>
}

export function CodeBlockExample() {
  return <CodeBlock className="w-full max-w-md" language="tsx" code={'<Button variant="outline">\n  Speichern\n</Button>'} />
}

export function CollapsibleExample() {
  const [open, setOpen] = React.useState(false)
  return <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-md"><CollapsibleTrigger asChild><Button variant="ghost" className="justify-between w-full">Details anzeigen<ChevronDownIcon className={open ? 'rotate-180 transition-transform' : 'transition-transform'} /></Button></CollapsibleTrigger><CollapsibleContent className="text-muted-foreground mt-2 text-sm">Zusätzliche Angaben erscheinen nur bei Bedarf.</CollapsibleContent></Collapsible>
}

export function EmptyExample() {
  return <Empty className="max-w-md"><EmptyHeader><EmptyMedia variant="icon"><SearchIcon /></EmptyMedia><EmptyTitle>Keine Ergebnisse</EmptyTitle><EmptyDescription>Passe die Suche an oder entferne Filter.</EmptyDescription></EmptyHeader><EmptyContent><Button variant="outline" size="sm">Filter zurücksetzen</Button></EmptyContent></Empty>
}

export function ItemExample() {
  return <ItemGroup className="max-w-md"><Item><ItemMedia><FileTextIcon className="size-4" /></ItemMedia><ItemContent><ItemTitle>contract.json</ItemTitle><ItemDescription>12 KB · gestern geändert</ItemDescription></ItemContent><ItemActions><Button variant="ghost" size="sm">Öffnen</Button></ItemActions></Item><Separator /><Item><ItemMedia><FileTextIcon className="size-4" /></ItemMedia><ItemContent><ItemTitle>README.md</ItemTitle><ItemDescription>4 KB · vor 3 Tagen</ItemDescription></ItemContent><ItemActions><Button variant="ghost" size="sm">Öffnen</Button></ItemActions></Item></ItemGroup>
}

export function KbdExample() {
  return <div className="flex flex-col gap-3 text-sm"><span className="flex items-center gap-2">Suchen <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup></span><span className="flex items-center gap-2">Speichern <KbdGroup><Kbd>⌘</Kbd><Kbd>S</Kbd></KbdGroup></span></div>
}

export function MarkerExample() {
  return <div className="w-full max-w-md"><Marker>Neue Antwort</Marker></div>
}

export function ProgressExample() {
  return <div className="w-full max-w-sm"><div className="mb-1 flex justify-between text-xs"><span>Import</span><span>64 %</span></div><Progress value={64} /></div>
}

export function SeparatorExample() {
  return <div className="flex max-w-md items-center gap-3 text-sm"><span>Kapitel</span><Separator orientation="vertical" className="h-4" /><span>Seiten</span><Separator orientation="vertical" className="h-4" /><span>Komponenten</span></div>
}

export function ScrollAreaExample() {
  return <ScrollArea className="h-32 w-full max-w-sm rounded-md border p-3"><div className="grid gap-2 text-sm">{Array.from({length: 12}, (_, index) => <div key={index} className="rounded-sm border px-2 py-1">Eintrag {index + 1}</div>)}</div></ScrollArea>
}

export function SkeletonExample() {
  return <div className="flex w-full max-w-sm items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="grid flex-1 gap-2"><Skeleton className="h-3 w-3/4" /><Skeleton className="h-3 w-1/2" /></div></div>
}

export function SpinnerExample() {
  return <div className="flex items-center gap-3 text-sm"><Spinner /><span>Wird geladen …</span></div>
}

export function TableExample() {
  return <Table className="max-w-md"><TableHeader><TableRow><TableHead>Komponente</TableHead><TableHead>Status</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Button</TableCell><TableCell>Geprüft</TableCell></TableRow><TableRow><TableCell>Checkbox</TableCell><TableCell>Entwurf</TableCell></TableRow><TableRow><TableCell>Switch</TableCell><TableCell>Geprüft</TableCell></TableRow></TableBody></Table>
}

export function TabsExample() {
  return <Tabs defaultValue="uebersicht" className="w-full max-w-sm"><TabsList><TabsTrigger value="uebersicht">Übersicht</TabsTrigger><TabsTrigger value="details">Details</TabsTrigger></TabsList><TabsContent value="uebersicht" className="text-sm text-muted-foreground">Kurze Zusammenfassung der Komponente.</TabsContent><TabsContent value="details" className="text-sm text-muted-foreground">Technische Angaben und Quellen.</TabsContent></Tabs>
}

export function AttachmentExample() {
  return <Attachment className="max-w-sm"><AttachmentIcon /><AttachmentContent><AttachmentTitle>contract.json</AttachmentTitle><AttachmentDescription>12 KB</AttachmentDescription></AttachmentContent><AttachmentAction /></Attachment>
}

export function TraceExample() {
  return <Trace className="max-w-md" steps={[{title: 'Quelle gelesen', state: 'done'}, {title: 'Contract exportiert', state: 'done'}, {title: 'Seite geprüft', state: 'active'}, {title: 'Veröffentlichung', state: 'pending'}]} />
}
