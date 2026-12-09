import assert from 'node:assert/strict'
import type {Endpoint,PayloadRequest} from 'payload'
import {hasSystemRole} from '../access/permissions'

const privateHeaders={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin'}
const failure=(error:string,status:number)=>Response.json({error},{status,headers:privateHeaders})

export async function downloadSystemJSON(req:PayloadRequest):Promise<Response>{
  if(!req.user)return failure('Bitte anmelden, um ein Design-System zu exportieren.',401)
  const value=String(req.routeParams?.id??'')
  if(!/^[1-9]\d*$/.test(value)||!Number.isSafeInteger(Number(value)))return failure('Ungültiges Design-System.',400)
  const id=Number(value)
  if(!hasSystemRole(req.user,id,'author'))return failure('Für den Export sind Autorenrechte für dieses Design-System erforderlich.',403)
  const state=new URL(req.url??'http://localhost').searchParams.get('state')??'latest'
  if(state!=='latest'&&state!=='published')return failure('Bitte einen gültigen Exportstand wählen.',400)
  // Load after Payload's collections are initialized: the format validator derives
  // fields from those same collections. No eager collection/validator import cycle.
  let FormatError:typeof import('../../scripts/lib/bootstrap-format').BootstrapFormatError|undefined
  try{
    const {exportSystem}=await import('../../scripts/lib/export-system')
    const {BootstrapFormatError,serializeBootstrap}=await import('../../scripts/lib/bootstrap-format')
    FormatError=BootstrapFormatError
    // Bind export to the authorized ID, so a concurrent slug rename cannot switch systems.
    const snapshot=await exportSystem(req.payload,id,state)
    return new Response(serializeBootstrap(snapshot),{headers:{...privateHeaders,
      'Content-Type':'application/json; charset=utf-8',
      'Content-Disposition':`attachment; filename="${snapshot.systems[0].system.slug}.json"`,
    }})
  }catch(error){
    if(error instanceof assert.AssertionError){
      const messages:Record<string,string>={
        'Design system not found.':'Das Design-System wurde nicht gefunden.',
        'No pages in the selected export state.':'Für diesen Stand gibt es keine gespeicherten Seiten.',
        'A referenced page is missing from the selected export state.':'Eine verknüpfte Seite fehlt im gewählten Stand. Wähle den Stand einschliesslich Entwürfen oder ergänze die Verknüpfung.',
        'Choose a home page for this system before exporting.':'Bitte zuerst eine Startseite für das Design-System festlegen und speichern.',
      }
      if(messages[error.message])return failure(messages[error.message],error.message==='Design system not found.'?404:400)
    }
    if(FormatError&&error instanceof FormatError){
      if(error.message.startsWith('Pages contain uploaded media'))return failure('Dieses System enthält hochgeladene Bilder. Der JSON-Erstimport unterstützt diese Dateien noch nicht; es wird kein unvollständiger Export erstellt.',400)
      if(error.message.startsWith('Export exceeds'))return failure('Die Exportdatei überschreitet die Grenze von 25 MiB für den Erstimport.',400)
      return failure('Der gespeicherte Stand passt nicht zum Importformat: '+error.message,400)
    }
    req.payload.logger.error({msg:'Design-system JSON export failed',system:id,errorType:error instanceof Error?error.name:'unknown'})
    return failure('Der Export konnte nicht erstellt werden. Bitte erneut versuchen.',500)
  }
}

export const systemExportEndpoint:Endpoint={path:'/:id/export',method:'get',handler:downloadSystemJSON}
