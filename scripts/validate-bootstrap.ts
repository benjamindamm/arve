import {BootstrapFormatError,readBootstrapFile} from './lib/bootstrap-format'
const file=process.argv[2]??process.env.ARVE_BOOTSTRAP_FILE
try{
  if(!file||process.argv.length>3)throw new BootstrapFormatError('Usage: npm run bootstrap:validate -- /path/system.json')
  const {snapshot,sha256}=await readBootstrapFile(file)
  const value:any=snapshot
  const systems=value.format===3?value.systems:[{system:value.system,pages:value.pages,implementations:value.implementations}]
  console.log(JSON.stringify({status:'valid',format:value.format,systems:systems.map((seed:any)=>seed.system.slug),pages:systems.reduce((sum:number,seed:any)=>sum+seed.pages.length,0),implementations:systems.reduce((sum:number,seed:any)=>sum+seed.implementations.length,0),sha256,databaseAccess:false}))
}catch(error){console.error(error instanceof BootstrapFormatError?error.message:'Cannot read bootstrap JSON file.');process.exitCode=1}
