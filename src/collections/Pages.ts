import {validatePageHierarchy} from '../access/page-hierarchy'
import {validatePublishedStructure} from '../access/page-structure-hook'
import {pageTreeEndpoints} from '../admin/page-tree-api'
import {pageEditorFields} from '../admin/editor-fields'
import {externalLinksField} from './external-links'
import {homeTemplateField} from './home-template'
import {restoreDraftEndpoint} from '../access/restore-draft'
import {pageAccess} from '../access/permissions'
import {lockPages} from '../access/transaction-lock'
import {revisionField,publicationField,capturePublicationIntent,enforcePublication,recordPublicationEvent} from '../access/publication'
import type { CollectionConfig, Field } from 'payload'
import {pageTypeKeys, pageTypeLabels} from '../docs/page-types'
import { pageTemplates } from '../docs/page-templates'
import { componentTemplateHelp } from '../docs/component-standard'
import {editorialStates} from '../docs/editorial'
import {arveRegistry} from '../modules/native'
import {withPortableBlockIds, withSectionKeys} from '../modules/blocks'
import {assignPortableBlockIds, enforceModuleBlocks} from '../modules/enforcement'
import {validatePresentationBinding, validatePresentationCards} from '../modules/presentation-binding'
import {validateSearchMetadata} from '../modules/search-metadata-binding'
import {validateExampleBlocks} from '../modules/extension-validation'
import {validateExternalEmbedBlocks} from '../modules/embed-validation'


