import { Fragment } from 'react'

// Some browsers have no German hyphenation dictionary. Offer a word boundary for
// common long compounds. The discretionary hyphen is CSS, keeping the name intact.
const compound = /((?<!\p{L})(?:Daten|Seiten|Arbeits|Inhalts|Benutzer|Zugriffs|Anwendungs|Gestaltungs|Informations)(?=\p{Ll}{9}))/u

export function BreakableTitle({ title }: { title: string }) {
  // Let long identifiers wrap at a lower-case to upper-case transition without changing the copied name.
  return title.split(/(?<=\p{Ll})(?=\p{Lu})/u).map((piece, index) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      {piece.split(compound).map((text, part) =>
        part % 2 ? <span className="compound-prefix" key={part}>{text}</span> : text,
      )}
    </Fragment>
  ))
}
