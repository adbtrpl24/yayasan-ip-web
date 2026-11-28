import type { Metadata } from 'next/types'

import { CollectionArchive } from '@/components/CollectionArchive'
import { PageRange } from '@/components/PageRange'
import { Pagination } from '@/components/Pagination'
import { RenderHero } from '@/heros/RenderHero'
import { HeroBlockComponent } from '@/blocks/Hero/Component'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { generateMeta } from '@/utilities/generateMeta'
import { cn } from '@/utilities/ui'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import PageClient from './page.client'

export const dynamic = 'force-static'
export const revalidate = 600

const POSTS_PER_PAGE = 6

const queryBeritaPage = cache(async () => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: 'berita',
      },
    },
  })

  return result.docs?.[0] || null
})

export default async function Page() {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const [page, posts] = await Promise.all([
    queryBeritaPage(),
    payload.find({
      collection: 'posts',
      depth: 1,
      limit: POSTS_PER_PAGE,
      overrideAccess: draft,
      draft,
      select: {
        title: true,
        slug: true,
        categories: true,
        meta: true,
        publishedAt: true,
      },
      sort: '-publishedAt',
      where: draft
        ? {}
        : {
            _status: {
              equals: 'published',
            },
          },
    }),
  ])

  const { layout } = (page as any) || {}
  const heroBlock = layout?.find((b: any) => b.blockType === 'heroBlock')
  const otherBlocks = layout?.filter((b: any) => b.blockType !== 'heroBlock') || []
  const legacyHero = (page as any)?.hero
  const hasLegacyHero = Boolean(legacyHero && (legacyHero.richText || legacyHero.media))

  const isBgHero = heroBlock?.layoutStyle === 'background'

  return (
    <article className={cn('pb-24', isBgHero ? 'pt-0' : 'pt-20')}>
      <PageClient />
      {draft && <LivePreviewListener />}

      {heroBlock ? (
        <div className={isBgHero ? 'mb-12' : 'mb-8 md:mb-12'}>
          <HeroBlockComponent {...heroBlock} />
        </div>
      ) : hasLegacyHero ? (
        <div className="mb-12">
          <RenderHero {...legacyHero} />
        </div>
      ) : (
        <div className="container mb-12">
          <div className="prose dark:prose-invert max-w-none">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
              {page?.title || 'Berita & Informasi'}
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Kabar kegiatan akademik, program beasiswa, dan aksi kemanusiaan Yayasan Insan Priangan.
            </p>
          </div>
        </div>
      )}

      {posts.totalDocs > 0 ? (
        <>
          <div className="container mb-8">
            <PageRange
              collection="posts"
              collectionLabels={{ singular: 'Berita', plural: 'Berita' }}
              currentPage={posts.page}
              limit={POSTS_PER_PAGE}
              totalDocs={posts.totalDocs}
            />
          </div>

          <CollectionArchive posts={posts.docs} relationTo="posts" />

          <div className="container mt-8">
            {posts.totalPages > 1 && posts.page && (
              <Pagination basePath="/berita" page={posts.page} totalPages={posts.totalPages} />
            )}
          </div>
        </>
      ) : (
        <div className="container py-12">
          <div className="rounded-xl border border-dashed border-border bg-muted/20 py-16 px-4 text-center">
            <p className="text-xl font-medium text-muted-foreground">Belum ada berita.</p>
          </div>
        </div>
      )}

      {otherBlocks.length > 0 && (
        <div className="mt-16">
          <RenderBlocks blocks={otherBlocks} />
        </div>
      )}
    </article>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await queryBeritaPage()

  if (page) {
    return generateMeta({ doc: page })
  }

  return {
    title: `Insan Priangan Foundation | Berita`,
    description: `Kumpulan berita dan informasi terkini dari Insan Priangan Foundation.`,
  }
}
