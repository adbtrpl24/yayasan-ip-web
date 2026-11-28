import { s3Storage } from '@payloadcms/storage-s3'
import type { Plugin } from 'payload'

/**
 * Supabase Storage (S3-compatible) for the `media` collection.
 *
 * Vercel's filesystem is ephemeral, so uploads cannot live in `public/media`
 * in production. The plugin is only enabled when the S3 credentials are set,
 * which keeps local development (and `pnpm seed`) writing to `public/media`.
 *
 * Supabase S3 credentials: Dashboard → Storage → S3 Connection.
 *   S3_ENDPOINT          https://<project-ref>.supabase.co/storage/v1/s3
 *   S3_REGION            region shown next to the S3 endpoint
 *   S3_BUCKET            bucket name (must exist and be public)
 *   S3_ACCESS_KEY_ID     access key id
 *   S3_SECRET_ACCESS_KEY secret access key
 */
const bucket = process.env.S3_BUCKET
const enabled = Boolean(
  bucket && process.env.S3_ENDPOINT && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY,
)

export const storagePlugins: Plugin[] = enabled
  ? [
      s3Storage({
        enabled: true,
        collections: {
          // The bucket is public, so serve files straight from Supabase by URL
          // instead of proxying every request through Payload access control.
          media: { disablePayloadAccessControl: true },
        },
        bucket: bucket as string,
        config: {
          // Supabase requires path-style addressing.
          forcePathStyle: true,
          region: process.env.S3_REGION || 'auto',
          endpoint: process.env.S3_ENDPOINT,
          credentials: {
            accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
            secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
          },
        },
      }),
    ]
  : []
