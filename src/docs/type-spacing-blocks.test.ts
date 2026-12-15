import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {TypographySpecimen,SpacingExample,SpacingScale} from './type-spacing-blocks'
import {fontStackPattern,validTypeSample,validSpacingExample,typeSpacingText,type TypographyData,type SpacingExampleData} from './type-spacing-data'
import {pageSections} from './mcp-model'
const typography:TypographyData={blockType:'typographySpecimen',title:'Textrollen',fontFamily:'system-ui, sans-serif',mode:'composition',gapRem:.5,samples:[{role:'Titel',sample:'Eigener Titel',sizeRem:1.75,lineHeight:1.25,weight:600,letterSpacingEm:.025,maxWidthCh:65}]}
const spacing:SpacingExampleData={blockType:'spacingExample',title:'Nähe',paddingRem:1,labelGapRem:.5,helpGapRem:.25,groupGapRem:1.5,outerGapRem:2,groups:[{label:'A',value:'Wert',help:'Hinweis'},{label:'B',value:'Anderer Wert'}]}
test('font input is a stack, not CSS code or an instruction to load a resource',()=>{
  for(const value of ['system-ui, sans-serif','"Source Sans 3", sans-serif',"'Noto Sans', Arial"])assert(fontStackPattern.test(value))
  for(const value of ['url(https://example.org/font.woff)','Arial; background:red','var(--font)','', '"Unclosed'])assert(!fontStackPattern.test(value))
  assert(!validTypeSample({...typography.samples[0],sizeRem:NaN}))
  assert(!validSpacingExample({...spacing,paddingRem:-1}))
})
test('rendering applies source typography and spacing values rather than portal presets',()=>{
  const html=renderToStaticMarkup(createElement(TypographySpecimen,typography))
  assert.match(html,/font-size:1.75rem/);assert.match(html,/line-height:1.25/);assert.match(html,/font-weight:600/);assert.match(html,/letter-spacing:0.025em/);assert.match(html,/gap:0.5rem/)
  const space=renderToStaticMarkup(createElement(SpacingExample,spacing))
  assert.match(space,/--group-inset:1rem/);assert.doesNotMatch(space,/min-width:calc|tabindex="0"/);assert.match(space,/gap:1.5rem/);assert.match(space,/gap:0.5rem/);assert.match(space,/margin-block-start:0.25rem/)
  assert(!space.includes('<input'));assert.match(space,/Statische Feldskizze/)
  const invalid=renderToStaticMarkup(createElement(SpacingExample,{...spacing,paddingRem:-1}))
  assert.match(invalid,/korrigieren/);assert(!invalid.includes('padding:-1rem'))
})
test('progressive MCP retains text, units, recipe, relationships and scope',()=>{
  for(const block of [typography,spacing,{blockType:'spacingScale' as const,title:'Skala',steps:[{name:'Eng',valueRem:.25,usage:'Zugehörige Hilfe'}]}])assert.equal(pageSections({content:[block]})[0].text,typeSpacingText(block))
  const text=typeSpacingText(typography);assert.match(text,/1,75 rem/);assert.match(text,/0,025 em/);assert.match(text,/Eigener Titel/);assert.match(text,/nicht nachgewiesen/)
  assert.match(typeSpacingText(spacing),/Innenabstand 1 rem/);assert.match(typeSpacingText(spacing),/keine bedienbaren Eingaben/)
})

test('spacing scale preserves the actual longest bar without adding a label column to the narrow width',()=>{
  const html=renderToStaticMarkup(createElement(SpacingScale,{
    blockType:'spacingScale',title:'Abstände',steps:[{name:'Innen',valueRem:1},{name:'Aussen',valueRem:3.5}],
  }))
  assert.match(html,/--longest-space:3.5rem/)
  assert.match(html,/width:3.5rem/)
  assert(!html.includes('min-width:calc'))
})
