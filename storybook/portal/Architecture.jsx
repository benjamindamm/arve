import { BookOpen, Columns2, GitBranch, SlidersHorizontal, Layers, Component, PencilLine, Search } from 'lucide-react'
import './architecture.css'

function Source({ story, title, children }) {
  return <div className="arch-source">
    <svg viewBox="0 0 78 66" fill="white" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {story ? <>
        <rect x="5" y="8" width="66" height="49" rx="5"/>
        <path d="M5 19H71M12 14h2m5 0h2"/>
        <rect x="15" y="27" width="9" height="9" rx="2" fill="currentColor"/>
        <path d="m17 31 2 2 3-4" stroke="white"/>
        <rect x="15" y="42" width="9" height="9" rx="2"/>
        <path d="M31 31h25M31 46h17"/>
        <path d="m53 39 19 9-8 2-3 9Z" fill="#b8d4ee"/>
      </> : <>
        <rect x="14" y="10" width="41" height="50" rx="4" fill="#c1e3d0" transform="rotate(-10 34 35)"/>
        <rect x="24" y="5" width="42" height="52" rx="4"/>
        <path d="M33 17h15" strokeWidth="4"/>
        <path d="M33 27h24M33 34h24M33 41h14"/>
        <circle cx="60" cy="50" r="11" fill="#c1e3d0"/>
        <path d="m55 50 3 3 7-7"/>
      </>}
    </svg>
    <div><h2>{title}</h2>{children}</div>
  </div>
}

export function Architecture() {
  return <section className="arch-guide" aria-label="Storybook und Arve">
    <div className="arch-map">
      <div className="arch-base">
        <Source story title="Welches Problem löst Storybook?">
          Storybook ist ein Open-Source-Katalog für die Komponenten eurer Oberfläche. Ihr könnt jeden dokumentierten Zustand direkt ausprobieren, ohne den Weg durch die ganze Anwendung zu gehen. Ein solches Beispiel heisst Story.
        </Source>
        <div className="arch-features">
          <span><Component/>Komponenten finden</span>
          <span><SlidersHorizontal/>Varianten ausprobieren</span>
          <span><Layers/>Regeln am Beispiel erklären</span>
        </div>
        <dl>
          <dt>Dokumentation</dt>
          <dd>Mit MDX verbindet ihr lesbare Texte im Markdown-Format mit interaktiven Stories. So steht die Regel direkt neben der Umsetzung.</dd>
          <dt>Technik</dt>
          <dd>Storybook unterstützt verschiedene Webtechnologien, etwa Angular, React und Vue. Für mobile Apps gibt es eine Variante für React Native.</dd>
          <dt>Projekt und Zugriff</dt>
          <dd>Storybook kann im Produktprojekt oder in einem eigenen Projekt liegen. Je nach Hosting ist der Katalog intern oder öffentlich zugänglich.</dd>
        </dl>
      </div>
      <Source title="Was ergänzt Arve?">
        Arve baut auf Storybook auf. Das Portal verbindet eure Stories mit einem durchsuchbaren Designsystem. In Arve Studio kann die Redaktion das Handbuch im Browser pflegen, ohne Git-Befehle zu lernen.
      </Source>
      <div className="arch-features">
        <span><BookOpen/>Gestaltungsregeln finden</span>
        <span><PencilLine/>Texte und Bilder bearbeiten</span>
        <span><Columns2/>Änderungen freigeben</span>
      </div>
    </div>
    <h2>Warum haben wir das so entschieden?</h2>
    <p>Das Layout steht in Figma, die Besprechungsnotiz in Confluence. Warum das Team die andere Variante verworfen hat, weiss nur noch die Designerin, die damals dabei war.</p>
    <p>In Storybook sieht die Entwicklung, wie das Layout heute funktioniert. Wer die Begründung im selben Projekt ergänzen will, braucht dafür oft einen Code-Editor und Git. Arve Studio macht diesen Schritt im Browser möglich.</p>
    <ol className="arch-work">
      <li><PencilLine aria-hidden="true"/><strong>Entscheidung festhalten</strong>
        Schreibt in Studio auf, warum ihr das Layout gewählt habt, wo es gilt und welche Ausnahmen es gibt.
      </li>
      <li><Columns2 aria-hidden="true"/><strong>Gemeinsam prüfen</strong>
        Prüft die Regel mit der Entwicklung an der Story. Vergleicht Original und Entwurf in Studio und gebt die Seite frei.
      </li>
      <li><Search aria-hidden="true"/><strong>Beim nächsten Entwurf</strong>
        Wer ein ähnliches Layout plant, findet im Handbuch die Regel samt Begründung und kann prüfen, ob sie auch hier gilt.
      </li>
    </ol>
    <div className="arch-history">
      <GitBranch aria-hidden="true"/>
      <div><strong>Wie bleibt die Änderung nachvollziehbar?</strong>
        Git speichert die Versionen eurer Handbuchtexte als Markdown-Dateien. Studio übernimmt das Laden und Übertragen der Änderungen. Ohne Git vergleicht Studio zwei Arbeitskopien.
      </div>
    </div>
  </section>
}
