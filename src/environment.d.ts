declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PAYLOAD_SECRET: string
      DATABASE_URL: string
      DATABASE_POOL_MAX?: string
      DATABASE_URL_MIGRATE?: string
      DATABASE_SSL_NO_VERIFY?: string
      DATABASE_CA_CERT?: string
      NEXT_PUBLIC_SERVER_URL: string
      VERCEL_PROJECT_PRODUCTION_URL: string
      NEXT_PUBLIC_SUPABASE_URL?: string
      S3_ENDPOINT?: string
      S3_REGION?: string
      S3_BUCKET?: string
      S3_ACCESS_KEY_ID?: string
      S3_SECRET_ACCESS_KEY?: string
    }
  }
}

// If this file has no import/export statements (i.e. is a script)
// convert it into a module by adding an empty export statement.
export {}
