import { CheckCircle2, CircleHelp, FileSearch, TriangleAlert } from 'lucide-react'
import './discovery.css'

const sources = [
  { name: 'Figma', scope: 'Designbibliothek und verwendete Frames', evidence: 'Frame-Link und Dateiversion', fallback: 'PNG plus Variablenliste' },
  { name: 'Confluence', scope: 'Beschlüsse, Ausnahmen und Zuständigkeiten', evidence: 'Seitenlink, Abschnitt und Stand', fallback: 'PDF mit Änderungsdatum' },
  { name: 'Code', scope: 'Komponenten, Tokens und Stories', evidence: 'Ordner, Dateipfad und Commit', fallback: 'Ausgewählte Dateien' },
]

const findings = [
  { topic: 'Schrift', values: ['Inter', 'Inter', 'Inter'], result: 'Übereinstimmung', Icon: CheckCircle2, tone: 'match',
    action: 'Als Entwurf für die Typografieseite übernehmen. Geltungsbereich bestätigen lassen.' },
  { topic: 'Feldabstand', values: ['16 px', 'Keine Angabe', '12 px'], result: 'Konflikt', Icon: TriangleAlert, tone: 'conflict',
    action: 'Design und Entwicklung klären, welcher Abstand für dasselbe Feld im Web gilt.' },
  { topic: 'Fokus', values: ['Kein Zugriff', 'Fokus sichtbar', 'Ungeprüft'], result: 'Belege fehlen', Icon: CircleHelp, tone: 'missing',
    action: 'Frame anfordern und Tastaturfokus in der Story prüfen.' },
]

function SourcePicture({index}) {
  return <svg className="ds-source" viewBox="0 0 104 72" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {index === 0 && <>
      <rect x="13" y="9" width="78" height="54" rx="5" fill="#fff"/>
      <path d="M32 9V63M19 18H26M19 25H26M19 32H23"/>
      <rect x="43" y="20" width="35" height="31" rx="2" fill="#e5f2e9"/>
      <circle cx="54" cy="31" r="6" fill="#98c9af"/>
      <rect x="59" y="30" width="12" height="12" rx="2" fill="#f6cb78"/>
      <path d="M72 42L89 49L82 51L79 59Z" fill="currentColor"/>
    </>}
    {index === 1 && <>
      <rect x="23" y="13" width="48" height="53" rx="4" fill="#b8d4e7" transform="rotate(-9 47 40)"/>
      <rect x="34" y="6" width="47" height="56" rx="4" fill="#fff"/>
      <path d="M43 17H60" strokeWidth="4"/>
      <path d="M43 27H72M43 34H72M43 41H56M43 48H54"/>
      <circle cx="75" cy="53" r="12" fill="#aed7bd"/>
      <path d="M69 53L73 57L81 49" strokeWidth="2.5"/>
    </>}
    {index === 2 && <>
      <rect x="12" y="10" width="80" height="54" rx="5" fill="#fff"/>
      <path d="M12 22H92M19 16H21M26 16H28M33 16H35"/>
      <path d="M39 34L28 43L39 52M65 34L76 43L65 52M55 31L48 55" strokeWidth="3"/>
      <path d="M69 58H83" stroke="#dfa029" strokeWidth="3"/>
    </>}
  </svg>
}

export function Discovery() {
  return <section className="discovery" aria-label="Quellen und Beispielauswertung">
    <h2>Was braucht der Agent?</h2>
    <div className="ds-sources">
      {sources.map((source, i) => <div key={source.name}>
        <SourcePicture index={i}/>
        <h3>{source.name}</h3>
        <div>{source.scope}</div>
        <dl>
          <dt>Mit Lesezugriff</dt><dd>{source.evidence}</dd>
          <dt>Als Export</dt><dd>{source.fallback}</dd>
        </dl>
      </div>)}
    </div>
    <p>Verbindet Figma und Confluence über einen freigegebenen Connector oder MCP-Server. Öffnet das Repository im Arbeitsbereich des Agenten. Ohne direkten Zugriff genügen freigegebene Exporte.</p>
    <h2>Wo stimmen die Quellen überein?</h2>
    <figure>
      <figcaption><FileSearch aria-hidden="true"/>Beispiel einer Quellenmatrix für eine Webanwendung</figcaption>
      <table>
        <thead><tr><th scope="col">Thema</th>{sources.map(s => <th key={s.name} scope="col">{s.name}</th>)}<th scope="col">Nächster Schritt</th></tr></thead>
        <tbody>{findings.map(({topic, values, result, Icon, tone, action}) =>
          <tr key={topic}>
            <th scope="row">{topic}</th>
            {values.map((value,i) => <td key={sources[i].name}>
              <span className="ds-source-label" aria-hidden="true">{sources[i].name}</span>
              <span>{value}</span>
            </td>)}
            <td><strong className={'ds-result ' + tone}><Icon aria-hidden="true"/>{result}</strong>{action}</td>
          </tr>)}</tbody>
      </table>
    </figure>
  </section>
}
