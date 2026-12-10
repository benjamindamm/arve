/* Local, disposable demonstrations. No network writes or persistent customer data. */
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const byId = id => document.getElementById(id)
  const text = (id, value) => { const node = byId(id); if (node) node.textContent = value }
  const on = (id, event, handler) => byId(id)?.addEventListener(event, handler)
  const status = root => {
    let node = root.querySelector('#demo-action-status')
    if (!node) { node = document.createElement('p'); node.id = 'demo-action-status'; node.className = 'small mt-3 mb-0'; node.setAttribute('role', 'status'); root.append(node) }
    return node
  }
  function hints(root, kind) {
    for (const button of root.querySelectorAll(`[data-bs-toggle="${kind}"]`)) {
      if (kind === 'popover') {
        const instance = bootstrap.Popover.getOrCreateInstance(button)
        button.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); instance.hide() } })
      } else {
        const instance = bootstrap.Tooltip.getOrCreateInstance(button, {trigger: 'manual'})
        let overButton = false, overTip = false, suppressed = false, closing
        const show = () => { clearTimeout(closing); if (!suppressed) instance.show() }
        const closeLater = () => { clearTimeout(closing); closing = setTimeout(() => { if (!overButton && !overTip && document.activeElement !== button) instance.hide() }, 100) }
        button.addEventListener('mouseenter', () => { overButton = true; suppressed = false; show() })
        button.addEventListener('mouseleave', () => { overButton = false; closeLater() })
        button.addEventListener('focus', () => { suppressed = false; show() })
        button.addEventListener('blur', closeLater)
        button.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); suppressed = true; clearTimeout(closing); instance.hide() } })
        button.addEventListener('shown.bs.tooltip', () => {
          const tip = byId(button.getAttribute('aria-describedby'))
          tip?.addEventListener('mouseenter', () => { overTip = true; clearTimeout(closing) })
          tip?.addEventListener('mouseleave', () => { overTip = false; closeLater() })
        })
        button.addEventListener('hidden.bs.tooltip', () => { overTip = false })
      }
    }
  }
  function carousel(root) {
    const node = byId('demo-carousel'), button = byId('carousel-cycle')
    const instance = bootstrap.Carousel.getOrCreateInstance(node, {interval:5000, pause:false, ride:false})
    let wanted = false, hovered = false
    const update = () => {
      const focused = root.contains(document.activeElement)
      const paused = !wanted || motion.matches || hovered || focused || document.hidden
      if (paused) instance.pause(); else instance.cycle()
      button.setAttribute('aria-pressed', String(wanted))
      button.textContent = wanted ? 'Automatik stoppen' : 'Automatik starten'
      button.disabled = motion.matches
      text('carousel-motion-note', motion.matches ? 'Reduzierte Bewegung aktiv: manueller Wechsel, keine Automatik.' : wanted ? paused ? 'Automatik ist bei Fokus oder Hover pausiert.' : 'Automatik läuft. Du kannst sie dauerhaft stoppen.' : 'Manueller Wechsel. Automatik startet nur auf Auftrag.')
    }
    button.addEventListener('click', () => { wanted = !wanted; update() })
    root.addEventListener('focusin', update); root.addEventListener('focusout', () => setTimeout(update, 0))
    node.addEventListener('mouseenter', () => { hovered = true; update() }); node.addEventListener('mouseleave', () => { hovered = false; update() })
    document.addEventListener('visibilitychange', update)
    motion.addEventListener('change', () => { if (motion.matches) wanted = false; update() })
    node.addEventListener('slid.bs.carousel', () => { const i = [...node.querySelectorAll('.carousel-item')].findIndex(n => n.classList.contains('active')); text('carousel-position',`Folie ${i+1} von 3`) })
    update()
  }
  function animation() {
    let running = []
    const descriptions = {reaction:'Eine Bedienreaktion bestätigt die Eingabe, nicht den fachlichen Erfolg.', reveal:'Der neue Bereich gehört zum Auslöser; sein Inhalt bleibt auch ohne Bewegung erhalten.', processing:'Verarbeitung ist noch kein Erfolg. Der Status bleibt auch ohne Spinner verständlich.'}
    const reset = () => {
      running.forEach(a => a.cancel()); running = []
      for (const id of ['motion-normal','motion-reduced']) { const n = byId(id); n.textContent = 'Bereit'; n.removeAttribute('style') }
      text('motion-state','Zurückgesetzt. Es ist kein Vorgang gestartet.')
    }
    const start = () => {
      reset()
      const role = byId('motion-role').value, duration = Number(byId('motion-duration').value), easing = byId('motion-curve').value
      text('motion-description',descriptions[role])
      const normal = byId('motion-normal'), reduced = byId('motion-reduced')
      const value = role === 'reaction' ? 'Eingabe angenommen' : role === 'reveal' ? 'Details zum Vorgang sind sichtbar.' : 'Wird verarbeitet … Ergebnis noch offen.'
      normal.textContent = value; reduced.textContent = value
      const frames = role === 'reaction' ? [{backgroundColor:'#f8f9fa'},{backgroundColor:'#cfe2ff'}] : role === 'reveal' ? [{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'translateY(0)'}] : [{opacity:.45},{opacity:1}]
      if (!motion.matches) running.push(normal.animate(frames,{duration,easing,iterations:role==='processing'?3:1,fill:'forwards'}))
      text('motion-state',motion.matches ? 'Systempräferenz aktiv: beide Proben zeigen den Zielzustand direkt.' : `${duration} ms · ${easing}. Die rechte Probe verändert nur den Inhalt, ohne Bewegung.`)
    }
    on('motion-start','click',start); on('motion-reset','click',reset)
    on('motion-role','change',() => { reset(); text('motion-description',descriptions[byId('motion-role').value]) })
    for(const id of ['motion-duration','motion-curve']) on(id,'change',reset)
    motion.addEventListener('change',reset)
  }
  function form() {
    const form = byId('contact-form'), summary = byId('form-summary'), outcome = byId('form-outcome'), submit = byId('form-submit'), cancel = byId('form-cancel')
    const fields = ['contact-name','contact-email'].map(byId)
    let checked = false, busy = false, uncertain = false
    const message = field => !field.value.trim() ? `Ergänze ${field.id === 'contact-name' ? 'deinen Namen' : 'deine E-Mail-Adresse'}.` : !field.validity.valid ? 'Gib eine vollständige E-Mail-Adresse ein, etwa alex@beispiel.ch.' : ''
    const validate = () => {
      const errors = []
      for (const field of fields) {
        const error = message(field), node = byId(field.id+'-error')
        field.classList.toggle('is-invalid',!!error); node.textContent = error; node.hidden = !error
        if(error){field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby',node.id);errors.push({field,error})}
        else {field.removeAttribute('aria-invalid');field.removeAttribute('aria-describedby')}
      }
      summary.replaceChildren(); summary.hidden = !errors.length
      if(errors.length){const title=document.createElement('p');title.textContent='Bitte korrigiere die folgenden Angaben:';summary.append(title);const list=document.createElement('ul');for(const {field,error} of errors){const li=document.createElement('li'),link=document.createElement('a');link.href='#'+field.id;link.textContent=error;link.addEventListener('click',e=>{e.preventDefault();field.focus()});li.append(link);list.append(li)}summary.append(list)}
      return errors
    }
    fields.forEach(field=>field.addEventListener('input',()=>{if(checked)validate()}))
    const lock = value => {busy=value;outcome.disabled=value;submit.disabled=value||uncertain;cancel.disabled=value;for(const input of form.querySelectorAll('input,textarea'))input.readOnly=value}
    form.addEventListener('submit',event=>{
      event.preventDefault();if(busy||uncertain)return
      checked=true
      if(validate().length){summary.focus();return}
      lock(true);text('form-result','Wird lokal geprüft …');submit.textContent='Wird gespeichert …'
      setTimeout(()=>{
        uncertain=outcome.value==='unknown';lock(false);submit.textContent='Kontaktadresse speichern'
        const result=byId('form-result');result.replaceChildren()
        const p=document.createElement('p');p.textContent=outcome.value==='success'?'Lokaler Ergebnisfall: Die Speicherung ist bestätigt.':outcome.value==='error'?'Lokaler Ergebnisfall: Speicherung fehlgeschlagen. Deine Eingaben bleiben erhalten; nach Korrektur ist ein neuer Versuch möglich.':'Lokaler Ergebnisfall: Ergebnis ungeklärt. Vor einer echten Wiederholung muss der fachliche Status geklärt werden.';result.append(p)
        if(uncertain){const reset=document.createElement('button');reset.type='button';reset.className='btn btn-outline-secondary';reset.textContent='Neue lokale Simulation beginnen';reset.addEventListener('click',()=>{uncertain=false;submit.disabled=false;result.textContent='Neue Simulation; daraus folgt keine sichere Wiederholung in einer echten Anwendung.'});result.append(reset)}
      },650)
    })
    on('form-cancel','click',()=>{
      if(busy)return
      if(![...form.querySelectorAll('input,textarea')].some(f=>f.value))return
      byId('discard-confirm').hidden=false;byId('discard-yes').focus()
    })
    on('discard-no','click',()=>{byId('discard-confirm').hidden=true;cancel.focus()})
    on('discard-yes','click',()=>{form.reset();checked=false;uncertain=false;lock(false);fields.forEach(f=>{f.classList.remove('is-invalid');f.removeAttribute('aria-invalid');f.removeAttribute('aria-describedby');byId(f.id+'-error').hidden=true});summary.hidden=true;byId('discard-confirm').hidden=true;text('form-result','Die lokalen Eingaben wurden verworfen.');fields[0].focus()})
  }
  function search() {
    const rows=[{id:'V-104',title:'Kontaktadresse ändern',status:'open'},{id:'V-105',title:'Unterlagen ergänzen',status:'open'},{id:'V-106',title:'Zugang erneuern',status:'closed'}]
    let query='',selected
    const render = () => {
      byId('search-detail').hidden=true;byId('search-results').hidden=false
      const state=byId('search-status').value, matches=rows.filter(r=>(state==='all'||r.status===state)&&(`${r.id} ${r.title}`).toLocaleLowerCase('de').includes(query.toLocaleLowerCase('de')))
      text('search-count',`${matches.length} Treffer · Begriff: ${query||'keiner'} · Status: ${state==='all'?'alle':state==='open'?'offen':'abgeschlossen'}`)
      const target=byId('search-results');target.replaceChildren()
      if(!matches.length){const p=document.createElement('p');p.textContent='Keine passenden Vorgänge. Prüfe den Begriff oder setze die Filter zurück.';target.append(p);return}
      const list=document.createElement('ul');list.className='list-group'
      for(const row of matches){const li=document.createElement('li');li.className='list-group-item';const button=document.createElement('button');button.type='button';button.className='btn btn-link p-0 text-start';button.textContent=`${row.id} · ${row.title}`;button.id='result-'+row.id;button.addEventListener('click',()=>{selected=button.id;target.hidden=true;byId('search-detail').hidden=false;text('search-detail-title',`${row.id} · ${row.title}`);byId('search-detail-title').focus()});li.append(button);list.append(li)}target.append(list)
    }
    on('search-form','submit',event=>{event.preventDefault();query=byId('search-query').value.trim();render()})
    on('search-status','change',render)
    on('search-reset','click',()=>{query='';byId('search-query').value='';byId('search-status').value='all';render();byId('search-query').focus()})
    on('search-back','click',()=>{byId('search-detail').hidden=true;byId('search-results').hidden=false;byId(selected)?.focus()})
    render()
  }
  function feedback() {
    on('feedback-start','click',()=>{
      const button=byId('feedback-start'),select=byId('feedback-outcome');button.disabled=true;select.disabled=true
      text('feedback-value','Lokaler Entwurf: geändert');text('feedback-result','Wird verarbeitet …')
      const selected=select.value
      setTimeout(()=>{
        text('feedback-value',selected==='success'?'Gespeicherter Stand: Änderung bestätigt':'Gespeicherter Stand: nicht als geändert bestätigt')
        text('feedback-result',{success:'Die Änderung wurde bestätigt. Der neue Stand bleibt sichtbar.',warning:'Vor dem Abschluss fehlt eine Bestätigung. Prüfe die Angaben; es wurde noch kein Erfolg gemeldet.',error:'Die Änderung wurde nicht gespeichert. Der lokale Entwurf bleibt für eine Korrektur erhalten.',unknown:'Es liegt noch kein bestätigtes Ergebnis vor. Vor einer echten Wiederholung zuerst den fachlichen Status klären.'}[selected])
        button.disabled=false;select.disabled=false;button.textContent='Neue lokale Simulation starten'
      },650)
    })
  }
  function navigation() {
    const titles={overview:['Übersicht','Deine zuletzt bearbeiteten Vorgänge.'],requests:['Anträge','Offene und abgeschlossene Vorgänge.'],profile:['Profil','Deine gespeicherten Kontaktdaten.']}
    const toggle=byId('workshop-nav-toggle'),nav=byId('workshop-nav')
    const close=()=>{nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.textContent='Bereiche öffnen'}
    toggle.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Bereiche schliessen':'Bereiche öffnen'})
    nav.addEventListener('keydown',event=>{if(event.key==='Escape'&&getComputedStyle(toggle).display!=='none'){event.preventDefault();close();toggle.focus()}})
    const update=focus=>{
      const key=location.hash.slice(1) in titles?location.hash.slice(1):'overview'
      text('workshop-view-title',titles[key][0]);text('workshop-view-content',titles[key][1]);for(const link of nav.querySelectorAll('a')){if(link.dataset.workshopView===key)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')}
      close();if(focus)byId('workshop-view-title').focus()
    }
    nav.addEventListener('click',event=>{const link=event.target.closest('a');if(link&&location.hash===link.hash){event.preventDefault();update(true)}})
    addEventListener('hashchange',()=>update(true));update(false)
  }
  function bind(root,id) {
    root.addEventListener('click',event=>{const button=event.target.closest('[data-demo-action]');if(button)status(root).textContent=button.dataset.demoAction})
    if(id==='popovers'||id==='tooltips')hints(root,id==='popovers'?'popover':'tooltip')
    if(id==='carousel')carousel(root)
    if(id==='animation')animation()
    if(id==='pattern-form')form()
    if(id==='pattern-search')search()
    if(id==='pattern-feedback')feedback()
    if(id==='pattern-navigation')navigation()
    if(id==='alert')byId('optional-alert')?.addEventListener('closed.bs.alert',()=>byId('alert-followup').focus())
    if(id==='checks-radios')byId('partial-check').indeterminate=true
    if(id==='range'){const update=()=>text('demo-range-value',byId('demo-range').value);on('demo-range','input',update);update()}
    if(id==='interaction'){
      on('local-toggle','click',()=>{const button=byId('local-toggle'),pressed=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(pressed));button.textContent=pressed?'Hinweis gemerkt':'Hinweis merken';text('interaction-status',pressed?'Auswahl bleibt bestehen, wenn der Fokus weiterzieht.':'Auswahl aufgehoben.')})
      on('aria-disabled-button','click',event=>{event.preventDefault();text('interaction-status','Aktion gesperrt: Die fachliche Prüfung steht aus.')})
    }
    if(id==='toast')on('demo-toast-button','click',()=>{text('toast-saved-state','Notiz: lokal gespeichert');bootstrap.Toast.getOrCreateInstance(byId('demo-toast')).show()})
    if(id==='modal')byId('demo-modal')?.addEventListener('shown.bs.modal',()=>byId('demo-modal').querySelector('[data-bs-dismiss="modal"]')?.focus())
    if(id==='offcanvas')for(const link of root.querySelectorAll('.offcanvas a'))link.addEventListener('click',()=>bootstrap.Offcanvas.getOrCreateInstance(byId('demo-offcanvas')).hide())
    if(id==='scrollspy'){
      const node=root.querySelector('[data-bs-spy]');bootstrap.ScrollSpy.getOrCreateInstance(node)
      node.addEventListener('activate.bs.scrollspy',()=>{for(const link of root.querySelectorAll('#demo-scrollspy-nav a')){if(link.classList.contains('active'))link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}})
    }
    if(id==='pagination'){
      let page=1
      for(const button of root.querySelectorAll('[data-page]'))button.addEventListener('click',()=>{const value=button.dataset.page;page=Math.max(1,Math.min(3,value==='prev'?page-1:value==='next'?page+1:Number(value)));for(const b of root.querySelectorAll('[data-page]')){b.disabled=b.dataset.page==='prev'&&page===1||b.dataset.page==='next'&&page===3;if(Number(b.dataset.page)===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}text('page-content',`Seite ${page} von 3 · Vorgänge ${(page-1)*5+1} bis ${page*5}`);text('page-status',`Seite ${page} angezeigt.`)})
    }
    if(id==='progress'){
      let count=0
      const update=()=>{text('progress-description',`${count} von 5 Dateien geprüft`);byId('demo-progress').setAttribute('aria-valuenow',String(count));byId('demo-progress').querySelector('.progress-bar').style.width=`${count*20}%`;byId('progress-step').disabled=count===5;text('progress-status',count===5?'Lokale Probe abgeschlossen. Es wurden keine echten Dateien geprüft.':'')}
      on('progress-step','click',()=>{count=Math.min(5,count+1);update()});on('progress-reset','click',()=>{count=0;update()});update()
    }
    if(id==='spinners')on('spinner-start','click',()=>{const button=byId('spinner-start');button.disabled=true;byId('inline-spinner').hidden=false;text('spinner-status','Dokument wird lokal geladen …');setTimeout(()=>{text('spinner-status','Lokale Ladeprobe abgeschlossen.');byId('inline-spinner').hidden=true;button.disabled=false},1000)})
    if(id==='placeholders')for(const button of root.querySelectorAll('[data-load-case]'))button.addEventListener('click',()=>{const kind=button.dataset.loadCase;byId('placeholder-card').setAttribute('aria-busy',String(kind==='loading'));byId('placeholder-body').innerHTML=kind==='loading'?'<div class="placeholder-glow" aria-hidden="true"><span class="placeholder col-8"></span><span class="placeholder col-12"></span><span class="placeholder col-7"></span></div>':kind==='success'?'<h3 class="h5">Adressänderung</h3><p>Der Vorgang ist zur Prüfung bereit.</p>':'<h3 class="h5">Vorgang nicht geladen</h3><p>Wähle „Laden zeigen“, um den lokalen Fall erneut vorzuführen.</p>';text('placeholder-status',kind==='loading'?'Vorgang wird geladen.':kind==='success'?'Lokaler Inhalt geladen.':'Der lokale Fehlerfall ist sichtbar.')})
  }
  window.handbookExamples={bind}
})()
