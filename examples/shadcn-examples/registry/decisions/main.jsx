import {useReactTable,getCoreRowModel} from '@tanstack/react-table'
import { createRoot } from 'react-dom/client'
import {useState as state,useRef,useEffect} from 'react'
import * as U from '../../.bound'
import {LineChart,Line,XAxis,YAxis} from 'recharts'
import {useArveExtension} from '../../src/protocol'
import '../../src/index.css'
import '../../.bound/layout.css'
import '../site.css'
import './style.css'
const {Button:B,Input,Label,Field,FieldLabel,Card,CardHeader,CardTitle,CardFooter,CardContent}=U
const name=new URLSearchParams(location.search).get('example')
const focus=id=>requestAnimationFrame(()=>document.getElementById(id)?.focus())
const titles=['Garten','Neugestaltung der öffentlichen Uferpromenade','Marktplatz']
function Fields(){
 return <div className="split"><section><strong>Kontakt</strong><Field><FieldLabel htmlFor="person">Name</FieldLabel><Input id="person" defaultValue="Alex"/></Field><Field><FieldLabel htmlFor="mail">E-Mail</FieldLabel><Input id="mail" type="email"/></Field></section>
 <fieldset><legend>Wie möchtest du antworten?</legend><U.RadioGroup defaultValue="mail" aria-label="Wie möchtest du antworten?">{['Per E-Mail','Per Brief'].map((s,i)=><Label key={s}><U.RadioGroupItem value={i?'post':'mail'}/>{s}</Label>)}</U.RadioGroup></fieldset></div>
}
function Actions({compact}){
 const [done,set]=state('')
 return <section className={compact?'tight':''}><strong>Aktuelle Projekte im Quartier</strong><div className="line"><B onClick={()=>set('Projekt angelegt')}>Projekt anlegen</B>
 <U.DropdownMenu><U.DropdownMenuTrigger render={<B variant="outline"/>}>Weitere</U.DropdownMenuTrigger><U.DropdownMenuContent>{['Liste kopieren','Drucken'].map(t=><U.DropdownMenuItem key={t} onClick={()=>set(t+' gewählt')}>{t}</U.DropdownMenuItem>)}</U.DropdownMenuContent></U.DropdownMenu></div><output>{done}</output></section>
}
function Navigation({compact=false}){
 const [active,set]=state(0),labels=['Übersicht','Laufende Projekte','Abgeschlossene Projekte']
 const menu=<U.DropdownMenu><U.DropdownMenuTrigger render={<B variant="outline"/>}>Bereich wählen</U.DropdownMenuTrigger><U.DropdownMenuContent>{labels.map((t,i)=><U.DropdownMenuItem key={t} onClick={()=>set(i)}>{t}</U.DropdownMenuItem>)}</U.DropdownMenuContent></U.DropdownMenu>
 const links=labels.map((t,i)=><U.NavigationMenuItem key={t}><U.NavigationMenuLink active={active===i} href={'#place-'+compact} onClick={e=>{e.preventDefault();set(i)}}>{t}</U.NavigationMenuLink></U.NavigationMenuItem>)
 return <section className={compact?'tight':''}>
 {name==='frame'&&<a className="jump" href={'#place-'+compact}>Zum Hauptinhalt</a>}
 {name==='sidebar'?<div className="side"><U.SidebarProvider style={{minHeight:0}}>{compact?menu:<U.Sidebar collapsible="none" style={{width:160}}><U.SidebarContent><U.SidebarMenu>{labels.map((t,i)=><U.SidebarMenuItem key={t}><U.SidebarMenuButton style={{height:'auto',whiteSpace:'normal'}} isActive={i===active} onClick={()=>set(i)}>{t}</U.SidebarMenuButton></U.SidebarMenuItem>)}</U.SidebarMenu></U.SidebarContent></U.Sidebar>}</U.SidebarProvider><span>Arbeitsfläche · Zielbreite 16 rem</span></div>
 :<U.NavigationMenu>{compact?<U.NavigationMenuList><U.NavigationMenuItem><U.NavigationMenuTrigger>Bereiche</U.NavigationMenuTrigger><U.NavigationMenuContent>{labels.map((t,i)=><U.NavigationMenuLink key={t} href="#place-true" onClick={e=>{e.preventDefault();set(i)}}>{t}</U.NavigationMenuLink>)}</U.NavigationMenuContent></U.NavigationMenuItem></U.NavigationMenuList>:<U.NavigationMenuList style={{flexWrap:'wrap'}}>{links}</U.NavigationMenuList>}</U.NavigationMenu>}
 <h3 id={'place-'+compact} tabIndex={-1}>{labels[active]}</h3></section>
}
function Delete(){
 const [done,set]=state(false)
 return <><div className="line">Entwurf «Garten»<B variant="ghost" onClick={()=>focus('confirm')}>Löschen …</B></div>
 <section id="confirm" tabIndex={-1}><strong>Entwurf «Garten» löschen?</strong><div className="line"><B variant="outline" onClick={()=>set(false)}>Abbrechen</B><B variant="destructive" onClick={()=>set(true)}>Entwurf löschen</B></div><output>{done?'Entwurf lokal gelöscht.':''}</output></section></>
}
function Validate(){
 const [value,set]=state(''),[blur,mark]=state(false)
 const bad=blur&&!/^\d{4}$/.test(value)
 return <Field><FieldLabel htmlFor="zip">Schweizer Postleitzahl · 4 Ziffern</FieldLabel><Input id="zip" inputMode="numeric" value={value} onBlur={()=>mark(true)} onChange={e=>set(e.target.value)} aria-invalid={bad} aria-describedby="hint"/><p id="hint" role="status">{bad?'Gib vier Ziffern ein, etwa 8001.':blur?'Format stimmt.':'Das Format wird beim Verlassen geprüft.'}</p></Field>
}
function Toggle(){
 const [on,set]=state(false),[attempts,inc]=state(0)
 return <><Label><U.Switch checked={on} onCheckedChange={v=>{inc(attempts+1);if(attempts)set(v)}}/>Wochenbericht</Label><output>{attempts===1?'Speichern fehlgeschlagen. Der Bericht bleibt aus. Zum Wiederholen erneut einschalten.':on?'Gespeichert · ein':'Gespeichert · aus'}</output></>
}
function Modal(){
 const [rows,set]=state(['Lageplan','Protokoll']),[choice,choose]=state(null),[draft,edit]=state(''),[confirm,ask]=state(false)
 const alert=name==='alert-dialog',sheet=name==='sheet'
 const [Root,Popup,Title,Desc]=alert?[U.AlertDialog,U.AlertDialogContent,U.AlertDialogTitle,U.AlertDialogDescription]:sheet?[U.Sheet,U.SheetContent,U.SheetTitle,U.SheetDescription]:[U.Dialog,U.DialogContent,U.DialogTitle,U.DialogDescription]
 const destination=useRef(null)
 function close(){if(!alert&&!sheet&&draft!==rows[choice]&&!confirm){ask(true);return}choose(null)}
 function finish(remove){
 const updated=remove?rows.filter((_,i)=>i!==choice):rows.map((t,i)=>i===choice?draft:t)
 destination.current=updated.length?'row-'+Math.min(choice,updated.length-1):'nothing'
 set(updated);choose(null)
 }
 return <>{rows.map((t,i)=><div key={i} className="line">{t}<B id={'row-'+i} aria-label={(alert?'Löschen ':sheet?'Details ':'Bearbeiten ')+t} variant="outline" onClick={()=>{destination.current='row-'+i;choose(i);edit(t);ask(false)}}>{alert?'Löschen …':sheet?'Details':'Bearbeiten'}</B></div>)}
 {!rows.length&&<h3 id="nothing" tabIndex={-1}>Keine Unterlagen mehr</h3>}
 <Root open={choice!==null} onOpenChange={v=>{if(!v)close()}}>
 <Popup style={{maxWidth:'min(92vw,24rem)',padding:'1rem'}} showCloseButton={false} finalFocus={()=>document.getElementById(destination.current)}>
 <Title>{confirm?'Änderungen verwerfen?':rows[choice]}</Title><Desc>{alert?'Die Unterlage wird aus dieser Liste entfernt.':sheet?'Archivierte Unterlagen verlassen diese Liste.':confirm?'Deine Eingabe ist noch nicht gespeichert.':'Titel der Unterlage ändern'}</Desc>
 {confirm?<div className="line"><B onClick={()=>{ask(false);focus('title')}}>Weiterbearbeiten</B><B variant="outline" onClick={()=>choose(null)}>Verwerfen</B></div>:<>
 {!sheet&&!alert&&<Input aria-label="Titel" id="title" value={draft} onChange={e=>edit(e.target.value)}/>}
 <div className="line"><B variant="outline" onClick={close}>Abbrechen</B>
 {!sheet&&!alert&&<B disabled={!draft.trim()} onClick={()=>finish(false)}>Speichern</B>}
 <B variant={alert?'destructive':'secondary'} onClick={()=>finish(true)}>{alert?'Unterlage löschen':'Archivieren'}</B></div></>}
 </Popup></Root></>
}
function Cards(){
 const [selected,set]=state('')
 return <><div className="split">{titles.slice(0,2).map(t=><Card key={t} className="flex flex-col"><CardHeader><CardTitle>{t}</CardTitle></CardHeader><CardFooter style={{marginTop:'auto'}}><B variant="outline" onClick={()=>set(t)}>Details</B></CardFooter></Card>)}</div><output>{selected}</output></>
}
function Chart(){
 const gap=name==='chart-line'
 const points=gap?[{day:1,v:24},{day:2,v:32},{day:3,v:null},{day:5,v:28}]:[{day:1,v:24},{day:2,v:32},{day:3,v:28}]
 return <><strong>Bestand in Stück · 1.–{gap?5:3}. April</strong>
 <U.ChartContainer config={{v:{label:'Bestand',color:'#1261a0'}}} style={{width:'100%',height:145}}>
 <LineChart data={points} margin={{left:16,right:16,top:12}}><XAxis type="number" dataKey="day" domain={[1,gap?5:3]} ticks={gap?[1,2,5]:[1,2,3]} tickFormatter={n=>n+'.4.'}/><YAxis width={32}/><Line type="linear" dataKey="v" connectNulls={false} stroke="#1261a0" strokeWidth={2} dot={{r:4}} isAnimationActive={false}/></LineChart>
 </U.ChartContainer>
 <span>{gap?'2.–5. April · keine Messung dazwischen':'Abgerufen am 4. April um 09.30 Uhr'}</span>
 <U.Table><U.TableBody>{points.filter(t=>t.v!==null).map(t=><U.TableRow key={t.day}><U.TableCell>{t.day}. April</U.TableCell><U.TableCell>{t.v} Stück</U.TableCell></U.TableRow>)}</U.TableBody></U.Table></>
}
const projects=['Garten','Ufer','Markt']
function Table({small=false}){
 const data=name==='data-table'
 const table=useReactTable({data:projects,columns:[{id:'project',accessorFn:t=>t}],getCoreRowModel:getCoreRowModel()})
 const [ids,set]=state([]),[msg,say]=state('')
 return <section className={small?'tight':''}>
 {data&&<div className="line"><B disabled={!ids.length} onClick={()=>say(ids.join(', ')+' exportiert')}>Auswahl exportieren ({ids.length})</B><output>{msg}</output></div>}
 <div style={{overflowX:'auto'}} tabIndex={0} aria-label="Projektvergleich" role="region">
 <U.Table style={{minWidth:data?300:420}}><U.TableHeader><U.TableRow>{data&&<U.TableHead>Wahl</U.TableHead>}<U.TableHead>Projekt</U.TableHead><U.TableHead>Kosten</U.TableHead><U.TableHead>{data?'Aktion':'Leitung'}</U.TableHead></U.TableRow></U.TableHeader>
 <U.TableBody>{table.getRowModel().rows.map(({original:t},i)=><U.TableRow key={t}>
 {data&&<U.TableCell><U.Checkbox aria-label={t} disabled={i===2} checked={ids.includes(t)} onCheckedChange={v=>set(v?[...ids,t]:ids.filter(x=>x!==t))}/></U.TableCell>}
 <U.TableCell><strong>{t}</strong></U.TableCell><U.TableCell><strong>{[250,780,430][i]} CHF</strong></U.TableCell>
 <U.TableCell>{data?<U.DropdownMenu><U.DropdownMenuTrigger disabled={ids.length>0} render={<B variant="outline" aria-label={'Aktionen '+t}/>}>…</U.DropdownMenuTrigger><U.DropdownMenuContent><U.DropdownMenuItem onClick={()=>say(t+' geöffnet')}>{t} öffnen</U.DropdownMenuItem></U.DropdownMenuContent></U.DropdownMenu>:['Alex','Sam','Kim'][i]}</U.TableCell></U.TableRow>)}</U.TableBody></U.Table></div></section>
}
function Empty(){
 const [done,set]=state(false)
 return <div className="split">{['Noch keine Projekte','Zugriff fehlt'].map((t,i)=><U.Empty key={t} style={{padding:12}}><U.EmptyHeader><U.EmptyTitle>{t}</U.EmptyTitle><U.EmptyDescription>{i?'Frage bei der Projektleitung nach.':'Beginne mit deinem ersten Projekt.'}</U.EmptyDescription></U.EmptyHeader><B variant={i?'outline':'default'} onClick={()=>set(t)}>{i?'Kontakt anzeigen':'Projekt anlegen'}</B>{done===t&&<output>{i?'Projektleitung · Sam Keller':'Entwurf angelegt'}</output>}</U.Empty>)}</div>
}
function Groups(){
 return <div className="split">{[true,false].map(flag=><fieldset key={String(flag)}><legend>{flag?'Pflicht ausser Zusatz':'Optional ausser E-Mail'}</legend>{['Name','E-Mail','Zusatz'].map((t,i)=><Field key={t}><FieldLabel htmlFor={t+flag}>{t}{flag&&i===2?' (optional)':!flag&&i===1?' (Pflicht)':''}</FieldLabel><Input type={i===1?'email':'text'} id={t+flag} required={flag?i!==2:i===1}/></Field>)}</fieldset>)}</div>
}
function Pages(){
 const [count,set]=state(5),[page,go]=state(3)
 const start=page*2-2
 return <><output aria-live="polite">{start+1}–{Math.min(start+2,count)} von {count} Projekten</output>
 {['Garten','Markt','Ufer','Park','Wiese'].slice(start,Math.min(count,start+2)).map(t=><div className="line" key={t}>{t}{t==='Wiese'&&<B variant="outline" onClick={()=>{set(4);go(2);focus('pg2')}}>Entfernen</B>}</div>)}
 <U.Pagination aria-label="Ergebnisse"><U.PaginationContent>{Array.from({length:Math.ceil(count/2)},(_,i)=><U.PaginationItem key={i}><U.PaginationLink id={'pg'+(i+1)} href={'#'+(i+1)} isActive={page===i+1} onClick={e=>{e.preventDefault();go(i+1)}}>{i+1}</U.PaginationLink></U.PaginationItem>)}</U.PaginationContent></U.Pagination></>
}
function Note(){
 const [v,set]=state('')
 const n=80-Array.from(v).length
 return <><Label htmlFor="note">Notiz · bis 80 Zeichen</Label><U.Textarea id="note" value={v} onChange={e=>set(e.target.value)} aria-describedby="remaining" aria-invalid={n<0}/>
 <div className="line"><output id="remaining">{n<0?-n+' Zeichen zu viel':n+' Zeichen übrig'}</output><B variant="outline" onClick={()=>{set('Bitte prüfe am Freitag vor der Besprechung beide Zugänge am Nordtor und alle neuen Sitzplätze.');focus('note')}}>Langtext einsetzen</B></div></>
}
function Type(){
 return <>{[540,320,280].map((width,i)=><div key={width} style={{maxWidth:width}}><small>{i===2?'24 / 32 px · lokale Alternative':'32 / 40 px'} · bis {width} px</small><div style={{fontSize:i===2?24:32,lineHeight:i===2?'32px':'40px',fontWeight:600}}>Entwicklung der Projektkosten</div></div>)}</>
}
function Duo(){
 const Example=name==='section-header'?Actions:name==='table'?Table:Navigation
 return <><Example/><Example compact small/></>
}
const examples={type:Type,fields:Fields,'section-header':Duo,frame:Duo,button:Delete,input:Validate,switch:Toggle,'alert-dialog':Modal,card:Cards,chart:Chart,'data-table':Table,dialog:Modal,empty:Empty,field:Groups,'navigation-menu':Duo,pagination:Pages,popover:()=> <U.Popover><U.PopoverTrigger render={<B variant="outline"/>}>Was zählt zum Bestand?</U.PopoverTrigger><U.PopoverContent>Alle bestätigten Eingänge bis zum Stichtag.</U.PopoverContent></U.Popover>,sheet:Modal,sidebar:Duo,table:Duo,textarea:Note,'chart-line':Chart}
function Study(){
 useArveExtension()
 const Example=examples[name]
 return <main className="decision">{Example&&<Example/>}</main>
}
createRoot(document.getElementById('root')).render(<Study/>)
