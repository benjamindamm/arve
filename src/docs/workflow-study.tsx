import { LayerStudy } from './layer-study'
import './layer-study.css'
import {DecisionStudy, supportsDecision} from './decision-studies'
import type { Page } from '../payload-types'
import {WorkflowDecision} from './workflow-decisions'
import './workflow-study.css'
import './decision-studies.css'

type WorkflowBlock = Extract<NonNullable<Page['content']>[number], { blockType: 'workflowStudy' }>
const toneLabels = { normal: 'Schritt', attention: 'Klärung oder Korrektur', success: 'Ergebnis' }

/** All domain content comes from the published CMS block, also returned by MCP. */
export function WorkflowStudy(block: WorkflowBlock) {
  if(block.blockName==='layer-comparison'||block.blockName==='layer-sequence')return <LayerStudy {...block}/>
  if(supportsDecision(block.blockName))return <DecisionStudy {...block}/>
  if(block.blockName==='field-errors'||block.blockName==='exit-states')return <WorkflowDecision {...block}/>
  const {title,summary,steps,caption,source}=block
  return <figure className="workflow-study">
    <figcaption><p className="workflow-kicker">Ablauf verstehen</p><h2>{title}</h2><p>{summary}</p></figcaption>
    <ul className="workflow-steps">
      {steps.map((step, index) => <li key={step.id ?? `${step.key}-${index}`} className={`workflow-step workflow-${step.tone}`}>
        <p className="workflow-step-type">{toneLabels[step.tone]}</p>
        <h3>{step.title}</h3><p>{step.description}</p>
        {step.next && <p className="workflow-next"><strong>Weiter:</strong> {step.next}</p>}
      </li>)}
    </ul>
    <p className="workflow-caption">{caption}</p>
    <footer className="workflow-source">{source}</footer>
  </figure>
}
