import React from 'react'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export type SimpleHeroProps = {
  richText?: any
  media?: any
  links?: any
}

export const SimpleHero: React.FC<SimpleHeroProps> = (props) => {
  const { richText, media, links } = props || {}
  const hasContent = Boolean(richText || media)

  if (!hasContent) return null

  return (
    <div className="container mt-16 mb-8">
      {richText && (
        <div className="max-w-[48rem]">
          <RichText data={richText} enableGutter={false} />
        </div>
      )}

      {Array.isArray(links) && links.length > 0 && (
        <ul className="flex gap-4 mt-4">
          {links.map(({ link }, i) => (
            <li key={i}>
              <CMSLink {...link} />
            </li>
          ))}
        </ul>
      )}

      {media && typeof media === 'object' && (
        <div className="mt-8">
          <Media
            className="-mx-4 md:-mx-8 2xl:-mx-16"
            imgClassName="w-full"
            priority
            resource={media}
          />
          {media?.caption && (
            <div className="mt-3">
              <RichText data={media.caption} enableGutter={false} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
