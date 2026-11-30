import type {Field} from 'payload'
export const componentReleaseField:Field={
 name:'componentRelease',label:'Dokumentierter Komponentenrelease',type:'group',
 admin:{description:'Zielstand für das gesamte aktive Handbuch. Unabhängig von der Arve-Version und technischen Freigaben. Änderungen gelten sofort für alle Seiten; für statische Websites den Snapshot neu exportieren.'},
 fields:[
  {name:'version',label:'Komponentenrelease',type:'text',maxLength:120,admin:{placeholder:'z. B. 2.4.0 oder 2026.4',description:'Gemeinsame Release-Bezeichnung eures Design-Systems. Leer lassen, solange kein Stand festgelegt ist.'}},
  {name:'libraries',label:'Referenzbibliotheken',type:'array',labels:{singular:'Referenzbibliothek',plural:'Referenzbibliotheken'},admin:{description:'Optional: konkrete Bibliotheksstände, etwa für React, Angular oder iOS. Die Einträge belegen keine Verfügbarkeit einzelner Komponenten.'},fields:[
   {name:'library',label:'Bibliothek / Paket',type:'text',required:true,maxLength:160,validate:(value:string|null|undefined)=>Boolean(value?.trim())||'Bibliothek angeben.'},
   {name:'platform',label:'Plattform / Framework',type:'text',maxLength:80,admin:{placeholder:'z. B. Angular oder iOS · SwiftUI'}},
   {name:'version',label:'Version / Revision',type:'text',required:true,maxLength:120,validate:(value:string|null|undefined)=>Boolean(value?.trim())||'Version oder Revision angeben.'},
  ]},
 ],
}
