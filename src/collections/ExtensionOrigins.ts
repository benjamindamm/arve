import {transactionLock} from '../access/transaction-lock'
import {type CollectionConfig} from 'payload'
import {isAdministrator} from '../access/permissions'
import {normalizeOrigin} from '../modules/embed-validation'

/** Admin-managed allowlist for URL-based external embeds. */
export const ExtensionOrigins: CollectionConfig = {
  slug: 'extension-origins',
  labels: {singular: 'Erlaubte Beispiel-Origin', plural: 'Erlaubte Beispiel-Origins'},
  admin: {
    group: 'Erweiterungen',
    useAsTitle: 'origin',
    defaultColumns: ['origin', 'label', 'enabled', 'updatedAt'],
    description: 'Exakte HTTPS-Origins, von denen Autoren externe Beispiele einbetten dürfen. Keine Wildcards, Pfade oder Zugangsdaten.',
  },
  access: {
    read: ({req}) => isAdministrator(req.user),
    create: ({req}) => isAdministrator(req.user),
    update: ({req}) => isAdministrator(req.user),
    delete: ({req}) => isAdministrator(req.user),
  },
  hooks: {
    beforeDelete:[async({req})=>transactionLock(req,198739,1)],
    beforeChange: [async({data, originalDoc,req}) => {
      await transactionLock(req,198739,1)
      const value = data.origin ?? originalDoc?.origin
      data.origin = normalizeOrigin(value)
      return data
    }],
  },
  fields: [
    {name: 'origin', label: 'Origin', type: 'text', required: true, unique: true, index: true, admin: {description: 'Zum Beispiel https://storybook.firma.ch. Nur die Origin, kein Pfad.'}},
    {name: 'label', label: 'Bezeichnung', type: 'text', maxLength: 200},
    {name: 'enabled', label: 'Aktiv', type: 'checkbox', defaultValue: true},
    {name: 'note', label: 'Notiz / Verantwortung', type: 'textarea', maxLength: 2000},
  ],
}
