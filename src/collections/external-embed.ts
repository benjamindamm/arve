import type {Block} from 'payload'

/** Simple URL-based example. The source needs no manifest/adapter; the origin must be allowlisted. */
export const externalEmbedBlock: Block = {
  slug: 'externalEmbed',
  labels: {singular: 'Externes Embed (URL)', plural: 'Externe Embeds (URL)'},
  fields: [
    {name: 'url', label: 'URL', type: 'text', required: true, admin: {description: 'HTTPS-URL auf einer unter „Erlaubte Beispiel-Origins“ freigegebenen Origin. Der Server prüft die Origin beim Speichern und Rendern.'}},
    {name: 'title', label: 'Titel', type: 'text', required: true},
    {name: 'height', label: 'Höhe (px)', type: 'number', defaultValue: 480, min: 120, max: 1600},
    {name: 'component', label: 'Handbuch-Kennung', type: 'text', admin: {description: 'Optional: stabile Kennung der gezeigten Handbuchkomponente.'}},
    {name: 'alternativeTitle', label: 'Alternative: Titel', type: 'text'},
    {name: 'alternativeText', label: 'Textalternative', type: 'textarea', required: true, admin: {description: 'Pflicht: lesbare Alternative, wenn die Origin gesperrt, nicht freigegeben oder nicht erreichbar ist.'}},
    {name: 'externalEmbedPreview', type: 'ui', admin: {components: {Field: '/src/admin/external-embed-preview#ExternalEmbedPreview'}}},
  ],
}
