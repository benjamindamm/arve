import { ReviewMessages } from './collections/ReviewMessages'
import {de} from '@payloadcms/translations/languages/de'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { resolve } from 'node:path'
import { DesignSystems } from './collections/DesignSystems'
import { SystemModuleConfigurations } from './collections/SystemModuleConfigurations'
import { ExtensionOriginBlocks } from './collections/ExtensionOriginBlocks'
import { ExtensionOrigins } from './collections/ExtensionOrigins'
import { profileApplyEndpoint, profileOptionsEndpoint, profilePreviewEndpoint } from './admin/profile-endpoints'
import { extensionEmbedResolveEndpoint, extensionPackageOptionsEndpoint, extensionPackageResolveEndpoint } from './modules/extension-endpoints'
import { Pages } from './collections/Pages'
import { Implementations } from './collections/Implementations'
import { Users } from './collections/Users'
import { PublicationEvents } from './collections/PublicationEvents'
import {uiContractsPlugin} from './contracts/payload/plugin'
import { Media } from './collections/Media'
import { SeedTombstones } from './collections/SeedTombstones'
import { CatalogueCategories } from './collections/CatalogueCategories'
import { AuthoringSkills } from './collections/AuthoringSkills'

export default buildConfig({
  admin: { user: 'users',components:{beforeDashboard:['/src/admin/author-dashboard#AuthorDashboard'],beforeNavLinks:['/src/admin/page-tree-links#PageTreeNavLink'],views:{handbook:{Component:'/src/admin/page-tree-view#PageTreeView',path:'/handbook'}}} },
  i18n: {supportedLanguages:{de},fallbackLanguage:'de'},
  plugins:[uiContractsPlugin()],
  collections: [
    Users,
    PublicationEvents,
    ReviewMessages,
    DesignSystems,
    SystemModuleConfigurations,
    ExtensionOriginBlocks,
    ExtensionOrigins,
    Pages,
    Implementations,
    Media,
    SeedTombstones,
    CatalogueCategories,
    AuthoringSkills,
  ],
  editor: lexicalEditor(),
  endpoints: [profileOptionsEndpoint, profilePreviewEndpoint, profileApplyEndpoint, extensionPackageOptionsEndpoint, extensionPackageResolveEndpoint, extensionEmbedResolveEndpoint],
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({
    push: false,
    pool: { connectionString: process.env.DATABASE_URI },
  }),
  typescript: {
    outputFile: resolve('src/payload-types.ts'),
  },
})
