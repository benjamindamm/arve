import type {CollectionConfig} from 'payload'
import {administrators} from '../access/permissions'

/** A deleted reference system must stay deleted across restarts. Only an explicit restore removes the marker. */
export const SeedTombstones: CollectionConfig = {
  slug: 'seed-tombstones',
  labels: {singular: 'Seed-Löschmarke', plural: 'Seed-Löschmarken'},
  admin: {useAsTitle: 'systemSlug', defaultColumns: ['systemSlug', 'systemName', 'deletedAt', 'deletedBy']},
  access: {read: administrators, create: () => false, update: () => false, delete: () => false},
  fields: [
    {name: 'systemSlug', label: 'Systemkennung', type: 'text', required: true, unique: true, index: true},
    {name: 'systemName', label: 'Name beim Löschen', type: 'text'},
    {name: 'deletedAt', label: 'Gelöscht am', type: 'date', required: true},
    {name: 'deletedBy', label: 'Gelöscht von', type: 'text'},
    {name: 'counts', label: 'Entfernte Objekte', type: 'json', admin: {readOnly: true}},
  ],
}
