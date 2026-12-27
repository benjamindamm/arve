import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  FieldError,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Input,
  Label,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Toaster,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../.bound'
import { useToastManager } from '../.bound/ui/toast'
import { useState, useEffect } from 'react'
import { Save } from 'lucide-react'
import { B, Check, Feedback } from './ui'
function RenameProjectPopover() {
  const [title, setTitle] = useState('Wochenbericht')
  const [draft, setDraft] = useState(title)
  const [open, setOpen] = useState(false)
  const valid = draft.trim().length > 0

  function save(event) {
    event.preventDefault()
    if (!valid) return
    setTitle(draft.trim())
    setOpen(false)
  }

  return (
    <div className="between">
      <div>
        <small>Projektübersicht</small>
        <h2>{title}</h2>
      </div>
      <Popover
        open={open}
        onOpenChange={(next) => {
          if (next) setDraft(title)
          setOpen(next)
        }}
      >
        <PopoverTrigger render={<Button variant="outline" />}>Projektname ändern</PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Projektname</PopoverTitle>
          </PopoverHeader>
          <form className="stack" onSubmit={save}>
            <Label htmlFor="project">Name</Label>
            <Input
              id="project"
              value={draft}
              aria-invalid={!valid}
              onChange={(event) => setDraft(event.target.value)}
            />
            {!valid && <FieldError>Gib einen Projektnamen ein.</FieldError>}
            <div className="line justify-end">
              <Button variant="outline" type="button" onClick={() => setOpen(false)}>
                Schliessen
              </Button>
              <Button type="submit" disabled={!valid}>
                Speichern
              </Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  )
}

