import {BreakableTitle} from './breakable-title'
import {componentReleaseOf} from './component-release'
import {EditorialPage} from './editorial-page'
import { SiteAnchor } from './site-anchor'
import './component-page.css'
import { CopyValue } from './copy-value'
import { ContractSource } from './contract-source'
import type { DesignSystem, Page } from '../payload-types'
import { HandbookContext } from './handbook-context'
import { TemplateContent } from './template-content'
import { CanonicalPageSections } from './canonical-page-sections'
import { DocumentationNav } from './documentation-nav'
import {EditorialNavigationProvider} from './editorial-navigation-context'
import { guidanceForSystem } from './global-guidance'
import type { documentationTree } from './published-documentation'
import type { getComponentPage } from './component-pages'
import { Content } from './content'
import { ComponentDemo } from './demo'
import { ComponentHashLinks } from './component-hash-links'
import { ComponentNextSteps } from './component-next-steps'
import { ComponentHandbook } from './component-handbook'
import { blockAnchor } from './content-outline'
import { componentTemplateCoverage } from './component-standard'
import { draftPreviewHref, type DraftPageActions } from './editorial-preview-paths'

const domains = [
  ['interface', 'Schnittstelle (CEM)', 'json'],
  ['tokens', 'Design-Tokens (DTCG)', 'json'],
  ['css', 'Darstellung (CSS)', 'css'],
  ['behavior', 'Verhalten (SCXML)', 'xml'],
  ['accessibility', 'Semantik (HTML/ARIA)', 'xml'],
  ['accessibilityRules', 'Accessibility-Regeln', 'json'],
  ['ux', 'UX-Eignung', 'json'],
  ['stories', 'Stories', 'json'],
] as const

