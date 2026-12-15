import type { Page } from '../payload-types'

type Study = Extract<NonNullable<Page['content']>[number], { blockType: 'workflowStudy' }>
type Step = Study['steps'][number]
const lines = (value?: string | null) =>
  (value ?? '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean)
const panels = ['popover', 'menu', 'sheet', 'dialog', 'field', 'options']

// These are diagrams of relative position, not application controls. The next block
// can embed the real keyboard and touch interaction for the documented system.
function Panel({ step }: { step: Step }) {
  const [label, ...details] = lines(step.description)
  const items = lines(step.next)
  const anchored = step.key === 'popover' || step.key === 'menu'
  const choice = step.key === 'field' || step.key === 'options'
  const open = step.key === 'options'
  if (!panels.includes(step.key) || !label || (choice && items.length < 2)) {
    return (
      <div className="ls-panel">
        {[...lines(step.description), ...items].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    )
  }
  return (
    <div className="ls-page" data-layer={step.key} data-modal={!anchored}>
      {anchored && (
        <span className="ls-trigger">
          {label}
          <span aria-hidden="true">⌄</span>
        </span>
      )}
      <div className="ls-panel">
        {!anchored && <strong>{label}</strong>}
        {details.map((s, i) => (
          <span key={i}>{s}</span>
        ))}
        {choice ? (
          <>
            <span>{items[0]}</span>
            <span className="ls-trigger" data-focus={!open}>
              {items[1]}
              <span aria-hidden="true">{open ? '⌃' : '⌄'}</span>
            </span>
            {open && (
              <div className="ls-list">
                {items.slice(1).map((s, i) => (
                  <span data-focus={i === 0} key={i}>
                    {i === 0 && <span aria-hidden="true">✓ </span>}
                    {s}
                  </span>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="ls-items">
            {items.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function LayerStudy({ title, summary, steps, caption, source, blockName }: Study) {
  const ordered = blockName === 'layer-sequence'
  return (
    <section className="layer-study">
      <h3>{title}</h3>
      <p>{summary}</p>
      <div className="ls-grid">
        {steps.map((step, i) => (
          <figure key={step.id ?? i}>
            <figcaption>
              {ordered && <span>{i + 1}</span>}
              {step.title}
            </figcaption>
            <Panel step={step} />
          </figure>
        ))}
      </div>
      <p>{caption}</p>
      <small>{source}</small>
    </section>
  )
}