function Modal({ name }) {
  const alert = name === 'alert-dialog',
    drawer = name === 'drawer',
    sheet = name === 'sheet'
  const [title, rename] = useState(alert ? 'Sommerfest' : sheet ? 'Gartenplanung' : 'Sommerausstellung'),
    [draft, edit] = useState(title),
    [open, set] = useState(false),
    [filter, apply] = useState(null),
    [checked, check] = useState(true)
  if (!title)
    return (
      <div className="between">
        Projekt im Beispiel gelöscht.<B onClick={() => rename('Sommerfest')}>Zurücksetzen</B>
      </div>
    )
  const props = {
    open,
    onOpenChange: (v) => {
      if (v) {
        edit(title)
        check(filter ?? true)
      }
      set(v)
    },
  }
  const form = (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault()
        if (drawer) apply(checked)
        else rename(draft.trim())
        set(false)
      }}
    >
      {drawer ? (
        <Check checked={checked} set={check}>
          Nur offene Aufträge
        </Check>
      ) : (
        <>
          <Label htmlFor="project">Projektname</Label>
          <Input
            id="project"
            value={draft}
            aria-invalid={!draft.trim()}
            onChange={(e) => edit(e.target.value)}
          />
          {!draft.trim() && <FieldError>Gib einen Projektnamen ein.</FieldError>}
        </>
      )}
      <div className="line justify-end">
        <B type="button" onClick={() => set(false)}>
          {drawer ? 'Schliessen' : 'Abbrechen'}
        </B>
        <Button type="submit" disabled={!draft.trim()}>
          {drawer ? (checked ? 12 : 28) + ' Aufträge anzeigen' : sheet ? 'Änderungen speichern' : 'Speichern'}
        </Button>
      </div>
    </form>
  )
  return (
    <div className="between">
      <div>
        <small>{drawer ? 'Auftragsliste' : 'Projektübersicht'}</small>
        <h2>{drawer ? (filter ? '12 offene Aufträge' : '28 Aufträge') : title}</h2>
      </div>
      {alert ? (
        <AlertDialog {...props}>
          <AlertDialogTrigger render={<Button variant="destructive" />}>Projekt löschen</AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Projekt Sommerfest löschen?</AlertDialogTitle>
              <AlertDialogDescription>
                Das Projekt und seine Dateien werden endgültig gelöscht. Diese Handlung kann nicht rückgängig
                gemacht werden.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Abbrechen</AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                onClick={() => {
                  set(false)
                  rename('')
                }}
              >
                Projekt löschen
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ) : drawer ? (
        <Drawer {...props} showSwipeHandle>
          <DrawerTrigger render={<B />}>Filter öffnen</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Aufträge filtern</DrawerTitle>
            </DrawerHeader>
            <div className="p-4">{form}</div>
          </DrawerContent>
        </Drawer>
      ) : sheet ? (
        <Sheet {...props}>
          <SheetTrigger render={<B />}>Projekt bearbeiten</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Projekt bearbeiten</SheetTitle>
            </SheetHeader>
            <div className="p-4">{form}</div>
          </SheetContent>
        </Sheet>
      ) : (
        <Dialog {...props}>
          <DialogTrigger render={<B />}>Projekt umbenennen</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Projekt umbenennen</DialogTitle>
            </DialogHeader>
            {form}
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
function Menus({ name }) {
  const bar = name === 'menubar',
    context = name === 'context-menu'
  const [grid, check] = useState(true),
    [view, set] = useState('Kompakt'),
    [note, say] = useState(''),
    [confirm, ask] = useState(false)
  const save = () => say('Bericht gespeichert.'),
    del = () => ask(true)
  const actions = (
    <>
      <DropdownMenuItem onClick={save}>Bericht speichern</DropdownMenuItem>
      {!context && (
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Exportieren</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {['PDF', 'CSV'].map((t) => (
              <DropdownMenuItem key={t} onClick={() => say(t + ' vorbereitet.')}>
                {t}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      )}
    </>
  )
  const options = (
    <>
      <DropdownMenuCheckboxItem checked={grid} onCheckedChange={check} closeOnClick={false}>
        Raster anzeigen
      </DropdownMenuCheckboxItem>
      {!context && (
        <DropdownMenuRadioGroup value={view} onValueChange={set}>
          {['Kompakt', 'Komfortabel'].map((t) => (
            <DropdownMenuRadioItem key={t} value={t}>
              {t}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      )}
    </>
  )
  const remove = (
    <>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive" onClick={del}>
        Bericht löschen
      </DropdownMenuItem>
    </>
  )
  const report = (
    <div
      className="stack border rounded-lg"
      style={{
        padding: view === 'Kompakt' ? 14 : 24,
        background: grid
          ? 'repeating-linear-gradient(0deg,#fff,#fff 23px,#f5f5f5 23px,#f5f5f5 24px)'
          : 'white',
      }}
    >
      <h2>{context ? 'Quartalsbericht' : 'Monatsbericht'}</h2>
      <small>
        {grid ? 'Raster eingeblendet' : 'Raster ausgeblendet'} · {view}
      </small>
    </div>
  )
  return (
    <>
      {bar ? (
        <Menubar>
          {['Datei', 'Bearbeiten', 'Ansicht'].map((t, j) => (
            <MenubarMenu key={t}>
              <MenubarTrigger>{t}</MenubarTrigger>
              <MenubarContent>
                {j === 0 ? (
                  <>
                    {actions}
                    {remove}
                  </>
                ) : j === 1 ? (
                  <MenubarItem onClick={() => say('Titel bearbeiten ausgewählt.')}>
                    Titel bearbeiten
                  </MenubarItem>
                ) : (
                  options
                )}
              </MenubarContent>
            </MenubarMenu>
          ))}
        </Menubar>
      ) : (
        <div>
          <DropdownMenu>
            <DropdownMenuTrigger render={<B />}>
              {context ? 'Berichtsaktionen' : 'Berichtaktionen'}
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {actions}
              {options}
              {remove}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
      {context ? (
        <ContextMenu>
          <ContextMenuTrigger tabIndex={0}>{report}</ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem onClick={save}>Bericht speichern</ContextMenuItem>
            <ContextMenuCheckboxItem checked={grid} onCheckedChange={check}>
              Raster anzeigen
            </ContextMenuCheckboxItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive" onClick={del}>
              Bericht löschen
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      ) : (
        report
      )}
      {confirm && (
        <div className="line">
          Bericht löschen?<B onClick={() => ask(false)}>Abbrechen</B>
          <B
            onClick={() => {
              say('Löschen im Beispiel bestätigt')
              ask(false)
            }}
          >
            Bestätigen
          </B>
        </div>
      )}
      <Feedback>{note}</Feedback>
    </>
  )
}
function Hint({ name }) {
  const [open, set] = useState(false)
  if (name === 'tooltip')
    return (
      <TooltipProvider>
        <div className="between pt-8">
          <b>Jahresbericht</b>
          <Tooltip>
            <TooltipTrigger render={<B aria-label="Dokument speichern" />} onClick={() => set(true)}>
              <Save />
            </TooltipTrigger>
            <TooltipContent>Dokument speichern</TooltipContent>
          </Tooltip>
        </div>
        <small>Speichert im aktuellen Projekt.</small>
        {open && <Feedback>Speichern im Beispiel bestätigt</Feedback>}
      </TooltipProvider>
    )
  const info = (
    <>
      <b>Nora Keller · Projektleitung</b>
      <p>Koordiniert die Einführung des Kundenportals.</p>
    </>
  )
  return (
    <>
      <h2>Kundenportal</h2>
      <p>
        Verantwortlich ·{' '}
        <HoverCard>
          <HoverCardTrigger
            href="#profil"
            onClick={(e) => {
              e.preventDefault()
              set(!open)
            }}
          >
            Nora Keller
          </HoverCardTrigger>
          <HoverCardContent>{info}</HoverCardContent>
        </HoverCard>
      </p>
      {open && (
        <div id="profil">
          {info}
          <small>Team · Digitale Dienste</small>
        </div>
      )}
    </>
  )
}
function Archive() {
  const toast = useToastManager()
  const [archived, move] = useState(true)
  useEffect(() => {
    if (!archived) return
    const id = toast.add({
      title: 'Notiz archiviert',
      description: 'Im Archiv verfügbar.',
      timeout: 0,
      actionProps: { children: 'Rückgängig', onClick: () => move(false) },
    })
    return () => toast.close(id)
  }, [archived])
  return (
    <>
      <h2>{archived ? 'Archiv' : 'Notizen'}</h2>
      <div className="between">
        Sitzungsnotiz<B onClick={() => move(!archived)}>{archived ? 'Wiederherstellen' : 'Archivieren'}</B>
      </div>
    </>
  )
}
function ToastDemo() {
  return (
    <Toaster>
      <Archive />
    </Toaster>
  )
}
export const layers = {
  dialog: Modal,
  'alert-dialog': Modal,
  drawer: Modal,
  popover: RenameProjectPopover,
  sheet: Modal,
  'hover-card': Hint,
  tooltip: Hint,
  toast: ToastDemo,
  'context-menu': Menus,
  'dropdown-menu': Menus,
  menubar: Menus,
}
