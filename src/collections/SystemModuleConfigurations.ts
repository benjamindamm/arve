import type {Access, CollectionConfig} from 'payload'
import {revisionField,capturePublicationIntent, enforcePublication, publicationField, recordPublicationEvent} from '../access/publication'
import {hasSystemRole, isAdministrator, pageRead, scope} from '../access/permissions'
import {restoreDraftEndpoint} from '../access/restore-draft'
import {editorialStates} from '../docs/editorial'
import {validateModuleConfiguration} from '../modules/configuration'

const read: Access = ({req}) => pageRead(req.user)
const create: Access = ({req, data}) => (data?.designSystem ? hasSystemRole(req.user, data.designSystem, 'publisher') : isAdministrator(req.user))
const update: Access = ({req}) => scope(req.user, 'designSystem', 'publisher')
const remove: Access = () => false
const readVersions: Access = ({req}) => scope(req.user, 'version.designSystem', 'author')

export const SystemModuleConfigurations: CollectionConfig = {
  slug: 'system-module-configurations',
  labels: {singular: 'Modulkonfiguration', plural: 'Modulkonfigurationen'},
  admin: {useAsTitle: 'designSystem', defaultColumns: ['designSystem', 'editorialStatus', '_status', 'updatedAt']},
  endpoints: [restoreDraftEndpoint('system-module-configurations')],
  versions: {drafts: true, maxPerDoc: 0},
  access: {read, create, update, delete: remove, readVersions},
  hooks: {
    beforeOperation: [capturePublicationIntent],
    beforeChange: [enforcePublication, validateModuleConfiguration],
    afterChange: [recordPublicationEvent],
  },
  fields: [
    revisionField,
    publicationField,
    {name: 'designSystem', label: 'Design-System', type: 'relationship', relationTo: 'design-systems', required: true, unique: true, index: true},
    {name: 'modules', label: 'Modulbindungen', type: 'array', labels: {singular: 'Modulbindung', plural: 'Modulbindungen'}, fields: [
      {name: 'moduleId', label: 'Modul-ID', type: 'text', required: true},
      {name: 'moduleVersion', label: 'Version', type: 'text', required: true},
      {name: 'moduleApiVersion', label: 'Modul-API', type: 'number', required: true},
      {name: 'enabled', label: 'Aktiviert', type: 'checkbox', defaultValue: false},
    ]},
    {name: 'editorialStatus', label: 'Redaktioneller Stand', type: 'select', defaultValue: 'draft', options: editorialStates.map(({value, label}) => ({value, label})), admin: {position: 'sidebar', components: {Field: '/src/admin/editorial-status-field#EditorialStatusField'}, description: 'Nur Herausgeber bearbeiten die Modulauswahl. Änderungen zuerst als Entwurf speichern, prüfen und veröffentlichen.'}},
    {name: 'editorialNote', label: 'Klärungsbedarf / Prüfumfang', type: 'textarea', maxLength: 2000, validate: (value: unknown, {siblingData}: any) => siblingData?.editorialStatus === 'clarify' && !(typeof value === 'string' && value.trim()) ? 'Was ist zu klären? Bitte eine kurze Notiz ergänzen.' : true, admin: {position: 'sidebar'}},
  ],
}
