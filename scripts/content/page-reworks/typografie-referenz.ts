import type { Page } from '../../../src/payload-types'

type Block = NonNullable<Page['content']>[number]

const lexical = {version: 1, direction: null, format: '' as const, indent: 0}
const text = (text: string) => ({type: 'text', version: 1, text, mode: 'normal', detail: 0, format: 0, style: ''})

function section(blockName: string, title: string, ...paragraphs: string[]): Block {
  return {blockType: 'text', blockName, sectionKey: 'roles', body: {root: {...lexical, type: 'root', children: [
    {...lexical, type: 'heading', tag: 'h3', children: [text(title)]},
    ...paragraphs.map(value => ({...lexical, type: 'paragraph', children: [text(value)]})),
  ]}}}
}

function example(entryId: string, alternativeTitle: string, alternativeText: string): Block {
  return {
    blockType: 'extensionExample', blockName: 'schriftprobe-' + entryId, sectionKey: 'roles',
    packageId: 'dev.arve.shadcn-typography', packageVersion: '1.0.2', entryId, propsSchemaVersion: 1,
    alternativeTitle, alternativeText,
  }
}

export const typographyReference = {
  summary: 'Schriften, Textrollen, Grössen und Zahlensatz der shadcn-Referenz.',
  pathMode: 'ancestry',
  authoringSkillMode: 'override',
  authoringSkill: 'arve-typography-handbook',
  editorialNote: 'Die Inhalte beziehen sich auf den lokalen shadcn-Export und die ergänzende Handbuchskala. Schriftladung, Grössenproben und Inter-Zahlensatz sind im Browser geprüft.',
  template: {foundation: {
    purpose: 'Wähle Schrift, Grösse und Gewicht für Überschriften, Lesetext, kurze Beschriftungen, Code und Zahlen.',
    roles: 'Beginne bei der Aufgabe des Texts. Die Referenz verbindet belegte Werte des lokalen Exports mit einer ergänzenden Skala für die Hierarchie im Arve-Handbuch.',
    source: 'Lokaler shadcn-Export 30c4964806cd, package/library/fonts.css und tokens.css, sowie die Arve-Handbuchskala. Die Proben verwenden die eingebundenen Originaldateien. Pixelwerte für rem beziehen sich auf 16 px Root-Grösse.',
    accessibility: 'Prüfe lange Überschriften und Beschriftungen bei wenig Platz, Vergrösserung und angepassten Textabständen. Prüfe im Produkt sichtbaren Tastaturfokus bei Links, das Zusammenspiel mit der Ersatzschrift. Die Proben zeigen das Schriftbild. Die vollständige Anwendung braucht eigene Prüfungen.',
  }},
  content: [
    section('schriftfamilien', 'Schriftfamilien und Schnitte',
      'Inter ist die Grundschrift dieser Referenz. Verwende 400 für laufenden Text und normale Werte, 500 für kompakte Beschriftungen und 600 für Titel. Inter 700 steht im Handbuch zur gezielten Hervorhebung bereit.',
      'Geist Mono 500 eignet sich für Code und technische Kennungen, bei denen einzelne Zeichen wichtig sind.',
    ),
    example('schriften', 'Fünf Schriftschnitte', 'Inter 400, 500, 600 und 700 im selben Text. Die technische Kennung PROJEKT-2048 steht in Geist Mono Medium.'),
    section('groessenskala', 'Grössenskala und Textrollen',
      '12 px mit 16 px Zeilenhöhe kommen für kurze Zusatzangaben vor. Der Export verwendet lokal auch 0,8 rem, etwa 12,8 px, für sehr kompakte Beschriftungen. Eine Beschriftung, die zum Verstehen eines Werts nötig ist, hat Vorrang vor ergänzenden Angaben.',
      'Inter 400 bei 14 px mit 20 px Zeilenhöhe eignet sich für normalen Oberflächentext. 16 px sind im Export auch für Texteingaben auf schmalen Ansichten belegt. Für längere Absätze im Handbuch verwende 16 px mit 26 px Zeilenhöhe. Eine Einleitung erklärt den Zweck der ganzen Seite, ein Absatz führt ein einzelnes Thema aus.',
      'Ein kompakter Titel einer Oberfläche kann bei 18 px stehen. Im Handbuch gliedern 32/40 px den Haupttitel, 24/32 px einen Abschnitt und 20/28 px einen Unterabschnitt, jeweils bei Gewicht 600. Die Überschriftenebene folgt der Dokumentstruktur.',
      'Code und Kennungen stehen im lokalen Export in Geist Mono 500 bei 14 px mit 20 px Zeilenhöhe.',
    ),
    example('skala', 'Acht Grössenstufen in Inter', 'Derselbe Schriftzug in Inter bei 12, 12,8, 14, 16, 18, 20, 24 und 32 px.'),
    section('schriftbild', 'Überschriften und Lesetext',
      'Gib dem Haupttitel Vorrang und halte Abschnittstitel untereinander gleichrangig. Halte längere Absätze auf einer gut lesbaren Breite. Lass bei wenig Platz zuerst den Titel und den Absatz umbrechen. Ihre Hierarchie soll dabei erkennbar bleiben.',
      'Betone eine kurze Aussage mit Gewicht, wenn sie für das Verständnis entscheidend ist. Gib einem Link im Lesetext eine als Link erkennbare Form, etwa durch Unterstreichung. Halte ergänzende Detailtexte kurz.',
    ),
    example('hierarchie', 'Kleine Texthierarchie', 'Die Textfolge zeigt einen Haupttitel, eine Einleitung, einen Abschnittstitel, Lesetext mit einer fetten Bedingung und eine kleine Detailzeile mit der Kennung PROJEKT-2048.'),
    section('zahlensatz', 'Zahlen und Beträge',
      'Im Satz übernimmt die Zahl den Textstil. Eine hervorgehobene Kennzahl darf Vorrang erhalten, wenn sie zuerst gelesen werden soll. Setze gleichrangige Werte in derselben Rolle.',
      'Richte vergleichbare Beträge gleicher Einheit und Genauigkeit am Ende aus und halte Vorzeichen und Einheit beim Wert. Der Inter-Schnitt 400 aus dem lokalen Export stellt die Vergleichswerte mit tabular-nums gleich breit dar. Das ist im Handbuch eine Empfehlung für Zahlenspalten.',
    ),
    example('zahlen', 'Zahlenspalten in Inter vergleichen', 'Zwei gleich lange Beträge haben mit proportionalen Ziffern unterschiedliche Breiten. Mit tabular-nums sind beide Beträge gleich breit. Die Probe setzt beide Gruppen in Inter 400.'),
  ],
} satisfies Partial<Page>
