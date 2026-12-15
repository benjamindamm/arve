import Link from 'next/link'
import type { ReactNode } from 'react'
import { authoringSkills } from './authoring-skills'
import { EditorialDemo } from './editorial-demo'
import { editorialStates } from './editorial'
import { ArveChapterNavigation, handbookGroups } from './arve-chapter-navigation'
import { SkillFile } from './skill-file'
import { SkillDisclosure } from './authoring-skill-index'
import { staticPublication } from './site-path'
import { CopyTextButton } from './copy-text-button'
import { ColorReviewCard } from '../agent-ui/color-review'
import { makeColorReview } from '../agent-ui/register'
import { exampleDiscussion } from '../agent-ui/color-discussion'
import { StaticMcpGuide } from './static-mcp-guide'
import { UIContractsGuide } from './ui-contracts-guide'
import { EditorialReviewGuide } from './editorial-review-guide'
import './arve-guide.css'
export const arveChapters = [
  {
    slug: '',
    title: 'Überblick',
    summary: 'Vom ersten Entwurf zur geprüften Regel für Menschen und Agenten.',
  },
  {
    slug: 'arbeitsweise',
    title: 'Arbeitsweise und Daten',
    summary: 'Wer entscheidet, wo Inhalte liegen und wie sie veröffentlicht werden.',
  },
  {
    slug: 'rechte-und-freigabe',
    title: 'Rechte und Freigabe',
    summary:
      'Entwürfe gemeinsam bearbeiten, geprüfte Fassungen veröffentlichen und Änderungen nachvollziehen.',
  },
  {
    slug: 'redaktion',
    title: 'Redaktion und Seitenstatus',
    summary: 'Offene Fragen klären und den geprüften Umfang sichtbar machen.',
  },
  {
    slug: 'aenderungen-pruefen',
    title: 'Änderungen mit Agenten prüfen',
    summary:
      'Vergleiche den Entwurf mit der Veröffentlichung, gib dem Agenten Rückmeldung und kläre, wer die Seite freigibt.',
  },
  {
    slug: 'autoren-skills',
    title: 'Autoren-Skills',
    summary: 'Wähle eine Anleitung für dein Thema und gib dem Agenten die passenden Quellen mit.',
  },
  {
    slug: 'ui-contracts',
    title: 'UI Contracts',
    summary: 'Optionale Erweiterung für die Komponentenregeln im Handbuch.',
  },
  {
    slug: 'statischer-mcp',
    title: 'MCP für statische Websites',
    summary: 'Das Handbuch über ein lokales MCP-Paket mit eurem KI-Werkzeug verbinden.',
  },
  {
    slug: 'agenten',
    title: 'Agenten und MCP',
    summary: 'Veröffentlichte Regeln finden und ihre Grenzen erkennen.',
  },
  {
    slug: 'interaktion-mit-agenten',
    title: 'Interaktion mit Agenten',
    summary: 'Vorschläge vergleichen, Entscheidungen klären und ins Gespräch übernehmen.',
  },
  {
    slug: 'eigenes-system',
    title: 'Ein eigenes System aufbauen',
    summary: 'Eigene Quellen nutzen oder mit der Referenz beginnen.',
  },
]
const roles = ['Leser', 'Autor', 'Herausgeber', 'Administrator']
const skillTopics: Record<string, string> = {
  animation: 'Animation',
  loading: 'Laden und Fortschritt',
  color: 'Farben',
  component: 'Komponenten',
  'content-layouts': 'Inhaltslayouts',
  'data-visualization': 'Datenvisualisierung',
  icons: 'Icons',
  interaction: 'Interaktion',
  'page-layouts': 'Seitenlayouts',
  'page-types': 'Seitentypen',
  pattern: 'UX-Patterns',
  'shape-layers': 'Form und Ebenen',
  spacing: 'Abstände',
  typography: 'Typografie',
}
const authorTask =
  'Lies den passenden Arve-Autoren-Skill für <Thema>. Erarbeite für <Systemname> eine Handbuchseite. Quellen: <Ansichten und vorhandene Vorgaben>. Trenne belegte Regeln, Vorschläge und offene Fragen. Frage nach fehlenden Entscheidungen. Nutze passende CMS-Bausteine für anschauliche Vergleiche statt langer Erklärungen. Die Ausarbeitung bleibt ein Entwurf zur Prüfung.'
