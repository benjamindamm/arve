import {
  Alert,
  AlertDescription,
  AlertTitle,
  AspectRatio,
  Attachment,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  Badge,
  Bubble,
  BubbleContent,
  BubbleReactions,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Input,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  Label,
  Marker,
  MarkerContent,
  Message,
  MessageContent,
  MessageFooter,
  MessageHeader,
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  Progress,
  ProgressLabel,
  ProgressValue,
  ScrollArea,
  Separator,
  Skeleton,
  Spinner,
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceLine,
  TraceTitle,
} from '../.bound'
import { useState } from 'react'
import { B, Feedback, Rows } from './ui'
import { FileText, AlertTriangle } from 'lucide-react'
function AlertDemo() {
  const [saved, set] = useState(false)
  return (
    <>
      <Label htmlFor="project">Projektname</Label>
      <Input id="project" defaultValue="Sommerfest" onChange={() => set(false)} />
      {saved ? (
        <Feedback>Speichervorgang im Beispiel erfolgreich.</Feedback>
      ) : (
        <Alert variant="destructive">
          <AlertTriangle size={16} />
          <AlertTitle>Änderungen nicht gespeichert</AlertTitle>
          <AlertDescription>
            Die Speicherung wurde abgelehnt. Deine Eingaben bleiben erhalten. Versuche es jetzt erneut.
            <B onClick={() => set(true)}>Erneut speichern</B>
          </AlertDescription>
        </Alert>
      )}
    </>
  )
}
function Receipt({ file, failed, retry }) {
  return (
    <Attachment state={failed ? 'error' : 'done'}>
      <AttachmentMedia>
        <FileText size={16} />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>{file}</AttachmentTitle>
        <AttachmentDescription>
          PDF · {file === 'Hotelrechnung.pdf' ? 315 : 240} KB ·{' '}
          {failed ? 'Übertragung fehlgeschlagen' : 'Gespeichert'}
        </AttachmentDescription>
      </AttachmentContent>
      {failed && (
        <AttachmentActions>
          <B onClick={retry}>Erneut übertragen</B>
        </AttachmentActions>
      )}
    </Attachment>
  )
}
function Uploads({ name }) {
  const [saved, set] = useState(false),
    [amount, change] = useState(8)
  if (name === 'progress')
    return (
      <>
        <Progress value={amount * 5}>
          <ProgressLabel>Bericht hochladen</ProgressLabel>
          <ProgressValue>{() => amount * 5 + ' %'}</ProgressValue>
        </Progress>
        <div className="between">
          <small>Jahresbericht.pdf · {amount} von 20 MB übertragen</small>
          <B onClick={() => change(amount === 20 ? 8 : amount + 4)}>
            {amount === 20 ? 'Zurücksetzen' : 'Weitere 4 MB'}
          </B>
        </div>
      </>
    )
  if (name === 'empty')
    return saved ? (
      <div className="line">
        <FileText />
        Jahresbericht.pdf · Beispieldatei hinzugefügt<B onClick={() => set(false)}>Entfernen</B>
      </div>
    ) : (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FileText />
          </EmptyMedia>
          <EmptyTitle>Noch keine Dokumente</EmptyTitle>
          <EmptyDescription>Lade dein erstes Dokument hoch, um hier zu beginnen.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button onClick={() => set(true)}>Dokument hochladen</Button>
        </EmptyContent>
      </Empty>
    )
  return (
    <>
      <h2>Belege zum Spesenantrag</h2>
      <Receipt file="Bahnbeleg.pdf" />
      <Receipt file="Hotelrechnung.pdf" failed={!saved} retry={() => set(true)} />
    </>
  )
}
function Waiting({ name }) {
  const [done, set] = useState(false)
  return (
    <>
      <div className="between">
        <h2>Kontakte</h2>
        <B onClick={() => set(!done)}>{done ? 'Neu laden' : 'Laden abschliessen'}</B>
      </div>
      <div className="line" role="status">
        {!done && name === 'spinner' && <Spinner />}
        {done ? '2 Kontakte geladen' : 'Kontakte werden geladen'}
      </div>
      {(name === 'skeleton' || done) &&
        ['Nora Keller', 'Lea Berger'].map((t) => (
          <div className="line" key={t}>
            {done ? (
              <>
                <Person
                  initials={t
                    .split(' ')
                    .map((s) => s[0])
                    .join('')}
                />
                {t}
              </>
            ) : (
              <>
                <Skeleton className="size-9 rounded-full" />
                <div className="stack">
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-3 w-40" />
                </div>
              </>
            )}
          </div>
        ))}
    </>
  )
}
function Person({ initials, status }) {
  return (
    <Avatar>
      <AvatarFallback>{initials}</AvatarFallback>
      {status && <AvatarBadge className="bg-green-700" />}
    </Avatar>
  )
}
function People({ name }) {
  const [liked, set] = useState(false),
    [note, say] = useState('')
  if (name === 'avatar')
    return (
      <>
        <h2>Projektbericht</h2>
        <div className="between">
          <small>Verantwortlich</small>
          <div className="line">
            <Person initials="NK" status />
            <div>
              Nora Keller<div className="hint">Heute erreichbar</div>
            </div>
          </div>
        </div>
        <div className="between">
          <small>Zusammenarbeit</small>
          <AvatarGroup>
            <Person initials="NK" />
            <Person initials="LB" />
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
        </div>
      </>
    )
  if (name === 'bubble')
    return (
      <>
        <h2>Besprechung · Bericht</h2>
        <small>Lea</small>
        <Bubble variant="muted">
          <BubbleContent>Der Bericht ist bereit.</BubbleContent>
          <BubbleReactions>
            <B aria-pressed={liked} onClick={() => set(!liked)}>
              Danke · {liked ? 2 : 1}
            </B>
          </BubbleReactions>
        </Bubble>
        <div className="justify-self-end">
          <small>Noah</small>
          <Bubble>
            <BubbleContent>Danke, ich prüfe ihn heute.</BubbleContent>
          </Bubble>
        </div>
      </>
    )
  if (name === 'marker')
    return (
      <>
        <h2>Planung der Schulung</h2>
        <small>Lina · Gestern, 16:20</small>
        <p>Der Ablauf ist im Entwurf ergänzt.</p>
        <Marker variant="separator">
          <MarkerContent>Ungelesene Nachrichten</MarkerContent>
        </Marker>
        <small>Noah · Heute, 09:10</small>
        <p>Die Unterlagen sind jetzt vollständig.</p>
        <Marker>
          <MarkerContent>4 Unterlagen geprüft</MarkerContent>
        </Marker>
      </>
    )
  const text = 'Ich habe deine Abrechnung geprüft. Die aktualisierte Fassung findest du im Anhang.'
  return (
    <Message align="start">
      <MessageContent>
        <MessageHeader>Lea · Support · 10:24</MessageHeader>
        <p>{text}</p>
        <Receipt file="Abrechnung.pdf" />
        <MessageFooter>
          <B
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(text)
                say('Kopiert')
              } catch {
                say('Text markieren und manuell kopieren.')
              }
            }}
          >
            Kopieren
          </B>
          <Feedback>{note}</Feedback>
        </MessageFooter>
      </MessageContent>
    </Message>
  )
}
function Scroller({ name }) {
  const [count, set] = useState(0)
  if (name === 'scroll-area')
    return (
      <>
        <h2>Schulhaus West</h2>
        <b>Aktivitäten</b>
        <ScrollArea style={{ height: 182 }}>
          <div className="stack">
            {[
              'Bauplan aktualisiert',
              'Termin bestätigt',
              'Kosten geprüft',
              'Raumplan abgelegt',
              'Angebot angefragt',
              'Grundriss freigegeben',
              'Projekt angelegt',
            ].map((t, i) => (
              <p key={t} className="ruled">
                {t} · {12 - i}. November
              </p>
            ))}
          </div>
        </ScrollArea>
      </>
    )
  const items = [
    'Bitte prüfe die Freigabe bis Donnerstag um 14 Uhr.',
    'Ich ergänze vorher die Zahlen.',
    'Die neue Fassung liegt im Projekt.',
    'Ich prüfe jetzt die Summen.',
    'Vielen Dank.',
    'Die Freigabe ist vorbereitet.',
    ...Array.from({ length: count }, (_, i) => 'Ergänzung ' + (i + 1) + ' zum Bericht'),
  ]
  return (
    <>
      <h2>Projektbesprechung</h2>
      <MessageScrollerProvider>
        <MessageScroller style={{ height: 210 }}>
          <MessageScrollerViewport aria-label="Gespräch" role="region" tabIndex={0}>
            <MessageScrollerContent>
              {items.map((text, i) => (
                <MessageScrollerItem messageId={String(i)} key={i}>
                  <div className="ruled">
                    <small>{i % 2 ? 'Nino' : 'Lea'}</small>
                    <p>{text}</p>
                  </div>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton aria-label="Zum Ende" />
        </MessageScroller>
      </MessageScrollerProvider>
      <div>
        <B onClick={() => set(count + 1)}>Nachricht hinzufügen</B>
      </div>
    </>
  )
}
function Trip() {
  const [ratio, set] = useState('16 / 9')
  return (
    <>
      <figure>
        <AspectRatio ratio={ratio === '16 / 9' ? 16 / 9 : 4 / 3}>
          <svg
            role="img"
            aria-label="Bergsee mit bewaldeten Ufern"
            width="100%"
            viewBox="0 0 640 360"
            preserveAspectRatio="xMidYMid slice"
            style={{ display: 'block', borderRadius: 12, height: '100%', background: '#dce9ef' }}
          >
            <defs>
              <linearGradient id="water" x2="0" y2="1">
                <stop stopColor="#82b8bd" />
                <stop offset="1" stopColor="#28626d" />
              </linearGradient>
            </defs>
            <circle cx="470" cy="72" r="37" fill="#fff6cd" />
            <path d="M0 210L145 47 227 130 315 28 485 176 568 96 640 150V240H0" fill="#879faf" />
            <path
              d="M99 100l46-53 50 51-39-14-16 17-9-17zM252 101l63-73 81 71-60-26-10 19-27-21z"
              fill="white"
            />
            <path d="M0 154l124 46 116-45 105 63 169-83 126 37v78H0" fill="#477672" />
            <path d="M0 217h640v143H0" fill="url(#water)" />
            <path d="M0 179l171 50L0 258zm640 0L437 230l203 22z" fill="#244c40" />
            <path d="M70 279h140m60-40h108m8 50h170M258 320h57" stroke="#fff8" strokeWidth="3" />
          </svg>
        </AspectRatio>
        <figcaption style={{ marginTop: 10 }}>
          <h2>Rund um den Bergsee</h2>
          <small>Wanderung · 2 Stunden</small>
        </figcaption>
      </figure>
      <div className="group">
        {['16 / 9', '4 / 3'].map((r) => (
          <B key={r} primary={ratio === r} aria-pressed={ratio === r} onClick={() => set(r)}>
            {r.replace(' / ', ':')}
          </B>
        ))}
      </div>
    </>
  )
}
function Details({ name }) {
  const [open, show] = useState(false)
  if (name === 'item')
    return (
      <>
        <h2>Berichte</h2>
        <Item variant="outline">
          <ItemMedia>
            <FileText />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Jahresbericht 2025</ItemTitle>
            <ItemDescription>Geschäftsjahr 2025 · 24 Seiten</ItemDescription>
          </ItemContent>
          <ItemActions>
            <B aria-expanded={open} onClick={() => show(!open)}>
              {open ? 'Schliessen' : 'Öffnen'}
            </B>
          </ItemActions>
        </Item>
        {open && <p>Inhalt · Jahresrückblick, Kennzahlen und Ausblick</p>}
      </>
    )
  if (name === 'collapsible')
    return (
      <Card>
        <CardHeader>
          <CardTitle>Quartiergarten</CardTitle>
          <CardDescription>In Planung</CardDescription>
        </CardHeader>
        <CardContent>
          <Collapsible defaultOpen>
            <CollapsibleTrigger render={<Button variant="outline" />}>Projektdetails</CollapsibleTrigger>
            <CollapsibleContent>
              <Rows
                items={[
                  ['Standort', 'Nordhof'],
                  ['Ansprechperson', 'Mia Keller'],
                ]}
              />
            </CollapsibleContent>
          </Collapsible>
        </CardContent>
      </Card>
    )
  if (name === 'trace')
    return (
      <>
        <h2>Bericht erstellen</h2>
        <Trace>
          <TraceLine>
            <TraceTitle>Daten eingelesen · 2 s</TraceTitle>
          </TraceLine>
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceLine status="error">
                <TraceTitle>Berechnung fehlgeschlagen</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              Keine Verbindung zur Datenquelle. Prüfe die Verbindung vor dem Neustart.
            </TraceCollapsibleContent>
          </TraceCollapsible>
          <TraceLine status="pending">
            <TraceTitle>Export wartet auf die Berechnung.</TraceTitle>
          </TraceLine>
        </Trace>
      </>
    )
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bibliotheksumbau</CardTitle>
        <CardDescription>Stand der Vorbereitung</CardDescription>
      </CardHeader>
      <CardContent>
        <b>3 Aufgaben offen</b>
        <p>Nächste Besprechung am 26. November</p>
        {open && (
          <ul>
            <li>Grundriss prüfen</li>
            <li>Möbel auswählen</li>
            <li>Termin bestätigen</li>
          </ul>
        )}
      </CardContent>
      <CardFooter>
        <a
          href="#aufgaben"
          onClick={(e) => {
            e.preventDefault()
            show(!open)
          }}
          aria-expanded={open}
        >
          {open ? 'Projekt schliessen' : 'Projekt öffnen'} →
        </a>
      </CardFooter>
    </Card>
  )
}
function DocumentBadges() {
  return (
    <>
      <h2>Dokumente</h2>
      <small>Aktueller Bearbeitungsstand</small>
      <div className="between ruled">
        <span>Budgetplan</span>
        <span>
          <Badge>In Prüfung</Badge>
        </span>
      </div>
      <div className="between ruled">
        <span>Sitzungsprotokoll</span>
        <span>
          <Badge variant="secondary">Freigegeben</Badge>
        </span>
      </div>
    </>
  )
}
function Docs({ name }) {
  if (name === 'separator')
    return (
      <>
        <h2>Bestellübersicht</h2>
        <b>Kontakt</b>
        <p>Lea Meier · lea.meier@example.ch</p>
        <Separator />
        <b>Versand</b>
        <p>Standardversand · Lieferung in 2–3 Werktagen</p>
      </>
    )
  const code = JSON.stringify({ sprache: 'de', format: 'pdf' }, null, 2)
  return (
    <>
      <h2>Bericht konfigurieren</h2>
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>bericht.json</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} aria-label="Kopieren" />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>{code}</CodeBlockContent>
      </CodeBlock>
      <small>Wenn Kopieren nicht verfügbar ist, markiere den Code und kopiere ihn manuell.</small>
    </>
  )
}
export const display = {
  alert: AlertDemo,
  attachment: Uploads,
  progress: Uploads,
  empty: Uploads,
  avatar: People,
  bubble: People,
  marker: People,
  message: People,
  'message-scroller': Scroller,
  'scroll-area': Scroller,
  'aspect-ratio': Trip,
  spinner: Waiting,
  skeleton: Waiting,
  item: Details,
  collapsible: Details,
  card: Details,
  trace: Details,
  'code-block': Docs,
  separator: Docs,
  badge: DocumentBadges,
}
