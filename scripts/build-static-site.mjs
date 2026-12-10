import { spawnSync } from 'node:child_process'
import path from 'node:path'
function run(cmd,args,cwd=process.cwd(),extra={}) {
  const result=spawnSync(cmd,args,{cwd,stdio:'inherit',env:{...process.env,ARVE_STATIC_EXPORT:'1',NEXT_PUBLIC_ARVE_STATIC:'1',NEXT_PUBLIC_ARVE_BASE_PATH:process.env.ARVE_BASE_PATH??'/arve',DATABASE_URI:'',PAYLOAD_SECRET:'',...extra}})
  if(result.status!==0)process.exit(result.status??1)
}
const stage=path.resolve('.runtime/static-site'),stageSnapshot=path.join(stage,'scripts/content/handbook-snapshot.json')
run(process.execPath,['--import','tsx','scripts/prepare-static-site.mjs'])
run(process.execPath,['scripts/build-example-artifacts.mjs'])
run(process.execPath,['--import','tsx','scripts/export-static-assets.ts'],process.cwd(),{ARVE_STATIC_SNAPSHOT:stageSnapshot})
run(process.execPath,[path.resolve('node_modules/next/dist/bin/next'),'build'],stage,{ARVE_STATIC_SNAPSHOT:stageSnapshot})
