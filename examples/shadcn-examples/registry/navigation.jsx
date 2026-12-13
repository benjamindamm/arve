import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
  Kbd,
  KbdGroup,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from '../.bound'
import { useState, useEffect, Fragment } from 'react'
import { ChevronLeft, ChevronRight, Pin, Save } from 'lucide-react'
import { B, Rows, Feedback } from './ui'
function Path() {
  const labels = ['Start', 'Bauprojekte', 'Schulhaus Nord'],
    [i, set] = useState(2)
  return (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          {labels.slice(0, i + 1).map((label, j) => (
            <Fragment key={label}>
              {j > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {j === i ? (
                  <BreadcrumbPage>{label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    href={'#' + j}
                    onClick={(e) => {
                      e.preventDefault()
                      set(j)
                    }}
                  >
                    {label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      <Card>
        <CardHeader>
          <CardTitle>{labels[i]}</CardTitle>
        </CardHeader>
        <CardContent>
          {i === 2 ? (
            <>
              <p>Neubau für zwölf Schulklassen</p>
              <small>Geplanter Bezug im Sommer 2028</small>
            </>
          ) : (
            <B onClick={() => set(i + 1)}>
              {labels[i + 1]}
              <ChevronRight />
            </B>
          )}
        </CardContent>
      </Card>
    </>
  )
}
function Reports() {
  const [api, bind] = useState(),
    [i, set] = useState(0)
  useEffect(() => {
    if (!api) return
    const change = () => set(api.selectedScrollSnap())
    api.on('select', change)
    return () => {
      api.off('select', change)
    }
  }, [api])
  return (
    <Carousel setApi={bind} aria-label="Berichtsvorschauen" tabIndex={0}>
      <CarouselContent>
        {['Monatsübersicht', 'Erträge', 'Kosten'].map((label, j) => (
          <CarouselItem key={label}>
            <Card>
              <CardHeader>
                <CardDescription>Oktober 2026</CardDescription>
                <CardTitle>{label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="line" style={{ height: 66, alignItems: 'end' }}>
                  {[
                    [22, 30, 18, 44, 56, 42],
                    [32, 50, 42, 55, 60, 62],
                    [10, 20, 24, 11, 4, 20],
                  ][j].map((height, n) => (
                    <div key={n} style={{ height, background: '#252525', borderRadius: 4, flex: 1 }} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="between mt-3">
        <CarouselPrevious aria-label="Vorheriger Bericht" />
        <span role="status">Bericht {i + 1} von 3</span>
        <CarouselNext aria-label="Nächster Bericht" />
      </div>
    </Carousel>
  )
}
function Commands() {
  const [msg, set] = useState('')
  return (
    <>
      <Command label="Befehle">
        <CommandInput placeholder="Befehl suchen…" />
        <CommandList>
          <CommandEmpty>Kein Befehl gefunden</CommandEmpty>
          <CommandGroup>
            <CommandItem onSelect={() => set('Bericht gespeichert.')}>
              Bericht speichern<CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => set('Export vorbereitet.')}>Bericht exportieren</CommandItem>
            <CommandItem disabled>Bericht freigeben</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <Feedback>{msg}</Feedback>
    </>
  )
}
function Keys() {
  const [count, set] = useState(0)
  return (
    <>
      <div className="line">
        <Button
          onClick={() => set(count + 1)}
          onKeyDown={(e) => {
            if (e.ctrlKey && e.key.toLowerCase() === 's') {
              e.preventDefault()
              set(count + 1)
            }
          }}
        >
          <Save />
          Speichern
        </Button>
        <KbdGroup>
          <Kbd>Ctrl</Kbd> + <Kbd>S</Kbd>
        </KbdGroup>
      </div>
      <Feedback>
        {count ? 'Gespeichert · ' + count : 'Windows und Linux · Beide Tasten gemeinsam drücken'}
      </Feedback>
    </>
  )
}
function Navigation() {
  const [i, set] = useState(0),
    labels = ['Übersicht', 'Umsatzbericht', 'Kostenbericht']
  const link = (j) => (
    <NavigationMenuLink
      key={j}
      href={'#' + j}
      closeOnClick
      active={i === j}
      onClick={(e) => {
        e.preventDefault()
        set(j)
      }}
    >
      {labels[j]}
      {j > 0 && (
        <small style={{ display: 'block' }}>
          {j === 1 ? 'Einnahmen nach Monat' : 'Ausgaben nach Kategorie'}
        </small>
      )}
    </NavigationMenuLink>
  )
  return (
    <>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>{link(0)}</NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Berichte</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="stack p-3">
                {link(1)}
                {link(2)}
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <h2>{labels[i]}</h2>
      <p>{['Oktober 2026', 'CHF 12 400', 'CHF 8 200'][i]}</p>
    </>
  )
}
function Rail() {
  const [i, set] = useState(0),
    [shown, toggle] = useState(true),
    labels = ['Übersicht', 'Monatsberichte', 'Einstellungen']
  return (
    <SidebarProvider style={{ minHeight: 0, '--sidebar-width': '144px' }}>
      <div className="stack">
        <B aria-expanded={shown} onClick={() => toggle(!shown)}>
          Menü
        </B>
        {shown && (
          <Sidebar collapsible="none">
            <SidebarContent>
              <SidebarMenu>
                {labels.map((t, j) => (
                  <SidebarMenuItem key={t}>
                    <SidebarMenuButton isActive={j === i} onClick={() => set(j)}>
                      {t}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>
        )}
      </div>
      <div className="p-3 min-w-0">
        <h2>{labels[i]}</h2>
        {['12 erstellte Berichte', 'Oktober 2026', 'Sprache · Deutsch'][i]}
      </div>
    </SidebarProvider>
  )
}
function Pages() {
  const [i, set] = useState(1)
  return (
    <>
      <h2>Belegarchiv</h2>
      <Rows
        items={
          [
            [
              ['Porto', '16.11.2026'],
              ['Fachliteratur', '15.11.2026'],
            ],
            [
              ['Büromaterial', '12.11.2026'],
              ['Bahnfahrt Bern', '09.11.2026'],
            ],
            [
              ['Verpflegung', '08.11.2026'],
              ['Parkgebühr', '07.11.2026'],
            ],
          ][i]
        }
      />
      <Pagination aria-label="Belegseiten">
        <PaginationContent>
          {[i - 1, 0, 1, 2, i + 1].map((j, n) => {
            const enabled = j >= 0 && j < 3
            return (
              <PaginationItem key={n}>
                <PaginationLink
                  aria-disabled={!enabled}
                  aria-label={n === 0 ? 'Zurück' : n === 4 ? 'Weiter' : undefined}
                  href={enabled ? '#' + j : undefined}
                  isActive={n === i + 1}
                  onClick={(e) => {
                    e.preventDefault()
                    if (enabled) set(j)
                  }}
                >
                  {n === 0 ? <ChevronLeft /> : n === 4 ? <ChevronRight /> : j + 1}
                </PaginationLink>
              </PaginationItem>
            )
          })}
        </PaginationContent>
      </Pagination>
      <small role="status">Seite {i + 1} von 3</small>
    </>
  )
}
function ReportTabs() {
  return (
    <>
      <h2>Monatsbericht · Oktober 2026</h2>
      <Tabs defaultValue={0}>
        <TabsList activateOnFocus={false} aria-label="Aufträge">
          <TabsTrigger value={0}>Übersicht</TabsTrigger>
          <TabsTrigger value={1}>Einzelheiten</TabsTrigger>
        </TabsList>
        <TabsContent value={0}>24 abgeschlossen · 3 offen</TabsContent>
        <TabsContent value={1}>
          <Rows
            items={[
              ['Abgeschlossen · Inland', '18'],
              ['Abgeschlossen · Ausland', '6'],
              ['Offen · Inland', '3'],
            ]}
          />
        </TabsContent>
      </Tabs>
    </>
  )
}
function Format() {
  const [a, set] = useState(['Fett', 'Kursiv'])
  return (
    <>
      <ToggleGroup multiple variant="outline" aria-label="Textformat" value={a} onValueChange={set}>
        {['Fett', 'Kursiv'].map((s) => (
          <ToggleGroupItem key={s} value={s}>
            {s}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p
        style={{
          fontWeight: a.includes('Fett') ? 700 : 400,
          fontStyle: a.includes('Kursiv') ? 'italic' : 'normal',
        }}
      >
        Rückblick auf das Quartal
      </p>
      <div>
        <Toggle variant="outline">
          <Pin />
          Bericht anheften
        </Toggle>
      </div>
    </>
  )
}
export const navigation = {
  breadcrumb: Path,
  carousel: Reports,
  command: Commands,
  kbd: Keys,
  'navigation-menu': Navigation,
  sidebar: Rail,
  pagination: Pages,
  tabs: ReportTabs,
  'toggle-group': Format,
}
