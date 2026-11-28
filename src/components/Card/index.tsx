'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React, { Fragment } from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'

export type CardPostData = Pick<Post, 'slug' | 'categories' | 'meta' | 'title'> & {
  publishedAt?: string | null
}

export const Card: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: CardPostData
  relationTo?: 'posts' | 'berita'
  showCategories?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc, relationTo = 'posts', showCategories, title: titleFromProps } = props

  const { slug, categories, meta, title, publishedAt } = doc || {}
  const { description, image: metaImage } = meta || {}

  const hasCategories = categories && Array.isArray(categories) && categories.length > 0
  const titleToUse = titleFromProps || title
  const sanitizedDescription = description?.replace(/\s/g, ' ') // replace non-breaking space with white space
  const href = relationTo === 'posts' || relationTo === 'berita' ? `/berita/${slug}` : `/${relationTo}/${slug}`

  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null

  return (
    <article
      className={cn(
        'group border border-border rounded-xl overflow-hidden bg-card hover:cursor-pointer hover:border-primary/40 hover:shadow-md transition-all flex flex-col h-full',
        className,
      )}
      ref={card.ref}
    >
      <div className="relative w-full aspect-[16/10] bg-muted overflow-hidden">
        {metaImage && typeof metaImage !== 'string' ? (
          <Media
            resource={metaImage}
            size="33vw"
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted/60 text-muted-foreground text-xs font-medium">
            Insan Priangan
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          {showCategories && hasCategories ? (
            <div className="flex flex-wrap gap-1.5">
              {categories?.map((category, index) => {
                if (typeof category === 'object' && category !== null) {
                  const { title: titleFromCategory } = category
                  const categoryTitle = titleFromCategory || 'Kategori'
                  return (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20"
                    >
                      {categoryTitle}
                    </span>
                  )
                }
                return null
              })}
            </div>
          ) : (
            <div />
          )}
          {formattedDate && (
            <time dateTime={publishedAt!} className="text-xs text-muted-foreground font-medium whitespace-nowrap">
              {formattedDate}
            </time>
          )}
        </div>
        {titleToUse && (
          <h3 className="text-lg font-bold leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors">
            <Link className="not-prose" href={href} ref={link.ref}>
              {titleToUse}
            </Link>
          </h3>
        )}
        {sanitizedDescription && (
          <p className="mt-2 text-sm text-muted-foreground line-clamp-3 leading-relaxed flex-grow">
            {sanitizedDescription}
          </p>
        )}
      </div>
    </article>
  )
}
