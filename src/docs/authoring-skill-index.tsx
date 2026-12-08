'use client'
export function AuthoringSkillIndex({topics}:{topics:{id:string;label:string}[]}){
 return <nav className="guide-skill-jumps" aria-label="Autoren-Skill wählen">{topics.map(topic=><a key={topic.id} href={'#'+topic.id} onClick={()=>{
  const section=document.getElementById(topic.id)
  if(section instanceof HTMLDetailsElement){section.open=true;section.querySelector('summary')?.focus({preventScroll:true})}
 }}>{topic.label}</a>)}</nav>
}
