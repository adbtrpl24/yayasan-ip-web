import { PreviewSearchParams } from '@/app/(frontend)/next/preview/route'
import { CollectionSlug } from 'payload'

const collectionPrefixMap: Partial<Record<CollectionSlug, string>> = {
  posts: '/berita',
  pages: '',
}

type Props = {
  collection: keyof typeof collectionPrefixMap
  slug: string
}

export const generatePreviewPath = ({ collection, slug }: Props) => {
  if (slug === undefined || slug === null) {
    return null
  }

  const prefix = collectionPrefixMap[collection] ?? ''
  // Biarkan URLSearchParams yang handle encoding, jangan double-encode slug
  const path = collection === 'pages' && slug === 'home' ? '/' : `${prefix}/${slug}`

  const encodedParams = new URLSearchParams({
    path,
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  const url = `/next/preview?${encodedParams.toString()}`

  return url
}
