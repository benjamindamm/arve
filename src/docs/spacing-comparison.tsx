import { WidthPair } from './spacing-width-pair'
import { Fragment, useId, type CSSProperties } from 'react'
import { metric } from './type-spacing-data'
import {
  comparesWidths,
  measure,
  spacingIssue,
  type Comparison,
  type Relations,
  type Inset,
} from './spacing-comparison-data'

function Gap({ rem, reference }: { rem: number; reference?: number }) {
  return (
    <div
      aria-hidden="true"
      className="sc-space"
      style={{ height: rem + 'rem' }}
    >
      {reference && <span>{measure(rem, reference)}</span>}
    </div>
  )
}

function Grouping({
  data,
  mode: m,
}: {
  data: Relations
  mode: Relations['modes'][number]
}) {
  const firstItem = data.items.findIndex((row, i) => i > 0 && !row.topic)
  const firstSection = data.items.findIndex((row, i) => i > 0 && row.topic)
  return (
    <>
      <div className="sc-example" style={{ '--sc-padding': m.paddingRem + 'rem' } as CSSProperties}>
        {data.items.map((row, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <Gap
                rem={row.topic ? m.topicRem : m.itemRem}
                reference={
                  i === firstItem || i === firstSection
                    ? data.referencePx
                    : undefined
                }
              />
            )}
            {row.topic && (
              <>
                <strong className="sc-topic">{row.topic}</strong>
                <Gap rem={m.itemRem} />
              </>
            )}
            <div className="sc-key">{row.label}</div>
            <Gap
              rem={m.relatedRem}
              reference={i === 0 ? data.referencePx : undefined}
            />
            <div className="sc-value">{row.value}</div>
            {(row.help || row.longHelp) && (
              <>
                <Gap rem={m.relatedRem} />
                <div className="sc-help">{row.help || row.longHelp}</div>
              </>
            )}
          </Fragment>
        ))}
      </div>
      {!comparesWidths(data) && (
        <dl>
          {[m.relatedRem, m.itemRem, m.topicRem].map((value, i) => (
            <div key={i}>
              <dt>
                {
                  [
                    'Innerhalb einer Angabe',
                    'Zwischen Angaben',
                    'Zwischen Abschnitten',
                  ][i]
                }
              </dt>
              <dd>{measure(value, data.referencePx)}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  )
}

function Padding({ data, pad, mode }: { data: Inset; pad: number; mode: string }) {
  const stack=data.blockName==='stack-space'
  const lastId = useId()
  return (
    <>
      {stack && <a className="sc-jump" href={'#' + lastId} aria-label={`Direkt zu «${data.items.at(-1)?.label}» · ${mode}`}>Direkt zu «{data.items.at(-1)?.label}»</a>}
      <div className="sc-boxes" data-stack={stack||undefined} data-outline={stack&&pad>0||undefined}>
        {data.items.map((row, i) => (
          <Fragment key={i}>
            {i > 0 && <Gap rem={data.outerRem} reference={stack?data.referencePx:undefined} />}
            <div className="sc-box" style={{ '--sc-inset': pad + 'rem' } as CSSProperties}>
              <div>
                {stack ? (
                  <h3 {...(i === data.items.length - 1 ? {id: lastId, tabIndex: -1} : {})}>{row.label}</h3>
                ) : <strong>{row.label}</strong>}
                <div>{row.value}</div>
              </div>
            </div>
          </Fragment>
        ))}
        {stack&&<span className="sc-spare">Freiraum</span>}
      </div>
      <dl>
        <div>
          <dt>Innenabstand</dt>
          <dd>{measure(pad, data.referencePx)}</dd>
        </div>
        <div>
          <dt>Zwischen Flächen</dt>
          <dd>{measure(data.outerRem, data.referencePx)}</dd>
        </div>
      </dl>
    </>
  )
}

export function SpacingComparison(data: Comparison) {
  const issue = spacingIssue(data)
  return (
    <section className="sc-probe" data-spacing={data.blockType}>
      <h2>{data.title}</h2>
      {data.description && <p>{data.description}</p>}
      {!issue && (
        <p className="sc-inset-note">Miss den Innenabstand oben und unten. Seitlich bleibt Platz zum Lesen.</p>
      )}
      {issue ? (
        <p>{issue}</p>
      ) : (
        <>
          {comparesWidths(data) ? (
            <WidthPair>
              <Grouping data={data} mode={data.modes[0]} />
            </WidthPair>
          ) : (
            <div className="sc-grid">
              {data.modes.map((m, i) => (
                <figure key={m.label}>
                  <figcaption>{m.label}</figcaption>
                  {data.blockType === 'spacingRelations' ? (
                    <Grouping data={data} mode={data.modes[i]} />
                  ) : (
                    <Padding data={data} pad={m.paddingRem} mode={m.label} />
                  )}
                </figure>
              ))}
            </div>
          )}
          {comparesWidths(data) && (
            <p className="sc-frame-note">
              Abstände bei {data.referencePx} px pro rem ·{' '}
              {measure(data.modes[0].relatedRem, data.referencePx)} innerhalb
              einer Angabe · {measure(data.modes[0].itemRem, data.referencePx)}{' '}
              zwischen Angaben ·{' '}
              {measure(data.modes[0].topicRem, data.referencePx)} zwischen
              Abschnitten
            </p>
          )}
          {!comparesWidths(data) && <small>Bezugsgrösse · {data.referencePx} px pro rem</small>}
          <details>
            <summary>Werte in rem</summary>
            {data.modes.map((m, i) => (
              <div key={m.label}>
                <strong>{m.label}</strong>
                {data.blockType === 'spacingRelations' && (
                  <>
                    {' '}
                    · innerhalb einer Angabe {metric(
                      data.modes[i].relatedRem,
                    )}{' '}
                    · zwischen Angaben {metric(data.modes[i].itemRem)} ·
                    zwischen Abschnitten {metric(data.modes[i].topicRem)}
                  </>
                )}
                {' · Innenabstand '}
                {metric(m.paddingRem)}
              </div>
            ))}
            {data.blockType === 'spacingInset' && (
              <div>Zwischen Flächen · {metric(data.outerRem)}</div>
            )}
          </details>
          {data.blockType === 'spacingRelations' &&
            data.items.map(
              (row, i) =>
                row.help &&
                row.longHelp && (
                  <p key={i}>
                    <strong>{row.label} · längere Hilfe</strong> {row.longHelp}
                  </p>
                ),
            )}
        </>
      )}
    </section>
  )
}
