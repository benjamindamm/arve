export function FoundationCardPreview({ kind }: { kind: string }) {
  const mapped = kind === 'palette' ? 'colors' : kind
  return <div className={`fo-preview fo-preview-${mapped}`} data-topic={kind} aria-hidden="true">
    {mapped === 'colors' && <><span>Aa</span><span>Aa</span><span>Aa</span></>}
    {mapped === 'typography' && <div><b>Eine klare Aufgabe</b><span>Erklärung im Lesetext</span><small>Hilfe zum Feld</small></div>}
    {mapped === 'spacing' && <><div><b>Name</b><i/><small>So erscheint dein Name.</small></div><div><b>E-Mail</b><i/><small>Für unsere Antwort.</small></div></>}
    {mapped === 'shape' && <><span/><span/><span/></>}
    {mapped === 'icons' && <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg><span>Suchen</span></>}
    {mapped === 'motion' && <><span>A</span><i>→</i><span>A</span></>}
    {mapped === 'themes' && <><div><span>✓ Ausgewählt</span><i/></div><div><span>✓ Ausgewählt</span><i/></div></>}
    {mapped === 'interaction' && <><span className="fo-interaction-action">Weiter</span><span className="fo-interaction-focus">Tab ↹</span></>}
    {mapped === 'accessibility' && <div><span>✓</span> Benachrichtigungen</div>}
    {mapped === 'layout' && <div className="fo-layout"><span/><span/><span/></div>}
  </div>
}
