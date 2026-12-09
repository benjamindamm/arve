import {createHash} from 'node:crypto'
import {readdir,readFile,realpath} from 'node:fs/promises'
import path from 'node:path'
import {loadSkillPackagesFromEnv} from './skill-packages'
import {databaseAuthoringSkills} from './authoring-skill-database'
/** Revision over file names and contents; stable for MCP pinning and seeding. */
export function authoringSkillRevision(files:{name:string;content:string}[]){
 return createHash('sha256').update(files.map(file=>file.name+':'+createHash('sha256').update(file.content).digest('hex')).sort().join('\n')).digest('hex')
}
/** Only checked-in authoring Markdown, never arbitrary paths supplied by a request. */
export async function authoringSkills(){
 const root=await realpath(path.resolve('.agents/skills'))
 const result=[]
 for(const entry of (await readdir(root,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){
  if(!entry.isDirectory()||!/^arve-[a-z-]+-handbook$/.test(entry.name))continue
  const directory=await realpath(path.join(root,entry.name));if(!directory.startsWith(root+path.sep))throw Error('Skill outside authoring root')
  const files:{name:string;content:string}[]=[]
  async function read(relative:string){const file=await realpath(path.join(directory,relative));if(!file.startsWith(directory+path.sep))throw Error('Reference outside skill');files.push({name:relative,content:await readFile(file,'utf8')})}
  await read('SKILL.md')
  try{for(const f of (await readdir(path.join(directory,'references'),{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name)))if(f.isFile()&&f.name.endsWith('.md'))await read('references/'+f.name)}catch(e:any){if(e.code!=='ENOENT')throw e}
  const source=files[0].content
  result.push({id:entry.name,title:source.match(/^# (.+)$/m)?.[1]??entry.name,description:source.match(/^description: (.+)$/m)?.[1]??'',source:'builtin' as const,files})
 }
 const packages=await loadSkillPackagesFromEnv()
 const ids=new Set<string>()
 for(const skill of [...result,...packages]){if(ids.has(skill.id))throw Error('Doppelte Autoren-Skill-ID: '+skill.id);ids.add(skill.id)}
 return [...result,...packages]
}

export async function allAuthoringSkills(instance?: any){
 const files=await authoringSkills()
 const database=await databaseAuthoringSkills(instance)
 const ids=new Set(files.map(skill=>skill.id))
 for(const skill of database){if(ids.has(skill.id))throw Error('Doppelte Autoren-Skill-ID: '+skill.id);ids.add(skill.id)}
 return [...files,...database]
}
