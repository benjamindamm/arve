import {build} from 'esbuild'
import {chmod,readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const manifest=JSON.parse(await readFile(new URL('./package.json',import.meta.url),'utf8'))
const arve=JSON.parse(await readFile(new URL('../../package.json',import.meta.url),'utf8'))
assert.equal(manifest.version,arve.version,'MCP and Arve must use the same release version')
await build({entryPoints:[new URL('./src/cli.ts',import.meta.url).pathname],outfile:new URL('./dist/cli.js',import.meta.url).pathname,bundle:true,platform:'node',format:'esm',target:'node22',packages:'external'})
await chmod(new URL('./dist/cli.js',import.meta.url),0o755)
