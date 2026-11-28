import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Post } from '../../../payload-types'

export const revalidatePost: CollectionAfterChangeHook<Post> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = `/berita/${doc.slug}`

      payload.logger.info(`Revalidating post at path: ${path}`)

      try {
        revalidatePath(path)
        revalidatePath('/berita')
        revalidateTag('posts-sitemap', { expire: 0 })
      } catch (err) {
        payload.logger.warn({ err }, `Error revalidating post at path ${path}`)
      }
    }

    // If the post was previously published, we need to revalidate the old path
    if (previousDoc._status === 'published' && doc._status !== 'published') {
      const oldPath = `/berita/${previousDoc.slug}`

      payload.logger.info(`Revalidating old post at path: ${oldPath}`)

      try {
        revalidatePath(oldPath)
        revalidatePath('/berita')
        revalidateTag('posts-sitemap', { expire: 0 })
      } catch (err) {
        payload.logger.warn({ err }, `Error revalidating old post at path ${oldPath}`)
      }
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Post> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    const path = `/berita/${doc?.slug}`

    try {
      revalidatePath(path)
      revalidatePath('/berita')
      revalidateTag('posts-sitemap', { expire: 0 })
    } catch (err) {
      // ignore outside request context
    }
  }

  return doc
}
