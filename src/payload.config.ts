import { postgresAdapter } from '@payloadcms/db-postgres'
import sharp from 'sharp'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { Categories } from './collections/Categories'
import { FormDonation } from './collections/FormDonation'
import { DonationTransactions } from './collections/DonationTransactions'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Users } from './collections/Users'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { plugins } from './plugins'
import { storagePlugins } from './plugins/storage'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * TLS to Supabase.
 *
 * The pooler serves a certificate from Supabase's own CA, which Node does not
 * trust (`self-signed certificate in certificate chain`), so the connection is
 * encrypted but the server certificate is not verified. node-postgres also
 * treats `?sslmode=require` as verify-full and the URL's sslmode overrides the
 * `ssl` option, so TLS params are stripped from the URL and set here instead.
 *
 * To restore verification, put Supabase's root certificate in a file, read it
 * and pass `ssl: { ca, rejectUnauthorized: true }`.
 */
const sslConfig = { rejectUnauthorized: false }
const migrating = process.env.PAYLOAD_MIGRATING === 'true'

/**
 * Pool size per process. Never 1: Payload's migrator opens a transaction and
 * then needs a second connection, so a pool of one deadlocks silently (it
 * hangs right after "Reading migration files" with no error and no SQL ever
 * reaching Postgres). Hence the floor of 5, even if the env var says 1.
 * `pnpm migrate` sets PAYLOAD_MIGRATING=true and gets a larger pool, because
 * it runs from the build container rather than under concurrent requests.
 */
const configuredPool = Number.parseInt(process.env.DATABASE_POOL_MAX ?? '', 10)
const runtimePoolMax = Number.isFinite(configuredPool) && configuredPool > 0 ? Math.max(configuredPool, 5) : 5
const poolMax = migrating ? Math.max(runtimePoolMax, 10) : runtimePoolMax

const databaseUrl = (() => {
  // Migrations cannot run through the transaction pooler (session-level locks),
  // so `payload migrate` prefers DATABASE_URL_MIGRATE (session / direct
  // connection, port 5432). Runtime traffic keeps using DATABASE_URL.
  const url =
    (migrating && process.env.DATABASE_URL_MIGRATE) ||
    process.env.DATABASE_URL ||
    ''

  try {
    const parsed = new URL(url)
    for (const key of ['sslmode', 'sslrootcert', 'sslcert', 'sslkey']) {
      parsed.searchParams.delete(key)
    }
    return parsed.toString()
  } catch {
    return url
  }
})()

export default buildConfig({
  admin: {
    meta: {
      titleSuffix: '- Insan Priangan Foundation',
      icons: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          url: '/ipficon.svg',
        },
      ],
    },
    // Force admin panel to always use light / white theme
    theme: 'light',
    components: {
      // The `BeforeLogin` component renders a message that you see while logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeLogin: ['@/components/BeforeLogin'],
      // The `BeforeDashboard` component renders the 'welcome' block that you see after logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeDashboard: ['@/components/BeforeDashboard'],
      graphics: {
        Logo: '@/components/Logo/Logo',
        Icon: '@/components/Logo/Icon',
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,
  db: postgresAdapter({
    // Supabase Postgres. Use the transaction pooler URL (port 6543) on Vercel,
    // because every serverless instance opens its own pool.
    pool: {
      connectionString: databaseUrl,
      max: poolMax,
      ssl: sslConfig,
    },
    // Dev keeps drizzle push on (see adapter default); production applies
    // the committed migrations through `pnpm payload migrate`.
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  collections: [Pages, Posts, Categories, FormDonation, DonationTransactions, Users, Media],
  cors: [getServerSideURL()].filter(Boolean),
  globals: [Header, Footer],
  plugins: [...plugins, ...storagePlugins],
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true

        const secret = process.env.CRON_SECRET
        if (!secret) return false

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${secret}`
      },
    },
    tasks: [],
  },
})
