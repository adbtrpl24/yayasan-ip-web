import type { ButtonProps } from '@/components/ui/button'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/utilities/ui'
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'
import Link from 'next/link'
import * as React from 'react'

const Pagination = ({ className, ...props }: React.ComponentProps<'nav'>) => (
  <nav
    aria-label="pagination"
    className={cn('mx-auto flex w-full justify-center', className)}
    role="navigation"
    {...props}
  />
)

const PaginationContent: React.FC<
  { ref?: React.Ref<HTMLUListElement> } & React.HTMLAttributes<HTMLUListElement>
> = ({ className, ref, ...props }) => (
  <ul className={cn('flex flex-row items-center gap-1', className)} ref={ref} {...props} />
)

const PaginationItem: React.FC<
  { ref?: React.Ref<HTMLLIElement> } & React.HTMLAttributes<HTMLLIElement>
> = ({ className, ref, ...props }) => <li className={cn('', className)} ref={ref} {...props} />

type PaginationLinkProps = {
  isActive?: boolean
  href?: string
  disabled?: boolean
} & Pick<ButtonProps, 'size'> &
  React.HTMLAttributes<HTMLElement>

const PaginationLink = ({
  className,
  isActive,
  size = 'icon',
  href,
  disabled,
  children,
  onClick,
  ...props
}: PaginationLinkProps) => {
  const commonClasses = cn(
    buttonVariants({
      size,
      variant: isActive ? 'outline' : 'ghost',
    }),
    disabled && 'pointer-events-none opacity-50',
    className,
  )

  if (href && !disabled) {
    return (
      <Link
        href={href}
        aria-current={isActive ? 'page' : undefined}
        className={commonClasses}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        {...props}
      >
        {children}
      </Link>
    )
  }

  return (
    <button
      type="button"
      disabled={disabled}
      aria-current={isActive ? 'page' : undefined}
      className={commonClasses}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
      {...props}
    >
      {children}
    </button>
  )
}

const PaginationPrevious = ({
  className,
  children,
  ...props
}: PaginationLinkProps) => (
  <PaginationLink
    aria-label="Halaman sebelumnya"
    className={cn('gap-1 pl-2.5', className)}
    size="default"
    {...props}
  >
    <ChevronLeft className="h-4 w-4" />
    <span>{children || 'Sebelumnya'}</span>
  </PaginationLink>
)

const PaginationNext = ({
  className,
  children,
  ...props
}: PaginationLinkProps) => (
  <PaginationLink
    aria-label="Halaman selanjutnya"
    className={cn('gap-1 pr-2.5', className)}
    size="default"
    {...props}
  >
    <span>{children || 'Selanjutnya'}</span>
    <ChevronRight className="h-4 w-4" />
  </PaginationLink>
)

const PaginationEllipsis = ({ className, ...props }: React.ComponentProps<'span'>) => (
  <span
    aria-hidden
    className={cn('flex h-9 w-9 items-center justify-center', className)}
    {...props}
  >
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More pages</span>
  </span>
)

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
