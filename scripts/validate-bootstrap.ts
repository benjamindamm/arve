import {BootstrapFormatError,readBootstrapFile} from './lib/bootstrap-format'
const file=process.argv[2]??process.env.ARVE_BOOTSTRAP_FILE
try{
  if(!file||process.argv.length>3)throw new BootstrapFormatError('Usage: npm run bootstrap:validate -- /path/system.json')
  const {snapshot,sha256}=await readBootstrapFile(file)
  console.log(JSON.stringify({status:'valid',format:snapshot.format,system:snapshot.system.slug,pages:snapshot.pages.length,implementations:snapshot.implementations.length,sha256,databaseAccess:false}))
}catch(error){console.error(error instanceof BootstrapFormatError?error.message:'Cannot read bootstrap JSON file.');process.exitCode=1}
