import { getServerSideSitemap } from 'next-sitemap'
import { unstable_cache } from 'next/cache'

const getDonationsSitemap = unstable_cache(
  async () => {
    const SITE_URL =
      process.env.NEXT_PUBLIC_SERVER_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      'https://example.com'

    return [
      {
        loc: `${SITE_URL}/donasi`,
        lastmod: new Date().toISOString(),
      },
    ]
  },
  ['donations-sitemap'],
  {
    tags: ['donations-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getDonationsSitemap()
  return getServerSideSitemap(sitemap)
}
