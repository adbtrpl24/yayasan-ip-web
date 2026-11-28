import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Icon = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  return (
    /* eslint-disable @next/next/no-img-element */
    <img
      alt="Insan Priangan Foundation"
      width={48}
      height={48}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={clsx('h-8 w-8 object-contain', className)}
      src="/ipficon.svg"
    />
  )
}

export default Icon
