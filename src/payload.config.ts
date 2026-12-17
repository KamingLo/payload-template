import { Settings } from './globals/config'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Blogs } from './collections/Blogs'
import { NavbarLiquid } from './collections/components/global/NavbarLiquid'
import { FooterGlobal } from './collections/components/global/FooterGlobal'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const iconUrl = 'http://localhost:3000/api/media/file/Logo-light.png'
const openGraphUrl = 'http://localhost:3000/api/media/file/Logo-light-text-1.png'

const mediaStorageMode = (process.env.MEDIA_STORAGE || 'local').toLowerCase()
const isCloudflareStorage = mediaStorageMode === 'cloudflare' || mediaStorageMode === 'r2'
const r2PublicUrl = process.env.R2_PUBLIC_URL?.replace(/\/$/, '')

export default buildConfig({
  admin: {
    components: {
      graphics: {
        Logo: '/graphics/Logo/index.tsx#Logos',
        Icon: '/graphics/Icon/index.tsx#Icons',
      },
    },
    meta: {
      title: 'Admin Panel',
      titleSuffix: '- Kaming',
      openGraph: {
        description: 'CMS White Labeled by Kaming',
        siteName: 'Kaming CMS',
        images: [
          {
            url: openGraphUrl,
          },
        ],
      },
      icons: [
        {
          fetchPriority: 'high',
          sizes: '32x32',
          type: 'image/png',
          rel: 'icon',
          url: iconUrl,
        },
      ],
    },
    livePreview: {
      url: 'http://localhost:3000',
      collections: ['pages'],
    },
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Pages, Blogs, NavbarLiquid, FooterGlobal],
  globals: [Settings],

  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
  sharp,
  plugins: [
    ...(isCloudflareStorage
      ? [
          s3Storage({
            collections: {
              media: r2PublicUrl
                ? {
                    disablePayloadAccessControl: true,
                    generateFileURL: ({ filename }) => `${r2PublicUrl}/${filename}`,
                  }
                : true,
            },
            bucket: process.env.R2_BUCKET || '',
            config: {
              credentials: {
                accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
                secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
              },
              region: process.env.R2_REGION || 'auto',
              endpoint: process.env.R2_ENDPOINT || '',
              forcePathStyle: true,
            },
          }),
        ]
      : []),
  ],
})
