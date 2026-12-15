import {useId} from 'react'
import type {Page} from '../payload-types'

type Study = Extract<NonNullable<Page['content']>[number], {blockType:'workflowStudy'}>

export function WorkflowDecision({blockName,title,summary,steps,caption,source}:Study) {
  const id=useId()
  const errors=blockName==='field-errors'
  return <section className="workflow-decision" aria-labelledby={id}>
    <h2 id={id}>{title}</h2>
    <p>{summary}</p>
    {errors ? <>
      <div className="workflow-problems">
        <strong>{steps.length===1?'Ein Feld korrigieren':`${steps.length} Felder korrigieren`}</strong>
        <ul>{steps.map((step,index)=><li key={step.id??index}>
          <a href={`#${id}-field-${index}`}>{step.title} · {step.description}</a>
        </li>)}</ul>
      </div>
      <div className="workflow-fields">
        {steps.map((step,index)=>{
          const target=`${id}-field-${index}`
          return <div key={step.id??index}>
            <label htmlFor={target}>{step.title}</label>
            <input id={target} readOnly value={step.next??''} aria-invalid="true" aria-describedby={target+'-error'}/>
            <span id={target+'-error'}>{step.description}</span>
          </div>
        })}
      </div>
    </> : <table aria-labelledby={id}>
      <thead><tr><th scope="col">Stand</th><th scope="col">Was bleibt erhalten?</th><th scope="col">Beim Verlassen</th></tr></thead>
      <tbody>{steps.map((step,index)=><tr key={step.id??index}>
        <th scope="row">{step.title}</th>
        <td><span className="study-column" aria-hidden="true">Was bleibt erhalten?</span>{step.description}</td>
        <td><span className="study-column" aria-hidden="true">Beim Verlassen</span>{step.next}</td>
      </tr>)}</tbody>
    </table>}
    <p>{caption}</p>
    <small>{source}</small>
  </section>
}
