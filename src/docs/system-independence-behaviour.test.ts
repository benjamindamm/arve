import assert from 'node:assert/strict'
import {test} from 'node:test'
import {pagePath} from './systems'
import {readTemplate} from './page-templates'
import {componentNextSteps} from './component-next-steps-data'

/** A third system needs data only; no branch or path in the runtime code mentions it. */
test('a third system uses the same canonical paths and sections', () => {
  const pages: any[] = [
    {id: 1, slug: 'werkraum-uebersicht', title: 'Start', structureRole: 'home', pageType: 'overview'},
    {id: 2, slug: 'werkraum-komponenten', title: 'Komponenten', structureRole: 'chapter', chapterRole: 'component', parent: 1, pageType: 'overview', pathMode: 'flat'},
    {id: 3, slug: 'werkraum-button', title: 'Button', structureRole: 'page', parent: 2, pageType: 'component', component: 'button', pathMode: 'flat', template: {component: {usage: 'Löst eine Aktion aus.'}}},
  ]
  assert.equal(pagePath('werkraum', pages[0], pages), '/systems/werkraum/uebersicht')
  assert.equal(pagePath('werkraum', pages[1], pages), '/systems/werkraum/komponenten')
  assert.equal(pagePath('werkraum', pages[2], pages), '/systems/werkraum/components/button')
  assert.deepEqual(readTemplate('component', pages[2].template), [{key: 'usage', label: 'Einsatz und Grenzen', text: 'Löst eine Aktion aus.'}])
})

test('a third system gets no shadcn-specific next steps or links', () => {
  const steps = componentNextSteps({system: 'werkraum', component: 'button', pagePath: '/systems/werkraum/components/button', documentation: [], implementations: []})
  const text = JSON.stringify(steps)
  assert(!text.includes('/systems/shadcn'))
  assert(!text.includes('shadcn'))
})
