import type {CollectionConfig} from 'payload'
import {administrators} from '../access/permissions'

export const CatalogueCategories: CollectionConfig = {
  slug: 'catalogue-categories',
  labels: {singular: 'Katalogkategorie', plural: 'Katalogkategorien'},
  admin: {useAsTitle: 'title', defaultColumns: ['order', 'title', 'key']},
  access: {read: () => true, create: administrators, update: administrators, delete: administrators},
  fields: [
    {name: 'key', label: 'Kennung', type: 'text', required: true, unique: true, index: true},
    {name: 'title', label: 'Titel', type: 'text', required: true},
    {name: 'hint', label: 'Kurzhinweis', type: 'text'},
    {name: 'order', label: 'Reihenfolge', type: 'number', required: true, defaultValue: 0},
  ],
}
