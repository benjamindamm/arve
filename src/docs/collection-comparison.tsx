import type {collectionComparison, LayoutSpecimenData} from './layout-specimen-data'

type Props = {
  block: LayoutSpecimenData
  data: NonNullable<ReturnType<typeof collectionComparison>>
}

export function CollectionComparison({block, data}: Props) {
  const {header, rows, selected, detail} = data
  const actions = rows.some(row => row.actionLabel)
  const list = (withDetail: boolean) => (
    <ul aria-label={header.label}>
      {rows.map(row => <li key={row.label} aria-current={withDetail && row === selected ? 'true' : undefined}>
        {row.label}
      </li>)}
    </ul>
  )
  return <section className="layout-specimen collection-comparison">
    <h2>{block.title}</h2>
    {block.description && <p>{block.description}</p>}
    <div className="collection-studies">
      <figure>
        <figcaption>Liste</figcaption>
        <p>Der Titel genügt, um den Eintrag zu finden.</p>
        {list(false)}
      </figure>
      <figure>
        <figcaption>Tabelle</figcaption>
        <p>Dieselben Merkmale mehrerer Einträge lassen sich spaltenweise vergleichen.</p>
        <table aria-label={header.label}>
          <thead><tr><th scope="col">{header.label}</th><th scope="col">{header.content}</th>
            {actions && <th scope="col">{header.actionLabel || 'Aktion'}</th>}</tr></thead>
          <tbody>{rows.map(row => <tr key={row.label}>
            <th scope="row">{row.label}</th><td><span className="study-column" aria-hidden="true">{header.content}</span>{row.content}</td>
            {actions && <td><span className="study-column" aria-hidden="true">{header.actionLabel || 'Aktion'}</span>{row.actionLabel || '–'}</td>}
          </tr>)}</tbody>
        </table>
      </figure>
      <figure>
        <figcaption>Liste mit Detail</figcaption>
        <p>Wer häufig zwischen Einträgen wechselt, behält die Liste beim Lesen im Blick.</p>
        <div className="collection-split">
          {list(true)}
          <div>
            <strong>{detail.label}</strong>
            <span>{selected.content}</span>
            <p>{detail.content}</p>
          </div>
        </div>
      </figure>
    </div>
    {block.behavior && <p>{block.behavior}</p>}
    {block.source && <p className="layout-probe-note">{block.source}</p>}
  </section>
}
