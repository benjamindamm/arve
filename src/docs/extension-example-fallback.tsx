export function ExampleAlternative({state, alternative, onRetry}: {state: 'unavailable' | 'blocked' | 'failed' | 'disabled'; alternative: {title?: string | null; text?: string | null}; onRetry?: () => void}) {
  const label = state === 'disabled' ? 'Modul deaktiviert' : state === 'blocked' ? 'Beispiel gesperrt' : state === 'failed' ? 'Beispiel nicht erreichbar' : 'Beispiel nicht verfügbar'
  return (
    <aside className="extension-example-alternative">
      <p className="extension-example-state">{label}</p>
      {alternative.title && <strong>{alternative.title}</strong>}
      {alternative.text && <p>{alternative.text}</p>}
      {onRetry && <button type="button" className="extension-example-retry" onClick={onRetry}>Erneut versuchen</button>}
    </aside>
  )
}
