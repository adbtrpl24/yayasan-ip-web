import type { NextConfig } from 'next'

export const redirects: NextConfig['redirects'] = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  const postsRedirect = {
    source: '/posts',
    destination: '/berita',
    permanent: true,
  }

  const postsSlugRedirect = {
    source: '/posts/:slug*',
    destination: '/berita/:slug*',
    permanent: true,
  }

  return [internetExplorerRedirect, postsRedirect, postsSlugRedirect]
}
