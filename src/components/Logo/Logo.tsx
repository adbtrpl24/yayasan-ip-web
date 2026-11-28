import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  return (
    /* eslint-disable @next/next/no-img-element */
    <img
      alt="Insan Priangan Foundation"
      width={162}
      height={135}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={clsx('h-10 md:h-12 w-auto object-contain', className)}
      src="/ipficon.svg"
    />
  )
}

export default Logo
