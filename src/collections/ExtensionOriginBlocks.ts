import {transactionLock} from '../access/transaction-lock'
import type {CollectionConfig} from 'payload'
import {administrators} from '../access/permissions'

/** Administrative origin block: stops external execution immediately without touching stored content. */
export const ExtensionOriginBlocks: CollectionConfig = {
  slug: 'extension-origin-blocks',
  labels: {singular: 'Gesperrte Origin', plural: 'Gesperrte Origins'},
  admin: {group: 'Erweiterungen', useAsTitle: 'origin', defaultColumns: ['origin', 'reason', 'blockedAt'], description: 'Sperrt eine Beispiel-Origin sofort. Inhalte und Freigaben bleiben erhalten.'},
  access: {read: administrators, create: administrators, update: administrators, delete: administrators},
  hooks: {beforeDelete:[async({req})=>transactionLock(req,198739,1)],beforeChange: [async({data, req, operation}) => {
    await transactionLock(req,198739,1)
    if (operation === 'create' || !data.blockedAt) {
      data.blockedAt = new Date().toISOString()
      data.blockedBy = req.user?.email ?? String(req.user?.id ?? '')
    }
    return data
  }]},
  fields: [
    {name: 'origin', type: 'text', required: true, unique: true, validate: (value: unknown) => {
      try {
        const url = new URL(String(value))
        return (url.protocol === 'https:' && url.origin === String(value)) || 'Exakte HTTPS-Origin erforderlich (ohne Pfad).'
      } catch {
        return 'Gültige HTTPS-Origin erforderlich.'
      }
    }},
    {name: 'reason', type: 'textarea', required: true, maxLength: 500},
    {name: 'blockedBy', type: 'text', admin: {readOnly: true}},
    {name: 'blockedAt', type: 'date', admin: {readOnly: true}},
  ],
}
