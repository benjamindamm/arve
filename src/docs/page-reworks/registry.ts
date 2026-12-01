import type { ComponentType } from 'react'
import type { Page } from '../../payload-types'
import type { Entry } from '../published-documentation'
import type { getContract } from '../../contracts/catalog'
type Props = { content: Page['content']; demo?: Page['demo']; summary?: Page['summary']; catalogueEntries?: Entry[]; contract?: ReturnType<typeof getContract> }
const loaders: Record<string, () => Promise<{default: ComponentType<Props>}>> = {
  'interaktion': () => import('./interaktion'),
  frameworks: () => import('./frameworks'),
  'referenz-pflegen': () => import('./referenz-pflegen'),
  'technische-anbindung': () => import('./technische-anbindung'),
  'release-stand': () => import('./release-stand'),
  'mitwirken': () => import('./mitwirken'),
  'barrierefreiheit': () => import('./barrierefreiheit'),
  'content-design': () => import('./content-design'),
  'switch': () => import('./switch'),
  'checkbox': () => import('./checkbox'),
  'input': () => import('./input'),
  'button': () => import('./button'),
  'komponenten-auswahl': () => import('./komponenten-auswahl'),
  'komponenten': () => import('./komponenten'),
  'tabellen-und-listen': () => import('./tabellen-und-listen'),
  'systemzustaende': () => import('./systemzustaende'),
  'destruktive-aktionen': () => import('./destruktive-aktionen'),
  'auswahl-und-suche': () => import('./auswahl-und-suche'),
  'gestaltungs-pilot': () => import('./gestaltungs-pilot'),
  'laden-leer-fehler': () => import('./laden-leer-fehler'),
  'suchen-filtern': () => import('./suchen-filtern'),
  'formulare-validierung': () => import('./formulare-validierung'),
  'patterns': () => import('./patterns'),
  'seitenstruktur-und-navigation': () => import('./seitenstruktur-und-navigation'),
  'content-layout-card-header': () => import('./content-layout-card-header'),
  'content-layout-form-layout': () => import('./content-layout-form-layout'),
  'content-layout-label-value': () => import('./content-layout-label-value'),
  'content-layouts': () => import('./content-layouts'),
  'card-grid-3-columns': () => import('./card-grid-3-columns'),
  'stacked-section-cards': () => import('./stacked-section-cards'),
  'wide-single-card': () => import('./wide-single-card'),
  'narrow-single-card': () => import('./narrow-single-card'),
  'card-grid-4x4': () => import('./card-grid-4x4'),
  'main-sidebar': () => import('./main-sidebar'),
  'page-layouts': () => import('./page-layouts'),
  'page-type-create': () => import('./page-type-create'),
  'page-type-edit': () => import('./page-type-edit'),
  'detailseite': () => import('./detailseite'),
  'page-type-overview': () => import('./page-type-overview'),
  'page-types': () => import('./page-types'),
  'layout': () => import('./layout'),
  'icons-bewegung': () => import('./icons-bewegung'),
  'icons': () => import('./icons'),
  'bewegung': () => import('./bewegung'),
  'form-und-ebenen': () => import('./form-und-ebenen'),
  'typografie': () => import('./typografie'),
  'abstaende': () => import('./abstaende'),
  'themes-und-zustaende': () => import('./themes-und-zustaende'),
}
export async function loadPageRework(section: string) {
 const load = loaders[section]
 return load ? (await load()).default : undefined
}
