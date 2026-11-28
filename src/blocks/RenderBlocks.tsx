import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { CardInfoBlockComponent } from '@/blocks/CardInfo/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FAQBlockComponent } from '@/blocks/FAQ/Component'
import { HeroBlockComponent } from '@/blocks/Hero/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'

const blockComponents = {
  archive: ArchiveBlock,
  cardInfo: CardInfoBlockComponent,
  content: ContentBlock,
  cta: CallToActionBlock,
  faq: FAQBlockComponent,
  heroBlock: HeroBlockComponent,
  mediaBlock: MediaBlock,
}

export const RenderBlocks: React.FC<{
  blocks?: NonNullable<Page['layout']>[number][] | null
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType as keyof typeof blockComponents]

            if (Block) {
              const isHero = blockType === 'heroBlock'
              const isBgHero = isHero && (block as any)?.layoutStyle === 'background'

              let marginClass = 'my-16'
              if (isHero) {
                if (index === 0) {
                  marginClass = isBgHero ? 'm-0 mb-12 md:mb-16' : 'mb-12'
                } else {
                  marginClass = isBgHero ? 'mt-16 mb-12 md:mb-16' : 'my-12'
                }
              }

              return (
                <div className={marginClass} key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
