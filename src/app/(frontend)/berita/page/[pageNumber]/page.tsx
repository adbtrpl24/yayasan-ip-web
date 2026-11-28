import type { Metadata } from 'next/types'

import { CollectionArchive } from '@/components/CollectionArchive'
import { PageRange } from '@/components/PageRange'
import { Pagination } from '@/components/Pagination'
import { RenderHero } from '@/heros/RenderHero'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import PageClient from './page.client'
import { HeroBlockComponent } from '@/blocks/Hero/Component'
import { notFound } from 'next/navigation'
import { cn } from '@/utilities/ui'

export const revalidate = 600

const POSTS_PER_PAGE = 6

type Args = {
  params: Promise<{
    pageNumber: string
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { pageNumber } = await paramsPromise
  const payload = await getPayload({ config: configPromise })

  const sanitizedPageNumber = Number(pageNumber)

  if (!Number.isInteger(sanitizedPageNumber) || sanitizedPageNumber < 1) notFound()

  const [beritaPage, posts] = await Promise.all([
    payload
      .find({
        collection: 'pages',
        limit: 1,
        pagination: false,
        where: {
          slug: {
            equals: 'berita',
          },
        },
      })
      .then((res) => res.docs?.[0] || null),
    payload.find({
      collection: 'posts',
      depth: 1,
      limit: POSTS_PER_PAGE,
      page: sanitizedPageNumber,
      overrideAccess: false,
      sort: '-publishedAt',
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        title: true,
        slug: true,
        categories: true,
        meta: true,
        publishedAt: true,
      },
    }),
  ])

  const { layout } = (beritaPage as any) || {}
  const heroBlock = layout?.find((b: any) => b.blockType === 'heroBlock')
  const legacyHero = (beritaPage as any)?.hero
  const hasLegacyHero = Boolean(legacyHero && (legacyHero.richText || legacyHero.media))
  const isBgHero = heroBlock?.layoutStyle === 'background'

  return (
    <article className={cn('pb-24', isBgHero ? 'pt-0' : 'pt-20')}>
      <PageClient />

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
              {beritaPage?.title || 'Berita & Informasi'}
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Kabar kegiatan akademik, program beasiswa, dan aksi kemanusiaan Yayasan Insan Priangan (Halaman {sanitizedPageNumber}).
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
            {posts?.page && posts?.totalPages > 1 && (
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
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { pageNumber } = await paramsPromise
  return {
    title: `Insan Priangan Foundation | Berita Halaman ${pageNumber || ''}`,
    description: `Halaman ${pageNumber} kumpulan berita dan artikel Insan Priangan Foundation.`,
  }
}

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const { totalDocs } = await payload.count({
    collection: 'posts',
    overrideAccess: false,
    where: {
      _status: {
        equals: 'published',
      },
    },
  })

  const totalPages = Math.ceil(totalDocs / POSTS_PER_PAGE)

  const pages: { pageNumber: string }[] = []

  for (let i = 1; i <= Math.max(totalPages, 1); i++) {
    pages.push({ pageNumber: String(i) })
  }

  return pages
}
