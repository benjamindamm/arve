import {guardVocabulary,scanRuntimeSources} from './lib/system-independence'

const enforce = process.argv.includes('--enforce')
const vocabulary = await guardVocabulary()
const found = await scanRuntimeSources('src', vocabulary)
console.log(JSON.stringify({
  mode: enforce ? 'enforce' : 'report',
  violations: found.length,
  files: [...new Set(found.map(item => item.file))].length,
  items: found,
}, null, 2))
if (enforce && found.length) process.exit(1)
