import { formatDateTime } from '@/utilities/formatDateTime'
import React from 'react'
import Link from 'next/link'
import { ArrowLeft, Calendar, User } from 'lucide-react'
import type { Post } from '@/payload-types'
import { Media } from '@/components/Media'
import { formatAuthors } from '@/utilities/formatAuthors'

function formatIndonesianDate(timestamp?: string | null): string {
  if (!timestamp) return ''
  try {
    const date = new Date(timestamp)
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date)
  } catch {
    return formatDateTime(timestamp)
  }
}

export const PostHero: React.FC<{
  post: Post
}> = ({ post }) => {
  const { categories, heroImage, populatedAuthors, publishedAt, title } = post

  const hasAuthors =
    Boolean(populatedAuthors && populatedAuthors.length > 0 && formatAuthors(populatedAuthors) !== '')
  const authorsString: string =
    (hasAuthors && populatedAuthors ? formatAuthors(populatedAuthors) : '') || ''

  const hasImage = Boolean(heroImage && typeof heroImage !== 'string')

  return (
    <section className="relative isolate flex h-[86svh] max-h-[54rem] min-h-[30rem] w-full flex-col justify-end overflow-hidden bg-primary">
      {/* Hero image sebagai latar penuh layar pertama */}
      {hasImage ? (
        <div className="absolute inset-0 -z-20">
          <Media
            fill
            priority
            resource={heroImage}
            imgClassName="object-cover object-center w-full h-full"
          />
        </div>
      ) : (
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-primary via-primary/95 to-primary/70" />
      )}

      {/* Lapisan gelap agar judul & metadata tetap terbaca */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/20"
      />

      {/* Tombol kembali, mengapung di atas gambar */}
      <div className="container absolute inset-x-0 top-4 z-10">
        <Link
          href="/berita"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-xs font-semibold text-white/90 no-underline backdrop-blur-md transition-colors hover:border-white/40 hover:bg-black/40 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Berita</span>
        </Link>
      </div>

      {/* Kategori, judul, dan metadata di kaki gambar */}
      <div className="container relative z-10 pb-8 sm:pb-12">
        <div className="max-w-[52rem]">
          {categories && categories.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {categories.map((category, index) => {
                if (typeof category === 'object' && category !== null) {
                  const categoryTitle = category.title || 'Berita'
                  return (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-md"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      {categoryTitle}
                    </span>
                  )
                }
                return null
              })}
            </div>
          )}

          <h1 className="text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)] sm:text-4xl md:text-5xl lg:text-[3.35rem]">
            {title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-white/75 sm:text-sm">
            {hasAuthors && (
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-[11px] font-bold uppercase text-white ring-1 ring-white/25 backdrop-blur-md">
                  {authorsString.charAt(0) || <User className="h-4 w-4" />}
                </span>
                <span className="font-semibold text-white/90">{authorsString}</span>
              </div>
            )}

            {publishedAt && (
              <>
                {hasAuthors && (
                  <span aria-hidden className="hidden h-1 w-1 rounded-full bg-white/40 sm:block" />
                )}
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-white/70" />
                  <time className="font-medium text-white/85" dateTime={publishedAt}>
                    {formatIndonesianDate(publishedAt)}
                  </time>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