export function ComponentPageView({system, page, pageId, documentation, designSystem, draft}: {
  system: string
  pageId: number
  page: NonNullable<Awaited<ReturnType<typeof getComponentPage>>>
  documentation: NonNullable<Awaited<ReturnType<typeof documentationTree>>>
  designSystem: DesignSystem
  draft?: DraftPageActions
}) {
  const { component, contract } = page
  const scopeNote = page.content.find(block => block.blockName === 'complete-reference-scope')
  const editorialContent = page.content.filter(block => block !== scopeNote)
  const usesComponentStandard = componentTemplateCoverage(editorialContent as unknown as Page['content']).every(section=>section.blocks.length===1)
  const platformLabels = { web: 'Web', ios: 'iOS', android: 'Android' } as const
  const canonical = page.templateSections.length > 0
  const exampleBlock = canonical
    ? editorialContent.find(block => block.blockType === 'extensionExample')
      ?? editorialContent.find(block => block.blockType === 'externalEmbed' && block.sectionKey === 'example')
    : undefined
  // Respect explicit section bindings. Older examples without a matching
  // section still belong to the original example slot.
  const sections = new Set(page.templateSections.map(section => section.key))
  const extras = Object.fromEntries(page.templateSections.map(({key}) => {
    const blocks = editorialContent.filter(block => {
      if (block.blockType === 'text') return key === 'example' && block.sectionKey === key
      if (block.blockType !== 'extensionExample' && block.blockType !== 'externalEmbed') return false
      if (block.sectionKey && sections.has(block.sectionKey)) return block.sectionKey === key
      return key === 'example' && block === exampleBlock
    })
    return [key, blocks.length ? <Content blocks={blocks} system={system} /> : null]
  }))
  const useSharedHandbook = !canonical && usesComponentStandard
  // An empty demo group must not count as a configured example.
  const demo = page.demo?.key ? page.demo : undefined

  return (
    <EditorialNavigationProvider system={system}>
    <main id="inhalt" className="shell docs-layout" data-system-theme={designSystem.theme}>
      <DocumentationNav system={system} tree={documentation.tree} current={draft?.publishedHref ?? page.path} guidance={guidanceForSystem(designSystem)} />
      <EditorialPage pageId={pageId} draft={draft} componentRelease={componentReleaseOf(designSystem)} className="article component-documentation" externalLinks={page.externalLinks} editorial={page.editorial} heading={<>
        <ComponentHashLinks pagePath={draft ? draftPreviewHref(pageId) : page.path}/>
        <HandbookContext system={system} name={designSystem.name} tree={documentation.tree} current={draft?.publishedHref ?? page.path} />
        <h1 data-review-field="title"><BreakableTitle title={page.title}/></h1>
        {page.summary && <p className="lead" data-review-field="summary">{page.summary}</p>}
      </>}>
        <p className="component-reference-label">Gestaltungsreferenz{demo ? ' · mit lokalem Beispiel zum Ausprobieren' : exampleBlock ? ' · mit eingebettetem Beispiel' : usesComponentStandard ? ' · mit statischem Beispiel' : ''}</p>
        <nav aria-label="Auf dieser Komponentenseite" className="component-jumps">
          {canonical
            ? <>{page.templateSections.map(section => <SiteAnchor key={section.key} href={'#' + section.key}>{section.label}</SiteAnchor>)}<SiteAnchor href="#nachweise">Nachweise</SiteAnchor></>
            : <>{usesComponentStandard ? <SiteAnchor href={useSharedHandbook ? '#komponenten-beispiel' : '#live-beispiel'}>Beispiel</SiteAnchor> : demo ? <SiteAnchor href="#live-beispiel">Beispiel</SiteAnchor> : page.designPreview ? <SiteAnchor href="#design-vorschau">Designvorschau</SiteAnchor> : null}
              {editorialContent.filter(block => block.blockName === 'variants' || block.blockName === 'states').map(block => <SiteAnchor key={block.blockName} href={'#' + blockAnchor(block as unknown as NonNullable<Page['content']>[number])}>{block.blockName === 'variants' ? 'Varianten' : 'Zustände'}</SiteAnchor>)}
              <SiteAnchor href="#weiterarbeiten">Weiterarbeiten</SiteAnchor>
              <SiteAnchor href="#nachweise">Nachweise</SiteAnchor></>}
        </nav>
        {canonical ? <CanonicalPageSections sections={page.templateSections} extras={extras} /> : useSharedHandbook ? <ComponentHandbook component={component} contract={contract ?? undefined} content={editorialContent as unknown as Page['content']} demo={demo ?? undefined} /> : <>
        <TemplateContent sections={page.templateSections} />
        <Content blocks={editorialContent} />
        </>}
        {demo && !useSharedHandbook && (
          <section className="component-section" id="live-beispiel">
            <h2>Beispiel ausprobieren</h2>
            {(component === 'checkbox' || component === 'switch') && (
              <p>Das lokale Beispiel verwendet hier einen Button mit ARIA-Rolle. Die gebundene Contract-Vorlage verwendet ein natives Checkbox-Eingabefeld.</p>
            )}
            <ComponentDemo demoKey={demo.key ?? undefined} label={demo.label ?? undefined} initialVariant={demo.variant ?? undefined} />
          </section>
        )}
        <ComponentNextSteps data={page.nextSteps}/>
        <section className="component-section component-reference-details" id="nachweise">
          <h2>Referenz und Nachweise</h2>
          <div className="component-availability" aria-label="Verfügbarer Stand">
            <span>Contract <strong>{contract?.status === 'complete' ? 'Quellenreferenz vollständig' : contract?.status === 'draft' ? 'Entwurf' : contract?.status ?? 'nicht verknüpft'}</strong></span>
            <span>{page.implementations.length ? page.implementations.map(entry => `${platformLabels[entry.platform]} · ${entry.releaseStatus}`).join(' / ') : 'Keine Implementierung veröffentlicht'}</span>
            {demo && <span>Lokales Beispiel</span>}
          </div>
          {demo && !usesComponentStandard && <p className="component-demo-note">{page.implementations.length ? (page.implementations.every(entry => entry.releaseStatus === 'preview') ? 'Der veröffentlichte Stand ist eine Preview. Prüfumfang und Contractbezug stehen im Plattformstand.' : 'Das lokale Beispiel ist bedienbar. Veröffentlichte Implementierungen und ihre Prüfgrenzen stehen im Plattformstand.') : 'Das Live-Beispiel dient dem Ausprobieren; es ist kein veröffentlichter Implementierungsnachweis.'}</p>}
          {scopeNote && <details className="component-reference-scope"><summary>Referenz und Prüfstand einordnen</summary><Content blocks={[scopeNote]} /></details>}
          {page.designPreview && <details className="component-design-preview">
            <summary>Designvorschau der Quellenreferenz</summary><figure id="design-vorschau"><div className="component-preview-image" tabIndex={0} role="region" aria-label="Quellenvorschau, bei Bedarf scrollbar"><img src={page.designPreview.url} alt={`Statische Designvorschau: ${page.title}`}/></div><figcaption>Statische Vorschau aus dem gewählten Export. <SiteAnchor href={page.designPreview.url} target="_blank" rel="noreferrer">In Originalgrösse öffnen ↗</SiteAnchor></figcaption></figure>
          </details>}
          <nav className="component-evidence-jumps" aria-label="Nachweise dieser Komponente"><SiteAnchor href="#plattformstand">Plattformstand</SiteAnchor><SiteAnchor href="#contract">Technischer Contract</SiteAnchor></nav>
        </section>
        <section className="component-section" id="plattformstand">
          <h2>Plattformen und Implementierungen</h2>
          <table className="component-platforms">
            <caption>In Arve dokumentierte Einbindungen mit eigenem Prüfumfang. Framework-Referenzen werden darunter separat aufgeführt.</caption>
            <thead><tr><th scope="col">Plattform</th><th scope="col">Verfügbarkeit</th></tr></thead>
            <tbody>{(['web', 'ios', 'android'] as const).map(platform => {
              const entries = page.implementations.filter(entry => entry.platform === platform)
              return <tr key={platform}><th scope="row">{platformLabels[platform]}</th><td>
                {entries.length === 0 ? 'Keine Implementierung veröffentlicht' : entries.map(entry => <div key={entry.id}>
                  <strong>{entry.name}</strong> <span className="component-status">{entry.releaseStatus}</span>
                  {entry.framework && <p>{entry.framework}</p>}
                  {!!entry.contexts?.length && <p>{entry.contexts.map(context => context === 'mobile' ? 'Mobiles Web' : 'Desktop-Web').join(' · ')}</p>}
                  <details className="component-evidence"><summary>Paket, Contractbezug und Prüfgrenzen</summary>
                    {entry.packageName && <p><code>{entry.packageName} {entry.packageVersion}</code></p>}
                    {entry.owner && <p>Team: {entry.owner}</p>}
                    {entry.contract?.revision && <>
                      <p>{entry.contract.revision === contract?.revision ? 'Implementierung und Seitencontract beziehen sich auf denselben Stand.' : 'Die Implementierung ist an einen anderen Contractstand gebunden als diese Seite. Der historische Bezug bleibt erhalten.'}</p>
                      <CopyValue label="Contract der Implementierung" value={entry.contract.revision} />
                      {contract && <CopyValue label="Contract dieser Seite" value={contract.revision} />}
                    </>}
                    {entry.verification?.scope && <p>{entry.verification.scope}</p>}
                    {entry.verification?.evidence && <p>Nachweis: {entry.verification.evidence}</p>}
                  </details>
                </div>)}
              </td></tr>
            })}</tbody>
          </table>
          {!!page.referenceFrameworks.length && <details className="component-frameworks"><summary>Framework-Referenzen · React, Angular und native Plattformen</summary>
            <p>Diese Bibliotheken sind Referenzen für das Designsystem. Ihre Abdeckung dieser Komponente und die Übereinstimmung mit dem gewählten Contract müssen je Framework geprüft werden.</p>
            <ul>{page.referenceFrameworks.map(ref => <li key={ref.id}><SiteAnchor href={ref.sourceUrl}>{ref.name} ↗</SiteAnchor> · {ref.framework} · {ref.platforms.join(' / ')}<small>{ref.relationship}</small></li>)}</ul>
            <SiteAnchor href={`/systems/${system}/frameworks`}>Frameworks und Prüfstände im Überblick →</SiteAnchor>
          </details>}
        </section>
        <section className="component-section" id="contract">
          <h2>Technischer Contract</h2>
          {contract ? (
            <>
              {contract.origin === 'page-assets' && page.libraryContractReference && <p className="component-revision-note">Diese Seite verwendet eigene Contract-Dateien aus der Datenbank. Die zusätzliche Bibliothekszuordnung wird nicht als Anzeigequelle verwendet.</p>}
              <p className="component-contract-meta">{contract.origin === 'page-assets' ? 'Eigene Contract-Dateien' : contract.library} <span className="component-status">{contract.origin === 'page-assets' ? (contract.status === 'complete' ? 'Vollständig' : contract.status === 'draft' ? 'Entwurf' : 'Ohne Struktur') : contract.status}</span>{contract.status === 'draft' && contract.origin !== 'page-assets' && ' · Entwurf, keine allgemeine Konformitäts- oder Produktionsfreigabe.'}</p>
              {contract.origin === 'page-assets' && contract.status === 'unstructured' && <p className="component-revision-note">Die Dateien enthalten keine auswertbare component.json. Der Abschnitt bleibt eine Dateiliste; es werden keine Domänen behauptet.</p>}
              {contract.status === 'complete' && contract.origin !== 'page-assets' && <p className="component-contract-release">Abgeschlossene Quellenreferenz · release: false. Konkrete Implementierungen behalten ihren eigenen Prüfstand.</p>}
              {contract.origin === 'page-assets' && <p className="component-contract-release">Eigene Dateien dieser Seite · keine Bibliotheksfreigabe. Konkrete Implementierungen behalten ihren eigenen Prüfstand.</p>}
              <p className="component-domain-list">{domains.filter(([domain]) => contract.files[contract.sources[domain]]).map(([, title]) => title).join(' · ')}</p>
              {page.implementations.some(entry => entry.contract?.revision && entry.contract.revision !== contract.revision) && <p className="component-revision-note">Seitencontract und Implementierung haben unterschiedliche Contractstände. <SiteAnchor href="#plattformstand">Bezug im Plattformstand vergleichen</SiteAnchor>.</p>}
              <details className="component-export-details">
                <summary>{contract.origin === 'page-assets' ? 'Dateistand und Downloads' : 'Export-Revision und Downloads'}</summary>
                <CopyValue label={contract.origin === 'page-assets' ? 'Dateistand dieser Seite' : 'Export-Revision dieser Seite'} value={contract.revision} />
              {contract.artifacts && (
                <details>
                  <summary>{contract.origin === 'page-assets' ? 'Dateien dieser Seite' : 'Dateien im Bibliotheksimport'}</summary>
                  <ul>{page.contractArtifacts.map((file) => <li key={file.path}><SiteAnchor href={file.url} download><code>{file.path}</code></SiteAnchor></li>)}</ul>
                </details>
              )}
              </details>
              {!!page.styleAssets.length && <details className="component-export-details">
                <summary>CSS und Schriftdateien</summary>
                <p>Die CSS-Importkette und ihre lokalen Dateien gehören zu dieser Revision. Die Ordnerstruktur bleibt erhalten, damit relative Verweise aufgelöst werden können.</p>
                <ul>{page.styleAssets.map(file=><li key={file.path}><SiteAnchor href={file.url} download><code>{file.path}</code></SiteAnchor>{file.kind==='font'?' · Schriftdatei':''}</li>)}</ul>
              </details>}
              {contract.origin === 'page-assets' && !Object.keys(contract.sources).length ? <p>Keine Domänenbindungen in den Dateien; die Dateiliste oben bleibt verfügbar.</p> : domains.map(([domain, title, language]) => {
                const source = contract.files[contract.sources[domain]]
                if (contract.origin === 'page-assets' && !source) return null
                if (!source && (domain === 'ux' || domain === 'stories')) return null
                if (!source) return <p key={domain}>{title} · Im Export fehlt eine Bindung.</p>
                const artifact=page.contractArtifacts.find(file=>file.path===source.path)
                return artifact?<ContractSource key={domain+contract.revision} title={title} path={source.path} url={artifact.url} sha256={source.sha256} language={language}/>:null
              })}
            </>
          ) : <p>Für diese Seite ist kein verfügbarer Contract-Export verknüpft.</p>}
        </section>
      </EditorialPage>
    </main>
    </EditorialNavigationProvider>
  )
}
