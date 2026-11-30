import test from 'node:test'
import assert from 'node:assert/strict'
import {contrastRatio,evaluateContrast,contrastNumber,foundationContrastTargets} from './contrast'
test('opaque pair calculations retain endpoints and direction symmetry',()=>{
 assert.equal(contrastRatio('#000000','#FFFFFF'),21)
 assert.equal(contrastRatio('#123456','#123456'),1)
 assert.equal(contrastRatio('#21618C','#FFFFFF'),contrastRatio('#FFFFFF','#21618C'))
 assert.ok(evaluateContrast('#FFFFFF','#21618C',foundationContrastTargets.text).meetsTarget)
})
test('a rounded display value does not grant a passing result',()=>{
 const result=evaluateContrast('#777777','#FFFFFF',4.48)
 assert.equal(contrastNumber(result.ratio),'4,48')
 assert.equal(result.meetsTarget,false)
})
test('unsupported mixed or transparent colors cannot acquire a fabricated result',()=>{
 for(const value of ['transparent','#1234','#FFFFFF80','var(--text)','red'])assert.throws(()=>contrastRatio(value,'#FFFFFF'))
 assert.throws(()=>evaluateContrast('#FFFFFF','#000000',NaN))
})
