import {presentationCardBlock, presentationCardText} from '../../collections/page-presentation-card'
import type {ModuleDefinition} from '../definition'

/**
 * Native page presentations. The descriptors separate the editorial page type from the
 * rendering choice; pages will bind a presentation id and exact version (see the change
 * `decouple-page-presentations`). Renderers remain build-time code.
 */
export const pagePresentations: ModuleDefinition = {
  id: 'arve.page-presentations',
  version: '1.0.0',
  moduleApiVersion: 1,
  blocks: ['presentationCard'],
  contentBlocks: [{slug: 'presentationCard', definition: presentationCardBlock, semantic: block => presentationCardText(block as any)}],
  presentations: [
    {
      id: 'arve.foundations-overview',
      version: '1.0.0',
      label: 'Grundlagenübersicht',
      supportedPageTypes: ['overview'],
      input: 'explicit-page-relations',
      renderer: 'foundations-overview',
    },
    {
      id: 'arve.color-page',
      version: '1.0.0',
      label: 'Farbkapitel',
      supportedPageTypes: ['foundation', 'overview'],
      input: 'page-content',
      renderer: 'color-page',
    },
    {
      id: 'arve.pattern-catalog',
      version: '1.0.0',
      label: 'Pattern-Katalog',
      supportedPageTypes: ['pattern', 'overview'],
      input: 'catalogue',
      renderer: 'pattern-catalog',
    },
    ...['label-value', 'form-layout', 'card-header'].map(layout => ({
      id: 'arve.content-layout-' + layout,
      version: '1.0.0',
      label: 'Inhaltslayout-Beispiel · ' + layout,
      supportedPageTypes: ['layout', 'overview'] as const,
      input: 'page-content' as const,
      renderer: 'content-layout-example',
    })),
    {
      id: 'arve.component-catalogue',
      version: '1.0.0',
      label: 'Komponentenkatalog',
      supportedPageTypes: ['overview'],
      input: 'catalogue',
      renderer: 'component-catalogue',
    },
  ],
}