const readerTask =
  'Nutze den verbundenen Arve-MCP. Wähle <Systemname>. Finde die veröffentlichten Regeln zu <Thema>. Nenne die Quellen, den redaktionellen Stand und die Einsatzgrenzen. Trenne allgemeine Regeln von Beispielentscheidungen. Kennzeichne offene Fragen und erfinde keine fehlende Vorgabe. Lade die für deine Antwort benötigten Abschnitte vollständig nach.'
function ReviewLink() {
  return (
    <p>
      <Link href="/handbuch/aenderungen-pruefen">Änderungen mit Agenten prüfen →</Link>
    </p>
  )
}
function CmsEntry() {
  return staticPublication ? (
    <p>
      Zum Bearbeiten eure laufende Arve-Installation öffnen. Diese statische Website zeigt den
      veröffentlichten Stand.
    </p>
  ) : (
    <p>
      <Link href="/admin/handbook">Handbuch im Seitenbaum bearbeiten →</Link>
    </p>
  )
}
function TextToCopy({ text, label }: { text: string; label: string }) {
  return (
    <div className="guide-command">
      <pre>
        <code>{text}</code>
      </pre>
      <CopyTextButton value={text} label={label} />
    </div>
  )
}
function StartPaths() {
  return (
    <div className="arve-guide-cards">
      <section>
        <h3>Eigene Quellen vorhanden?</h3>
        <p>
          Wähle ein Thema: etwa Farben, ein Layout oder ein Bedienmuster. Sammle vorhandene Ansichten und
          Vorgaben.
        </p>
        <Link href="/handbuch/eigenes-system#eigener-bestand">Eigenen Bestand beginnen →</Link>
      </section>
      <section>
        <h3>Erst Orientierung gesucht?</h3>
        <p>
          Erkunde die mitgelieferte Referenz im Systemüberblick. Dafür genügt der Browser. Eine Kopie ist ein
          eigener Schritt und übernimmt noch keine passenden Firmenregeln.
        </p>
        <Link href="/">Systemüberblick ansehen →</Link>
      </section>
    </div>
  )
}
export function ArveGuideShell({
  section,
  children,
  currentTitle,
}: {
  section: string
  children: ReactNode
  currentTitle?: string
}) {
  return (
    <main id="inhalt" className="shell arve-guide">
      <ArveChapterNavigation chapters={arveChapters} current={section} currentTitle={currentTitle} />
      <article>{children}</article>
    </main>
  )
}
export async function ArveGuide({ section = '' }: { section?: string }) {
  const chapter = arveChapters.find((c) => c.slug === section)!
  const skills = section === 'autoren-skills' ? await authoringSkills() : []
  return (
    <ArveGuideShell section={section}>
      <p className="arve-guide-eyebrow">Arve · Funktionen und Arbeitsweise</p>
      <h1>{chapter.title}</h1>
      <p className="lead">{chapter.summary}</p>
      {section === '' && (
        <>
          <p>
            Arve hält fest, welche Regeln euer Team beschlossen hat. Ein Agent kann eine Änderung vorbereiten.
            Ihr prüft sie an einem Beispiel und entscheidet, welche Fassung für Leser und Agenten gilt.
          </p>
          <h2 id="erster-durchlauf">Erster Durchlauf</h2>
          <p>
            Auf der Seite „Häufige Fragen“ sollen zwei Antworten gleichzeitig lesbar bleiben. Ein Agent
            ersetzt die Abbildung durch ein bedienbares Beispiel. Beim Testen zeigt sich ein Fehler.
          </p>
          <ol className="guide-workflow">
            <li>
              <Link href="/handbuch/eigenes-system#eigener-bestand">Seite einrichten</Link> · Ordne die Seite
              ein und halte die Regel mit ihrer Quelle fest.
            </li>
            <li>
              <Link href="/handbuch/aenderungen-pruefen">Auftrag kopieren und Entwurf vergleichen</Link> ·
              Öffne beide Fragen und gib die Abweichung an den Agenten zurück.
            </li>
            <li>
              <Link href="/handbuch/redaktion">Korrektur prüfen</Link> · Bleiben beide Antworten offen? Halte
              ungeklärte Punkte fest.
            </li>
            <li>
              <Link href="/handbuch/rechte-und-freigabe#freigabe">Fassung freigeben und veröffentlichen</Link>{' '}
              · Der Herausgeber entscheidet über den gespeicherten Stand.
            </li>
            <li>
              <Link href="/handbuch/agenten#antwort">Veröffentlichte Regel lesen lassen</Link> · Prüfe, ob die
              Agentenantwort Quelle und Geltungsbereich nennt.
            </li>
          </ol>
          <StartPaths />
          <CmsEntry />
          <h2>Im Handbuch</h2>
          <div className="arve-guide-cards">
            {handbookGroups(arveChapters).map((group) => (
              <section key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.path}>
                      <Link href={item.path}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      )}

      {section === 'arbeitsweise' && (
        <>
          <h2>Wer übernimmt welche Aufgabe?</h2>
          <div className="arve-guide-cards">
            <section>
              <h3>Ausarbeiten</h3>
              <p>Der Autor sammelt Quellen, arbeitet mit dem Agenten und übernimmt den Entwurf ins CMS.</p>
            </section>
            <section>
              <h3>Fachlich entscheiden</h3>
              <p>
                Die zuständige Person klärt widersprüchliche oder fehlende Regeln und benennt den geprüften
                Umfang.
              </p>
            </section>
            <section>
              <h3>Veröffentlichen</h3>
              <p>Ein Herausgeber kontrolliert den gespeicherten Entwurf und veröffentlicht ihn bewusst.</p>
            </section>
          </div>
          <p>
            Legt vor dem ersten Durchlauf fest, wer diese Aufgaben übernimmt. Eine Person kann mehrere
            Aufgaben übernehmen. Schreib- und Veröffentlichungsrechte werden pro Design-System im CMS
            vergeben.
          </p>
          <p>
            <Link href="/handbuch/autoren-skills#arbeitsweg">
              Vom Auftrag bis zur veröffentlichten Seite →
            </Link>
          </p>
          <p>
            <Link href="/handbuch/rechte-und-freigabe">Rechte und Freigabe einrichten →</Link>
          </p>
          <h2>Wie eine Regel zu den Lesern gelangt</h2>
          <ol className="guide-flow">
            <li>Quelle</li>
            <li>Entwurf</li>
            <li>Menschliche Prüfung</li>
            <li>Veröffentlichung</li>
            <li>Portal und MCP</li>
          </ol>
          <p>
            Ein Autor macht aus der Quelle einen Entwurf. Bei offenen Fragen geht er zur Korrektur zurück.
            Erst nach der Freigabe veröffentlicht der Herausgeber die Regel. Jetzt können Menschen im Portal
            und Agenten über MCP dieselbe Fassung lesen.
          </p>
          <h2>Wo die Inhalte liegen</h2>
          <p>
            Payload CMS speichert die Handbücher, Seitenbäume und Versionen in PostgreSQL. Portal und MCP
            lesen denselben veröffentlichten Stand. Ein Entwurf ist nur für berechtigte Personen in der
            Redaktion sichtbar.
          </p>
          <h2>Referenz und statische Ausgabe</h2>
          <p>
            Der eingecheckte Referenzexport richtet beim ersten Start das shadcn-Handbuch ein. Bestehende
            Inhalte werden nicht überschrieben. Spätere Datenbankänderungen werden bewusst in den Export
            übernommen.
          </p>
          <p>
            Die statische Website nutzt diesen Export und funktioniert ohne Datenbank. Das CMS braucht die
            laufende Anwendung. Für den MCP-Zugang zur statischen Website gibt es ein separates Paket. Das
            Arve-Handbuch selbst wird mit dem Anwendungscode gepflegt.
          </p>
        </>
      )}
      {section === 'rechte-und-freigabe' && (
        <>
          <h2>Wer darf was?</h2>
          <p>
            Die Rechte gelten im zugewiesenen Design-System. Administratoren verwalten alle Systeme und
            Benutzer. Veröffentlichte Seiten sind öffentlich lesbar.
          </p>
          <div className="gd-scroll gd-comparison" role="region" aria-label="Rechte der Rollen" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Aufgabe</th>
                  {roles.map((role) => (
                    <th key={role} scope="col">
                      {role}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Veröffentlichte Seiten lesen', 0],
                  ['Entwürfe und Versionen ansehen', 1],
                  ['Entwürfe bearbeiten und Prüfung anfragen', 1],
                  ['Version als Entwurf wiederherstellen', 1],
                  ['Freigeben und veröffentlichen', 2],
                  ['Veröffentlichung zurückziehen oder Seite löschen', 2],
                  ['Portalvergleich „Änderungen prüfen“ öffnen', 1],
                ].map(([action, min]) => (
                  <tr key={action}>
                    <th scope="row">{action}</th>
                    {roles.map((role, i) => (
                      <td key={role} data-label={role}>
                        {i >= Number(min) ? 'Ja' : 'Nein'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Autoren sehen eigene und zugewiesene Entwürfe im Portal. Herausgeber prüfen alle Entwürfe
            ihres Systems. Nur bestätigte menschliche Konten können freigeben und veröffentlichen.
          </p>
          <h2>Rechte zuweisen</h2>
          <p>
            Als Administrator unter <strong>Benutzer → Rechte pro Design-System</strong> das System und die
            Rolle wählen. Eine Person kann in verschiedenen Systemen unterschiedliche Rollen haben. Das erste
            Konto einer neuen Installation wird Administrator.
          </p>
          <p>Eine Leserrolle macht ein System nicht vertraulich.</p>
          <h2 id="freigabe">Vom Entwurf zur Veröffentlichung</h2>
          <ol>
            <li>
              <strong>Ausarbeiten.</strong> Bearbeite den Inhalt und wähle „Entwurf speichern“.
            </li>
            <li>
              <strong>Prüfung anfragen.</strong> Den redaktionellen Stand auf „Im Review“ setzen und den
              Entwurf speichern.
            </li>
            <li>
              <strong>Freigeben.</strong> Ein Herausgeber prüft den gespeicherten Inhalt, setzt „Geprüft“ und
              speichert erneut als Entwurf.
            </li>
            <li>
              <strong>Veröffentlichen.</strong> Den unveränderten Stand veröffentlichen. Portal und MCP zeigen
              danach diese Fassung.
            </li>
          </ol>
          <p>
            Jede Inhaltsänderung hebt die Freigabe auf. Während der Überarbeitung bleibt die bisher
            veröffentlichte Fassung sichtbar. Ein Herausgeber kann allein prüfen und veröffentlichen. Ein
            verpflichtendes Vier-Augen-Prinzip ist nicht eingerichtet.
          </p>
          <ReviewLink />
          <h2 id="versionen">Frühere Fassungen nutzen</h2>
          <p>
            Unter „Versionen“ lassen sich gespeicherte Fassungen vergleichen. Wiederherstellen erzeugt immer
            einen Entwurf. Die aktuelle Veröffentlichung bleibt sichtbar. Die wiederhergestellte Fassung muss
            erneut geprüft und freigegeben werden.
          </p>
          <h2>Änderungen nachvollziehen</h2>
          <p>
            Der <strong>Veröffentlichungsverlauf</strong> im CMS hält Person, Zeitpunkt, Aktion und konkrete
            Version fest. Ein Inhaltsabgleich verbindet die Freigabe mit genau dieser Fassung. Einträge lassen
            sich im CMS und über die API weder bearbeiten noch löschen.
          </p>
          <p>
            Bestandsinhalte werden erhalten. Historische Freigaben werden nicht nachträglich erfunden. Neue
            gespeicherte Versionen bleiben erhalten. Bereits früher gelöschte Versionen können nicht
            zurückgeholt werden.
          </p>
          <details className="guide-more">
            <summary>Was dabei getrennt bleibt</summary>
            <p>
              Die Rechte gelten für Seiten, Implementierungsnachweise und zugeordnete Dateien. Der
              Veröffentlichungsverlauf ist kein Schutz gegen privilegierte Änderungen direkt an der Datenbank.
              Gemeinsame Releases eines ganzen Handbuchs und Anmeldung über einen
              Unternehmens-Identitätsanbieter sind nicht Bestandteil dieses Ablaufs.
            </p>
            <p>
              GitHub Pages zeigt den zuletzt bereitgestellten statischen Export. Eine CMS-Veröffentlichung
              aktualisiert diesen Export nicht automatisch.
            </p>
          </details>
        </>
      )}
      {section === 'redaktion' && (
        <>
          <p>
            Veröffentlichung und redaktioneller Stand beantworten zwei Fragen. Welche Fassung sehen Leser? Wie
            weit ist die Arbeit am nächsten Entwurf?
          </p>
          <EditorialDemo />
          <h2>Was die Zustände bedeuten</h2>
          <div className="arve-guide-cards">
            {editorialStates.map((s) => (
              <section key={s.value}>
                <h3>{s.label}</h3>
                <p>{s.description}</p>
              </section>
            ))}
          </div>
          <section className="guide-example">
            <h2>Eine offene Regel klären</h2>
            <p>
              <strong>Frage:</strong> Wann erscheint der Pflichtfeldfehler?
            </p>
            <p>
              <strong>Zu klären:</strong> Prüftakt offen. Die fachlich zuständige Person prüft die vorhandenen
              Vorgaben und stimmt die Entscheidung mit dem Autor ab.
            </p>
            <p>
              <strong>Beispielentscheidung:</strong> Erst beim Absenden prüfen. Danach fehlerhafte Felder beim
              Verlassen erneut prüfen. Das ist eine mögliche lokale Entscheidung, keine allgemeine Vorgabe.
            </p>
            <p>
              <strong>Festhalten:</strong> Regel, Quelle und Entscheidungsgrund ins Kapitel übernehmen.
              „Geprüft“ erst für einen tatsächlich benannten Umfang setzen, etwa Text und gezeigten
              Korrekturablauf. Weitere Fragen bleiben sichtbar.
            </p>
          </section>
          <h2>Im CMS</h2>
          <p>
            Redaktionellen Stand, Klärungsnotiz und Zuständigkeit an der Seite pflegen. Bei „Zu klären“ ist
            eine Notiz erforderlich. In der Seitenliste lässt sich nach dem Stand filtern.
          </p>
          <ReviewLink />
          <p>
            <Link href="/handbuch/rechte-und-freigabe">Entwurf prüfen und veröffentlichen →</Link>
          </p>
        </>
      )}
      {section === 'aenderungen-pruefen' && <EditorialReviewGuide />}
      {section === 'autoren-skills' && (
        <>
          <h2>Welches Thema bearbeitest du?</h2>
          <p>
            Öffne ein Thema und beginne mit SKILL.md. In den Referenzen findest du vertiefende Prüfschritte.
          </p>
          <div className="authoring-skill-list">
            {skills.map((s) => (
              <SkillDisclosure
                key={s.id}
                id={s.id}
                title={skillTopics[s.id.replace(/^arve-|-handbook$/g, '')] ?? s.title}
              >
                <p>{s.description}</p>
                <p className="guide-caption">
                  {s.source === 'package' ? 'Paket ' + s.namespace + '@' + s.version : 'Mit Arve geliefert'}
                </p>
                {s.files.map((f) => (
                  <SkillFile key={f.name} skill={s.id} name={f.name} />
                ))}
              </SkillDisclosure>
            ))}
          </div>
          <h2 id="arbeitsweg">Vom Auftrag zur Handbuchseite</h2>
          <div className="guide-workflow">
            <section>
              <h3>Quellen und Auftrag</h3>
              <p>
                Thema, Zielsystem und vorhandene Vorgaben bereitstellen. Den passenden Skill lesen lassen.
              </p>
            </section>
            <section>
              <h3>Offene Regeln klären</h3>
              <p>
                Der Agent trennt Quellenbefund und Vorschlag. Die zuständige Person entscheidet. Ungeklärte
                Fragen bleiben sichtbar.
              </p>
            </section>
            <section>
              <h3>Seite gestalten</h3>
              <p>
                Im Seitenbaum die Seite anlegen oder öffnen. Unter „Inhalt“ Text und passende Proben
                kombinieren. Externe Quellen unter „Quellen und Beispiele“ verlinken.
              </p>
            </section>
            <section>
              <h3>Prüfen und veröffentlichen</h3>
              <p>
                Entwurf speichern, „Im Review“ setzen und erneut speichern. Ein Herausgeber prüft und
                veröffentlicht den unveränderten Stand.
              </p>
            </section>
          </div>
          <details className="guide-more">
            <summary>Auftrag für den Agenten kopieren</summary>
            <TextToCopy text={authorTask} label="Auftrag kopieren" />
            <p>Systemname, Thema und Quellen ersetzen.</p>
          </details>
          <CmsEntry />
          <details className="guide-more">
            <summary>Zugang für Agenten</summary>
            <p>
              Autoren-Skills liegen im Repository unter .agents/skills. Über MCP sind sie mit
              list_authoring_skills und get_authoring_skill schrittweise lesbar. Optional importierte
              Bibliotheks-Skills liefern dagegen bibliotheksspezifische Contract-Anleitungen.
            </p>
          </details>
        </>
      )}

      {section === 'statischer-mcp' && <StaticMcpGuide />}
      {section === 'ui-contracts' && <UIContractsGuide />}
      {section === 'agenten' && (
        <>
          <h2>Den ersten Leseauftrag testen</h2>
          <p>
            Wähle ein veröffentlichtes Thema und lass einen anderen Agenten die Regeln finden. Vergleiche
            seine Antwort mit dem Handbuch: Stimmen Aussagen, Quellen und offene Fragen?
          </p>
          <details className="guide-more">
            <summary>Verbindung vorbereiten</summary>
            <p>
              Die Arve-Anwendung muss laufen. Trage in deinem MCP-fähigen Werkzeug die vollständige Adresse
              mit Streamable HTTP ein, lokal zum Beispiel <code>http://127.0.0.1:3010/mcp</code>. Bei einer
              anderen Installation Host und Port ersetzen.
            </p>
            <p>
              Falls das Werkzeug Verbindungen verwalten kann: einen HTTP-MCP-Server hinzufügen, die Adresse
              eintragen und verbinden. Die genaue Bezeichnung hängt vom Werkzeug ab. Über den ersten Aufruf{' '}
              <code>list_design_systems</code> prüfen, ob Arve erreichbar ist. Der Zugriff wurde in diesem
              Projekt mit dem MCP-TypeScript-SDK geprüft. Ein produktspezifischer Einrichtungsassistent ist
              nicht enthalten.
            </p>
          </details>
          <TextToCopy text={readerTask} label="Leseauftrag kopieren" />
          <p className="guide-caption">Systemname und Thema ersetzen.</p>
          <h2 id="antwort">Eine Antwort prüfen</h2>
          <section className="guide-example">
            <h3>Fiktive Agentenantwort</h3>
            <p>
              „Im Hilfebereich dürfen mehrere Antworten gleichzeitig offen bleiben. Beim Öffnen der zweiten
              Antwort bleibt die erste lesbar.“
            </p>
            <p>
              <strong>Quelle</strong> · Häufige Fragen, Abschnitt Beispiel, veröffentlichte Fassung 3.
            </p>
            <p>
              <strong>Grenze</strong> · Die gezeigte Bedienprobe betrifft zwei Fragen. Ob die Auswahl nach dem
              Neuladen erhalten bleibt, ist offen.
            </p>
          </section>
          <p>
            Fehlt eine Quelle, soll der Agent den fehlenden Beleg nennen. Prüfe die Antwort auf diese Punkte.
          </p>
          <ul>
            <li>Die passende veröffentlichte Seite und der redaktionelle Stand.</li>
            <li>Die Regeln zum gewählten Thema, mit Quellen und Einsatzgrenzen.</li>
            <li>Offene Fragen und die dafür nötige fachliche Entscheidung – keine erfundene Ersatzregel.</li>
          </ul>
          <p>
            Fehlt das Kapitel, meldet der Agent die Lücke. „Zu klären“ ist kein Auftrag, die Antwort selbst zu
            erfinden. Gebt Rückfragen an die fachlich zuständige Person.
          </p>
          <details className="guide-more">
            <summary>So liest der Agent schrittweise</summary>
            <ol>
              <li>
                <code>list_design_systems</code> → Zielsystem wählen.
              </li>
              <li>
                <code>list_documentation_tree</code> oder <code>search_documentation</code> → Kapitel finden.
              </li>
              <li>
                <code>get_documentation_page</code> → kompakten Einstieg und redaktionellen Stand lesen.
              </li>
              <li>
                Den gelieferten Fortsetzungen folgen, bis die benötigten Aussagen und Grenzen vollständig
                gelesen sind.
              </li>
            </ol>
          </details>
          <p>
            <Link href="/handbuch/statischer-mcp">MCP für eine statische Website einrichten →</Link>
          </p>
          <h2>Grenzen des Zugangs</h2>
          <p>
            MCP liefert veröffentlichte Informationen. Es schreibt keine Seiten und setzt keine Oberfläche um.
            Für eine statische Website verbindet ein lokales MCP-Paket den Agenten mit dem veröffentlichten
            Export. Bibliotheks-Skills sind über list_library_skills und get_library_skill lesbar;
            Autoren-Skills sind über list_authoring_skills und get_authoring_skill sowie im Repository und
            hier verfügbar.
          </p>
        </>
      )}
      {section === 'interaktion-mit-agenten' && (
        <>
          <p>
            Eine Auswahl oder Vorschau hilft dort, wo Text allein die Entscheidung schwer verständlich macht.
            Die Antwort geht bewusst ins Gespräch zurück.
          </p>
          <h2>Farben gemeinsam klären</h2>
          <p>
            Ein erfundener Vergleich: dieselbe Formularsituation, zwei Farbzuordnungen. Wähle eine Richtung,
            beschreibe eine Änderung oder lass die Frage offen.
          </p>
          <ColorReviewCard review={makeColorReview(exampleDiscussion)} />
          <h2>So arbeitet der Agent damit</h2>
          <ol>
            <li>
              <strong>Frage eingrenzen.</strong> Zielsystem, Geltungsbereich und vorhandene Farbregeln klären.
            </li>
            <li>
              <strong>Varianten zeigen.</strong> Quellenwerte und neue Vorschläge auseinanderhalten.
            </li>
            <li>
              <strong>Antwort übernehmen.</strong> Erst die ausdrückliche Übergabe bringt das Ergebnis in den
              Chat. Hier im Portal kopierst du es selbst.
            </li>
            <li>
              <strong>Regel ausarbeiten.</strong> Der Agent fasst die Entscheidung und verbleibende Fragen
              zusammen. Die Übernahme ins CMS ist ein späterer Schritt.
            </li>
          </ol>
          <h2>Regeln für den Dialog</h2>
          <div className="arve-guide-cards">
            <section>
              <h3>Auswählen und klären</h3>
              <p>
                Alternativen und Folgen zeigen. Keine Entscheidung vorwegnehmen. Eine eigene Antwort und „noch
                offen“ zulassen.
              </p>
            </section>
            <section>
              <h3>Vorschauen und ändern</h3>
              <p>
                Beispiele vom geltenden Stand unterscheiden. Eingaben erhalten. Eine Änderung nach der
                Übergabe als neue Antwort behandeln.
              </p>
            </section>
            <section>
              <h3>Bestätigen und ausführen</h3>
              <p>
                Vor dem Klick muss klar sein, ob eine Antwort übergeben, ein Entwurf gespeichert oder etwas
                veröffentlicht wird.
              </p>
            </section>
            <section>
              <h3>Unterbrechen und fortsetzen</h3>
              <p>
                Eine ersetzte Karte sperren. Bei unbestätigter Übergabe erst das Gespräch prüfen. Ohne UI
                dieselben Optionen als Text anbieten.
              </p>
            </section>
          </div>
          <details className="guide-more">
            <summary>Im verbundenen Chat verwenden</summary>
            <p>
              Der Arve-MCP bietet list_authoring_skills, get_authoring_skill und compare_color_roles. Ein Host
              mit MCP-Apps-Unterstützung kann den Vergleich im Chat anzeigen. Andere Clients erhalten
              denselben Vergleich als Text.
            </p>
            <TextToCopy
              text={
                'Lies über den Arve-MCP den Autoren-Skill arve-color-handbook vollständig und bei Bedarf die Farbrollen-Referenz. Kläre mit mir für <Systemname> die Unterscheidung von primärer Handlung und Fehlermeldung. Nutze unsere Quellen <Quellen nennen>. Zeige zwei begründete Varianten mit compare_color_roles. Neue Werte ausdrücklich als Vorschlag kennzeichnen. Keine Variante für mich auswählen. Nach meiner Antwort die Arbeitsrichtung und offene Fragen zusammenfassen. Nichts im CMS speichern.'
              }
              label="Auftrag kopieren"
            />
            <p>
              Die Karte selbst speichert keine Sitzung. Ihr Vergleichsstand kennzeichnet den gelieferten
              Inhalt, prüft aber nicht, ob externe Quellen inzwischen geändert wurden.
            </p>
          </details>
          <p>
            <Link href="/handbuch/autoren-skills">Die Autoren-Skills lesen →</Link>
          </p>
          <ReviewLink />
        </>
      )}
      {section === 'eigenes-system' && (
        <>
          <h2 id="eigener-bestand">System einrichten</h2>
          <p>
            Ein Administrator legt unter <strong>Design-Systeme</strong> das System an und vergibt unter{' '}
            <strong>Benutzer → Rechte pro Design-System</strong> Schreib- und Veröffentlichungsrechte. Ein
            Autor arbeitet danach im zugewiesenen System.
          </p>
          <CmsEntry />
          <h2 id="seitenstruktur">Seite anlegen und einordnen</h2>
          <ol>
            <li>
              Im <strong>Seitenbaum</strong> das Design-System und unter der Startseite das passende Kapitel
              wählen.
            </li>
            <li>
              <strong>Seite anlegen</strong> oder bei einem Kapitel <strong>Unterseite</strong> wählen.
              Bestehende Seiten über <strong>Einordnen</strong> verschieben.
            </li>
            <li>
              Für den ersten Durchlauf „Häufige Fragen“ als Titel und „Leitfaden“ als Seitentyp wählen. Unter{' '}
              <strong>Inhalt</strong> Text und Darstellungen in Lesereihenfolge aufbauen.
            </li>
            <li>
              Die Regel „Mehrere Antworten dürfen offen bleiben“ mit der Quelle deines Teams als Entwurf
              speichern.{' '}
              <Link href="/handbuch/aenderungen-pruefen">Den Agenten mit dem Beispiel beauftragen →</Link>
            </li>
          </ol>
          <p>Einordnungen bleiben Entwürfe, bis ein Herausgeber sie prüft und veröffentlicht.</p>
          <h2>Zeigen statt lange erklären</h2>
          <div className="arve-guide-cards">
            <section>
              <h3>Grundlagen</h3>
              <p>Farbproben, Kontrastvergleiche, Schriftproben und Abstände mit eigenen Werten zeigen.</p>
            </section>
            <section>
              <h3>Layouts und Komponenten</h3>
              <p>
                Breite und schmale Ansichten, Varianten und Zustände mit wiederverwendbaren Proben
                vergleichen.
              </p>
            </section>
          </div>
          <p>
            Unter <strong>Quellen und Beispiele</strong> Figma, Storybook und andere Quellen verlinken. UI
            Contracts und ausführbare Beispiele sind optional. Unter <strong>Einstellungen</strong> stehen
            URL-Kennung und Reihenfolge.
          </p>
          <p>
            <Link href="/handbuch/autoren-skills">Inhalt mit einem Autoren-Skill ausarbeiten →</Link>
          </p>
          <h2>Gemeinsamer Einstieg</h2>
          <p>
            Alle Systeme nutzen dieselbe Startseitenvorlage. Auf der Übersichtsseite unter „Systemstartseite ·
            gemeinsame Vorlage“ Texte und Ziele anpassen. Für eine eigene Variante die Seite duplizieren und
            nach Prüfung unter Design-Systeme als Startseite wählen.
          </p>
          <h2 id="datenuebertragung">Ein System mitnehmen</h2>
          <p>
            Unter <strong>Design-Systeme → gewünschtes System → Als JSON exportieren</strong> den
            gespeicherten Stand einschliesslich Entwürfen oder nur veröffentlichte Seiten herunterladen. Ein
            Export mit Entwürfen bleibt intern. Für eine öffentliche Website braucht ihr den statischen Build
            aus veröffentlichten Inhalten. Ungespeicherte Änderungen fehlen in beiden Ausgaben.
          </p>
          <p>
            Die Datei eignet sich für den Erstimport in eine leere Installation. Inhalte beginnen dort als
            Entwürfe. Codebeispiele und Contract-Dateien bleiben separat im Projekt.
          </p>
          <h2>Referenz erkunden</h2>
          <p>
            <Link href="/">Das Referenzhandbuch erkunden →</Link>
          </p>
          <p>
            Eine Kopie liefert Anschauungsmaterial. Eigene Regeln entstehen aus euren Quellen und
            Entscheidungen. Die Referenztexte sind keine Vorgaben für ein neues System.
          </p>
          <details className="guide-more">
            <summary>Technisch: Referenzkopie anlegen</summary>
            <p>
              Die Einrichtung steht in der <a href="https://github.com/benjamindamm/arve#readme">README</a>.
              In .env <code>TEMPLATE_DATABASE_URI</code> auf die gewählte Ziel-Datenbank setzen. Die Vorschau
              schreibt nichts. <code>--apply</code> legt ein neues System an und überschreibt kein bestehendes
              Zielsystem.
            </p>
            <TextToCopy
              text={'npm run reference:import -- --slug mein-system --name "Mein Design-System"'}
              label="Vorschau kopieren"
            />
            <TextToCopy
              text={'npm run reference:import -- --slug mein-system --name "Mein Design-System" --apply'}
              label="Anlage kopieren"
            />
            <p>
              Danach Seiten und Verweise prüfen. Zuständigkeiten und Freigaben der Referenz werden nicht
              übernommen.
            </p>
          </details>
        </>
      )}
    </ArveGuideShell>
  )
}
