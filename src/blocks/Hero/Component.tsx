import React from 'react'
import type { Page } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'

type HeroBlockProps = {
  blockType?: 'heroBlock'
  layoutStyle?: 'background' | 'split' | 'center' | null
  splitPosition?: 'right' | 'left' | null
  textPosition?: 'left' | 'center' | 'right' | null
  textColorTheme?: 'light' | 'dark' | null
  richText?: any
  media?: any
  links?: any
}

export const HeroBlockComponent: React.FC<HeroBlockProps> = (props) => {
  const {
    layoutStyle = 'background',
    splitPosition = 'right',
    textPosition = 'left',
    textColorTheme = 'light',
    richText,
    media,
    links,
  } = props || {}

  const hasContent = Boolean(richText || media)
  if (!hasContent) return null

  // ── 1. VARIANT: FOTO BACKGROUND PENUH DENGAN OVERLAY ────────────────────────
  if (layoutStyle === 'background') {
    const isDarkBg = textColorTheme !== 'dark'

    return (
      <div className="relative w-full overflow-hidden bg-muted m-0 p-0 rounded-none shadow-none">
        {media && typeof media === 'object' && (
          <div className="absolute inset-0 z-0">
            <Media
              resource={media}
              className="w-full h-full"
              imgClassName="w-full h-full object-cover"
              priority
            />
            {/* Overlay gelap atau terang */}
            <div
              className={cn(
                'absolute inset-0 transition-opacity',
                isDarkBg
                  ? 'bg-black/65 backdrop-blur-xs'
                  : 'bg-background/80 backdrop-blur-xs',
              )}
            />
          </div>
        )}

        <div
          className={cn(
            'relative z-10 container py-24 md:py-36 lg:py-44 flex flex-col',
            textPosition === 'center'
              ? 'items-center text-center'
              : textPosition === 'right'
                ? 'items-end text-right'
                : 'items-start text-left',
            isDarkBg
              ? 'text-white [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white [&_h4]:text-white [&_p]:text-gray-100'
              : 'text-foreground',
          )}
        >
          {richText && (
            <div className="max-w-[50rem]">
              <RichText data={richText} enableGutter={false} />
            </div>
          )}

          {Array.isArray(links) && links.length > 0 && (
            <ul
              className={cn(
                'flex flex-wrap gap-4 mt-8',
                textPosition === 'center'
                  ? 'justify-center'
                  : textPosition === 'right'
                    ? 'justify-end'
                    : 'justify-start',
              )}
            >
              {links.map(({ link }, i) => {
                const isOutline = link?.appearance === 'outline'

                return (
                  <li key={i}>
                    <CMSLink
                      {...link}
                      className={cn(
                        isDarkBg && isOutline &&
                          'border-white/50 bg-white/10 text-white hover:bg-white hover:text-neutral-900 hover:border-white backdrop-blur-xs shadow-sm transition-all duration-200',
                        isDarkBg && !isOutline && 'shadow-md',
                      )}
                    />
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    )
  }

  // ── 2. VARIANT: SPLIT 2 KOLOM (TEKS & FOTO BERDAMPINGAN) ───────────────────
  if (layoutStyle === 'split') {
    return (
      <div className="container my-12 md:my-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 lg:gap-16 items-center">
          {/* Kolom Teks — min-w-0 & w-full mencegah overflow flex/grid child */}
          <div
            className={cn(
              'flex flex-col min-w-0 w-full',
              splitPosition === 'left' ? 'md:order-2' : 'md:order-1',
              textPosition === 'center'
                ? 'items-center text-center'
                : textPosition === 'right'
                  ? 'items-end text-right'
                  : 'items-start text-left',
            )}
          >
            {richText && (
              <div className="w-full max-w-[42rem] break-words [overflow-wrap:anywhere]">
                <RichText data={richText} enableGutter={false} />
              </div>
            )}

            {Array.isArray(links) && links.length > 0 && (
              <ul
                className={cn(
                  'flex flex-wrap gap-4 mt-6 w-full',
                  textPosition === 'center' ? 'justify-center' : textPosition === 'right' ? 'justify-end' : 'justify-start',
                )}
              >
                {links.map(({ link }, i) => (
                  <li key={i}>
                    <CMSLink {...link} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Kolom Media Gambar — min-w-0 mencegah gambar desak kolom teks */}
          {media && typeof media === 'object' && (
            <div
              className={cn(
                'overflow-hidden rounded-2xl shadow-xl min-w-0',
                splitPosition === 'left' ? 'md:order-1' : 'md:order-2',
              )}
            >
              <Media
                resource={media}
                imgClassName="w-full h-auto object-cover max-h-[500px]"
                priority
              />
              {media?.caption && (
                <div className="p-3 text-sm text-muted-foreground bg-muted/40">
                  <RichText data={media.caption} enableGutter={false} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }

  // ── 3. VARIANT: MINIMALIS TENGAH (CENTER) ──────────────────────────────────
  return (
    <div className="container mt-12 mb-16 text-center">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        {richText && <RichText data={richText} enableGutter={false} />}

        {Array.isArray(links) && links.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-4 mt-6">
            {links.map(({ link }, i) => (
              <li key={i}>
                <CMSLink {...link} />
              </li>
            ))}
          </ul>
        )}
      </div>

      {media && typeof media === 'object' && (
        <div className="mt-10 max-w-5xl mx-auto overflow-hidden rounded-2xl shadow-xl">
          <Media
            resource={media}
            imgClassName="w-full h-auto object-cover max-h-[550px]"
            priority
          />
          {media?.caption && (
            <div className="p-3 text-sm text-muted-foreground bg-muted/40">
              <RichText data={media.caption} enableGutter={false} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