export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Seite', plural: 'Seiten' },
  admin: {components:{beforeList:['/src/admin/page-tree-links#PageTreeListLink'],edit:{beforeDocumentControls:['/src/admin/page-tree-links#PageTreeDocumentLink']}}, useAsTitle: 'title', defaultColumns: ['title', 'designSystem', 'editorialStatus', 'pageType', '_status'] },
  endpoints:[...pageTreeEndpoints,restoreDraftEndpoint('pages')],
  access: pageAccess,
  versions: { drafts: true, maxPerDoc: 0 },
  hooks: { beforeDelete:[async({req,id})=>lockPages(req,Number(id))],beforeOperation:[capturePublicationIntent],beforeValidate:[validatePublishedStructure],beforeChange:[enforcePublication,assignPortableBlockIds,enforceModuleBlocks,validateExampleBlocks,validateExternalEmbedBlocks,validatePresentationBinding,validatePresentationCards,validateSearchMetadata,validatePageHierarchy],afterChange:[recordPublicationEvent] },
  fields: pageEditorFields([
    revisionField,
    publicationField,
    {name:'editorialAssignee',type:'number',label:'Zugewiesenes Autorenkonto (ID)',admin:{position:'sidebar'}},

    homeTemplateField,
    { name: 'title', label: 'Titel', type: 'text', required: true },
    {name:'editorialStatus',label:'Redaktioneller Stand',type:'select',defaultValue:'draft',options:editorialStates.map(({value,label})=>({value,label})),admin:{position:'sidebar',components:{Field:'/src/admin/editorial-status-field#EditorialStatusField'},description:'Wird im Portal und über MCP angezeigt. Nur Herausgeber setzen „Geprüft“: Inhalt zuerst als Entwurf speichern, dann prüfen und erneut speichern.'}},
    {name:'editorialNote',label:'Klärungsbedarf / Prüfumfang',type:'textarea',maxLength:2000,validate:(value:unknown,{siblingData}:any)=>siblingData?.editorialStatus==='clarify'&&!(typeof value==='string'&&value.trim())?'Was ist zu klären? Bitte eine kurze Notiz ergänzen.':true,admin:{position:'sidebar',description:'Bei „Zu klären“ erforderlich. Bei „Geprüft“ den geprüften Umfang beschreiben. Öffentlich sichtbar.'}},
    {name:'editorialOwner',label:'Redaktionell zuständig',type:'text',maxLength:200,admin:{position:'sidebar',description:'Optionales Team oder verantwortliche Rolle. Öffentlich sichtbar.'}},
    { name: 'system', type: 'text', index: true, admin: { hidden: true } },
    { name: 'profileChapterKey', type: 'text', maxLength: 100, admin: { hidden: true } },
    { name: 'designSystem', type: 'relationship', relationTo: 'design-systems', label: 'Design-System', index: true },
    { name: 'parent', type: 'relationship', relationTo: 'pages', label: 'Übergeordnete Seite',
      admin: {condition: (data) => (data.structureRole ?? 'page') !== 'home'},
      filterOptions: ({ data, siblingData, id }): import('payload').Where | boolean => {
        const designSystem = (siblingData as { designSystem?: number }).designSystem ?? (data as { designSystem?: number }).designSystem
        if (!designSystem) return false
        const role = (data as { structureRole?: string }).structureRole ?? 'page'
        const and: import('payload').Where[] = [{ designSystem: { equals: designSystem } }]
        if (id) and.push({ id: { not_equals: id } })
        if (role === 'chapter') and.push({ structureRole: { equals: 'home' } })
        else if (role === 'subchapter') { and.push({ structureRole: { equals: 'chapter' } }); and.push({ chapterRole: { equals: 'layout' } }) }
        else if (role === 'page') and.push({ structureRole: { in: ['chapter', 'subchapter'] } })
        else return false
        return { and }
      } },
    { name: 'pageType', type: 'select', label: 'Seitentyp', required: true,
      options: pageTypeKeys.map(key => ({ value: key, label: pageTypeLabels[key] })) },
    { name: 'structureRole', type: 'select', label: 'Strukturrolle', defaultValue: 'page',
      options: [
        {value:'home',label:'Startseite'},
        {value:'chapter',label:'Kapitel'},
        {value:'subchapter',label:'Unterkapitel'},
        {value:'page',label:'Seite'},
      ],
      admin: {description:'Bestimmt die Position im Seitenbaum. Startseite ohne Parent; Kapitel unter der Startseite; Seiten unter dem passenden Kapitel.'} },
    { name: 'chapterRole', type: 'select', label: 'Kapitelrolle',
      options: [
        {value:'foundation',label:'Grundlagen'},
        {value:'component',label:'Komponenten'},
        {value:'pattern',label:'UX-Patterns'},
        {value:'layout',label:'Seitenlayouts'},
        {value:'guide',label:'Weitere Themen'},
        {value:'other',label:'Andere'},
      ],
      admin: {condition: (data) => ['chapter','subchapter'].includes(data.structureRole), description:'Fachliche Rolle des Kapitels. Titel und Sprache bleiben redaktionell.'} },
    { name: 'pathMode', type: 'select', label: 'URL-Bildung', defaultValue: 'flat',
      options: [
        {value:'ancestry',label:'Aus dem Seitenbaum'},
        {value:'chapter',label:'Kapitel und Seite'},
        {value:'flat',label:'Nur Seite'},
      ],
      admin: {description:'Steuert die URL ohne Systemkennung. Bestehende URLs nur mit Weiterleitung ändern.'} },
    { name: 'authoringSkillMode', type: 'select', label: 'Autoren-Skill', defaultValue: 'inherit',
      options: [
        {value:'inherit',label:'Vom Kapitel erben'},
        {value:'override',label:'Eigener Skill'},
        {value:'detached',label:'Nicht gebunden'},
      ],
      admin: {description:'Die Bindung ist freiwillig. Geerbt, überschrieben oder bewusst gelöst.'} },
    { name: 'authoringSkill', type: 'text', label: 'Eigener Skill',
      admin: {condition: (data) => data.authoringSkillMode === 'override', description:'Installierte Skill-ID, zum Beispiel arve-component-handbook.', components: {Field: '/src/admin/authoring-skill-select#AuthoringSkillSelect'}} },
    { name: 'presentation', type: 'group', label: 'Darstellung',
      admin: { description: 'Optionale versionierte Seitendarstellung. Ohne Bindung gilt die bisherige Darstellung.' },
      fields: [
        { name: 'key', type: 'text', label: 'Darstellungs-ID' },
        { name: 'version', type: 'text', label: 'Exakte Version' },
      ] },
    { name: 'searchMetadata', type: 'json', label: 'Suchmetadaten',
      admin: { description: 'Begrenzte Suchsynonyme, Aufgaben und explizite Quellenbeziehungen (JSON). Wird mit dem Inhalt veröffentlicht; Entwürfe werden nicht indiziert.' } },
    { name: 'template', type: 'group', label: 'Seitenvorlage',
      admin: { condition: (_, siblings) => pageTemplates.some(({ key }) => key === siblings.pageType) },
      fields: [
        { name: 'notes', type: 'textarea', label: 'Weitere Hinweise',
          admin: { description: 'Universeller Freitext für Besonderheiten. Gilt für jeden Seitentyp und jedes System; darf leer bleiben.' } },
        ...pageTemplates.map(({ key, label, fields }): Field => ({
          name: key, type: 'group', label,
          admin: { condition: (data) => data.pageType === key },
          fields: fields.map(({ key: fieldKey, label: fieldLabel }) => ({ name: fieldKey, label: fieldLabel, type: 'textarea',
            ...(key === 'component' && ['usage','anatomy','states'].includes(fieldKey) ? { admin: { description: componentTemplateHelp(fieldKey) } } : {}),
          })),
        })),
      ] },
    { name: 'structurePanel', type: 'ui', admin: {components: {Field: '/src/admin/canonical-structure-panel#CanonicalStructurePanel'}} },
    { name: 'catalogue', type: 'group', label: 'Katalogeintrag',
      admin: {condition: (_, siblings) => siblings.pageType === 'component', description: 'Nur für Komponentenseiten. Ohne Kategorie erscheint die Komponente unter „Weitere Komponenten“.'},
      fields: [
        {name: 'category', label: 'Kategorie', type: 'relationship', relationTo: 'catalogue-categories'},
        {name: 'description', label: 'Katalogbeschreibung', type: 'textarea', maxLength: 300},
        {name: 'keywords', label: 'Suchbegriffe', type: 'text', admin: {description: 'Kommagetrennt; hilft bei der Suche im Katalog.'}},
        {name: 'shape', label: 'Miniaturform', type: 'select', options: [
          {value:'button',label:'Schaltfläche'},{value:'select',label:'Auswahl'},{value:'check',label:'Prüfen'},{value:'calendar',label:'Kalender'},{value:'field',label:'Feld'},{value:'table',label:'Tabelle'},{value:'chart',label:'Diagramm'},{value:'content',label:'Inhalt'},{value:'feedback',label:'Rückmeldung'},{value:'dialog',label:'Dialog'},{value:'menu',label:'Menü'},{value:'message',label:'Nachricht'},
        ]},
      ] },
    { name: 'order', type: 'number', label: 'Sortierung', defaultValue: 0 },
    { name: 'summary', type: 'textarea', label: 'Kurzbeschreibung' },
    externalLinksField,
    { name: 'component', type: 'text', label: 'Handbuch-Kennung', admin: { condition: (_, siblings) => siblings.pageType === 'component', description:'Kennung für die URL im Handbuch. Darf von der optionalen Contract-Kennung abweichen.' } },
    { name: 'demo', type: 'group', label: 'Live-Beispiel', admin: { condition: (_, siblings) => siblings.pageType === 'component' }, fields: [
      { name: 'key', label:'Ausführbares Beispiel', type: 'select', options: arveRegistry.examples().map(({value,label})=>({value,label})), admin:{components:{Field:'/src/admin/demo-key-field#DemoKeyField'}} },
      { name: 'label', type: 'text', label: 'Beschriftung' },
      { name: 'variant', label:'Variante', type: 'select', options: [{value:'default',label:'Standard'},{value:'outline',label:'Mit Kontur'}] },
    ] },
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      name: 'content',
      label: 'Inhalt',
      type: 'blocks',
      blocks: withSectionKeys(withPortableBlockIds([
        ...arveRegistry.contentBlocks(),
        {
          slug: 'study',
          labels: { singular: 'Gestaltungsstudie', plural: 'Gestaltungsstudien' },
          fields: [
            { name: 'kind', label: 'Darstellung', type: 'select', required: true, options: [
              { value: 'overview', label: 'Gestaltungszusammenhang' },
              { value: 'colors', label: 'Farbpaare' },
              { value: 'themes', label: 'Themes und Zustände' },
              { value: 'typography', label: 'Schrift und Hierarchie' },
              { value: 'spacing', label: 'Abstand und Gruppierung' },
              { value: 'shape', label: 'Form und Ebenen' },
              { value: 'icons', label: 'Zeichen und Bedeutung' },
              { value: 'motion', label: 'Bewegung und Veränderung' },
            ] },
            { name: 'title', label: 'Titel', type: 'text', required: true },
            { name: 'explanation', label: 'Erklärung und Textalternative', type: 'textarea', required: true,
              admin: { description: 'Alle wesentlichen Aussagen der Darstellung. Wird im Portal und über MCP ausgegeben.' } },
            { name: 'source', label: 'Quelle oder Herkunft', type: 'text' },
            { name: 'revision', label: 'Quellenstand', type: 'text' },
          ],
        },
        {
          slug: 'componentStudy',
          labels: { singular: 'Komponentenstudie', plural: 'Komponentenstudien' },
          fields: [
            { name: 'kind', label: 'Darstellung', type: 'select', required: true,
              options: ['selection', 'button', 'input', 'checkbox', 'switch'] },
            { name: 'title', label: 'Titel', type: 'text', required: true },
            { name: 'explanation', label: 'Erklärung und Textalternative', type: 'textarea', required: true,
              admin: { description: 'Alle wesentlichen Aussagen der Darstellung für Portal und MCP.' } },
            { name: 'source', label: 'Quelle oder Herkunft', type: 'text' },
            { name: 'revision', label: 'Quellenstand', type: 'text' },
          ],
        },
        {
          slug: 'workflowStudy',
          labels: { singular: 'Ablaufstudie', plural: 'Ablaufstudien' },
          fields: [
            { name: 'title', label: 'Titel', type: 'text', required: true },
            { name: 'summary', label: 'Einordnung', type: 'textarea', required: true },
            { name: 'steps', label: 'Schritte und Ergebnisse', type: 'array', required: true, minRows: 1,
              fields: [
                { name: 'key', label: 'Kennung', type: 'text', required: true },
                { name: 'title', label: 'Titel', type: 'text', required: true },
                { name: 'description', label: 'Erklärung', type: 'textarea', required: true },
                { name: 'next', label: 'Wie geht es weiter?', type: 'textarea' },
                { name: 'tone', label: 'Einordnung', type: 'select', required: true, defaultValue: 'normal', options: [
                  { value: 'normal', label: 'Schritt' }, { value: 'attention', label: 'Klärung oder Korrektur' }, { value: 'success', label: 'Bestätigtes Ergebnis' },
                ] },
              ] },
            { name: 'caption', label: 'Geltung und Grenzen', type: 'textarea', required: true },
            { name: 'source', label: 'Quelle oder Herkunft', type: 'text', required: true },
          ],
        },
        {
          slug: 'messageComparison',
          labels: { singular: 'Meldungsvergleich', plural: 'Meldungsvergleiche' },
          fields: [
            { name: 'title', label: 'Titel', type: 'text', required: true },
            { name: 'items', label: 'Vergleiche', type: 'array', required: true, minRows: 1, fields: [
              { name: 'context', label: 'Situation', type: 'text', required: true },
              { name: 'before', label: 'Unklar oder unbelegt', type: 'textarea', required: true },
              { name: 'after', label: 'Passende Formulierung', type: 'textarea', required: true },
              { name: 'reason', label: 'Begründung und Voraussetzung', type: 'textarea', required: true },
            ] },
          ],
        },
        {
          slug: 'text',
          labels: { singular: 'Text', plural: 'Texte' },
          fields: [{ name: 'body', type: 'richText', required: true }],
        },
        {
          slug: 'guideline',
          labels: { singular: 'Do / Don’t', plural: 'Do’s und Don’ts' },
          fields: [
            {
              name: 'recommendation',
              label: 'Empfehlung',
              type: 'select',
              options: [{ label: 'Do', value: 'do' }, { label: 'Don’t', value: 'dont' }],
              required: true,
            },
            { name: 'image', label: 'Bild', type: 'upload', relationTo: 'media' },
            { name: 'explanation', label: 'Begründung', type: 'textarea', required: true },
          ],
        },
      ])),
    },
  ]),
}
