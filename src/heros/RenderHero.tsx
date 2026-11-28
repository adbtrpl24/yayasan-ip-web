import React from 'react'

import { SimpleHero, type SimpleHeroProps } from '@/heros/SimpleHero'

export const RenderHero: React.FC<SimpleHeroProps | null | undefined> = (props) => {
  if (!props) return null
  const { richText, media } = props

  // Jika tidak ada konten hero apapun, tidak render
  if (!richText && !media) return null

  return <SimpleHero {...props} />
}
