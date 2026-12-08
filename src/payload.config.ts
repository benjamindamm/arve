import {de} from '@payloadcms/translations/languages/de'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { resolve } from 'node:path'
import { DesignSystems } from './collections/DesignSystems'
import { Pages } from './collections/Pages'
import { Implementations } from './collections/Implementations'
import { Users } from './collections/Users'
import { PublicationEvents } from './collections/PublicationEvents'
import {uiContractsPlugin} from './contracts/payload/plugin'
import { Media } from './collections/Media'

export default buildConfig({
  admin: { user: 'users',components:{beforeDashboard:['/src/admin/author-dashboard#AuthorDashboard'],beforeNavLinks:['/src/admin/page-tree-links#PageTreeNavLink'],views:{handbook:{Component:'/src/admin/page-tree-view#PageTreeView',path:'/handbook'}}} },
  i18n: {supportedLanguages:{de},fallbackLanguage:'de'},
  plugins:[uiContractsPlugin()],
  collections: [
    Users,
    PublicationEvents,
    DesignSystems,
    Pages,
    Implementations,
    Media,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({
    push: false,
    pool: { connectionString: process.env.DATABASE_URI },
  }),
  typescript: {
    outputFile: resolve('src/payload-types.ts'),
  },
})
