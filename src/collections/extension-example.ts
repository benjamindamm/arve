import type {Block} from 'payload'

/** Generic external example binding. Only IDs and validated props are stored; URLs come from the registered manifest. */
export const extensionExampleBlock: Block = {
  slug: 'extensionExample',
  labels: {singular: 'Externes Beispiel (Paket, erweitert)', plural: 'Externe Beispiele (Paket, erweitert)'},
  fields: [
    {name: 'extensionPicker', type: 'ui', admin: {components: {Field: '/src/admin/extension-picker#ExtensionPicker'}}},
    {name: 'packageId', label: 'Paket-ID', type: 'text', required: true, admin: {hidden: true}},
    {name: 'packageVersion', label: 'Paketversion', type: 'text', required: true, admin: {hidden: true}},
    {name: 'entryId', label: 'Eintrag', type: 'text', required: true, admin: {hidden: true}},
    {name: 'propsSchemaVersion', label: 'Props-Schema-Version', type: 'number', required: true, admin: {hidden: true}},
    {name: 'props', label: 'Props', type: 'json', admin: {description: 'Optionale Props als JSON. Der Server prüft sie gegen das Schema des gewählten Eintrags; unbekannte Felder und zu grosse Werte werden abgelehnt.'}},
    {name: 'extensionPreview', type: 'ui', admin: {components: {Field: '/src/admin/extension-preview#ExtensionPreview'}}},
    {name: 'component', label: 'Handbuch-Kennung', type: 'text', admin: {description: 'Optional: stabile Kennung der gezeigten Handbuchkomponente.'}},
    {name: 'alternativeTitle', label: 'Alternative: Titel', type: 'text'},
    {name: 'alternativeText', label: 'Textalternative', type: 'textarea', required: true, admin: {description: 'Pflicht: lesbare Alternative, wenn das Beispiel deaktiviert, gesperrt oder nicht erreichbar ist.'}},
  ],
}
