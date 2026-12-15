import { ReviewExample } from './review-demo'
import Link from 'next/link'
import { CopyTextButton } from './copy-text-button'

const assignment =
  'Ersetze auf der Seite „Häufige Fragen“ nur die Abbildung durch ein bedienbares Beispiel. Beide Antworten müssen gleichzeitig lesbar bleiben. Lass den Regeltext unverändert. Nenne mir die geänderte Stelle und was du ausprobiert hast. Lass die Seite als Entwurf stehen.'
const correction =
  'Auf „Häufige Fragen“ schliesst sich im Entwurf die erste Antwort, sobald ich die zweite öffne. Korrigiere nur das Beispiel. Öffne danach beide Fragen nacheinander und berichte, ob beide Antworten sichtbar bleiben. Lass die Korrektur als Entwurf stehen.'

function Task({ text, label }: { text: string; label: string }) {
  return (
    <div className="guide-command">
      <p>{text}</p>
      <CopyTextButton value={text} label={label} />
    </div>
  )
}

export function EditorialReviewGuide() {
  return (
    <>
      <h2>Den Auftrag eingrenzen</h2>
      <p>
        Ein Agent soll eine Abbildung durch ein interaktives Beispiel ersetzen. Sag ihm, was sich ändern darf
        und woran du erkennst, dass die Aufgabe gelöst ist.
      </p>
      <Task text={assignment} label="Auftrag kopieren" />
      <p>
        Hat der Agent keinen Schreibzugang, speichere seinen Vorschlag selbst als Entwurf im CMS. Über den
        öffentlichen Arve-MCP kann er veröffentlichte Inhalte lesen.
      </p>

      <h2>Was hat sich geändert?</h2>
      <p>
        Öffne im Admin <strong>Änderungen prüfen</strong> und wähle die Seite. In der
        Redaktionsvorschau führt <strong>Vergleichen</strong> direkt zum Vergleich. Als Autor siehst du eigene und zugewiesene Entwürfe, als Herausgeber alle Entwürfe deines Systems.
      </p>
      <p>
        Unter <strong>Felder → Gemeinsames Gespräch</strong> bleiben Rückfragen, Aufträge und Antworten mit
        der jeweiligen Version verbunden. Eine erledigte Rückfrage ändert die Freigabe nicht.
        Persönliche Notizen bleiben in deinem Konto.
      </p>
      <p>
        Wie vor einem Git-Merge prüfst du die Unterschiede zwischen zwei Fassungen. Arve zeigt die
        Veröffentlichung und den gespeicherten Entwurf. Einzelne Änderungen kannst du hier nur ansehen.
        Korrekturen speicherst du am Entwurf.
      </p>
      <ol>
        <li>
          Öffne <strong>Felder</strong>. Ist der Regeltext gleich geblieben? Welche Blöcke sind entfallen oder
          hinzugekommen?
        </li>
        <li>
          Wähle <strong>Nebeneinander</strong>. Vergleiche beide Ansichten bei gleicher Breite. Mit{' '}
          <strong>Feldrahmen anzeigen</strong> und den Pfeilen findest du die geänderten Stellen. Beide
          Ansichten verwenden die aktuelle Arve-Version.
        </li>
        <li>
          Öffne <strong>Beispiele</strong>. „Bereit“ bestätigt den Start des Beispiels. Probiere die Aufgabe
          selbst aus.
        </li>
      </ol>
      <p>
        Bei <strong>Ohne Veröffentlichung</strong> fehlt eine aktuelle öffentliche Vergleichsfassung. Prüfe
        den Entwurf direkt gegen den Auftrag.
      </p>

      <h2>Probiere beide Fragen aus</h2>
      <p>
        Öffne im Entwurf zuerst die Frage zur Rechnung und dann die zum Download. Bleibt die erste Antwort
        sichtbar?
      </p>
      <p>
        Wechsle zwischen „Felder“ und „Beispiele“. Öffne „Meine Notizen“. Simuliere danach die Korrektur und
        wiederhole die Probe.
      </p>
      <ReviewExample />

      <h2 id="rueckmeldung">Eine Korrektur anfordern</h2>
      <p>
        Im ersten Entwurf schliesst sich die erste Antwort. Der Regeltext ist gleich geblieben, doch das
        Beispiel widerspricht ihm. Wähle im Vergleich <strong>Entwurf übernehmen…</strong> und dann
        <strong> Änderungen anfordern</strong>. Beschreibe, was sich ändern muss. Der Hinweis steht danach am
        Entwurf im CMS und kann bei einer späteren Veröffentlichung sichtbar sein.
      </p>
      <p>
        Unter <strong>Meine Notizen</strong> kannst du deine Prüfung privat festhalten. Der Agent erhält
        Rückmeldungen nur, wenn du sie ihm mitteilst.
      </p>
      <Task text={correction} label="Korrekturauftrag kopieren" />
      <p>
        Öffne nach der Korrektur den Vergleich erneut und wiederhole die Probe. <strong>Erneut prüfen</strong>{' '}
        zeigt an, dass die frühere Freigabe für diese Ausgabe noch nicht belegt ist. Unter <strong>Beispiele</strong> siehst du den Grund und verfügbare Vergleichsbilder.
      </p>
      <p>
        Unter <strong>Änderung</strong> findest du abweichende Ausgaben. <strong>Technik</strong> bündelt fehlende Vergleichsnachweise für den Betrieb. <strong>Bestand</strong> zeigt ältere Freigaben mit unvollständiger Historie. Eine nachweislich unveränderte Seite behält ihre Freigabe nach einem Update. Alle drei Ansichten sind über die Änderungsliste erreichbar.
      </p>

      <h2>Wie übernehme ich den Entwurf?</h2>
      <p>
        Öffne mit einem bestätigten menschlichen Herausgeber- oder Administratorkonto <strong>Entwurf übernehmen…</strong>. Erst der zweite Klick im Dialog
        bestätigt die Entscheidung für die gesamte Fassung.
      </p>
      <ul>
        <li>
          <strong>Nur freigeben</strong> speichert die Freigabe. Die öffentliche Fassung bleibt unverändert.
        </li>
        <li>
          <strong>Freigeben und veröffentlichen</strong> macht die geprüfte Fassung sofort öffentlich. Bei
          bereits freigegebenen Seiten wählst du <strong>Veröffentlichen…</strong> und dann{' '}
          <strong>Jetzt veröffentlichen</strong>.
        </li>
      </ul>
      <p>
        Hat sich der Stand geändert, lade den Vergleich neu. Herausgeber können die Freigabe weiterhin im CMS
        vornehmen.
      </p>
      <p>
        <Link href="/handbuch/rechte-und-freigabe">Rechte und Freigabe</Link> ·{' '}
        <Link href="/handbuch/redaktion">Redaktion und Seitenstatus</Link>
      </p>
      <p>
        <Link href="/handbuch/agenten#antwort">Nach der Veröffentlichung die Agentenantwort prüfen →</Link>
      </p>
    </>
  )
}
