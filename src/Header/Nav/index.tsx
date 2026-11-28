'use client'

import React, { useState, useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { SearchIcon, ChevronDown, ExternalLink, HeartHandshake } from 'lucide-react'
import type { Header as HeaderType } from '@/payload-types'
import { MobileNav } from './MobileNav'
import { cn } from '@/utilities/ui'

type NavItem = NonNullable<HeaderType['navItems']>[number]

export function getNavHref(link?: NavItem['link']): string {
  if (!link) return '#'
  if (link.type === 'custom') {
    return link.url || '#'
  }
  if (link.type === 'reference' && link.reference) {
    const { relationTo, value } = link.reference
    if (typeof value === 'object' && value && 'slug' in value) {
      const slug = value.slug
      if (relationTo === 'pages') {
        return slug === 'home' ? '/' : `/${slug}`
      }
      if (relationTo === 'posts') {
        return `/berita/${slug}`
      }
      return `/${relationTo}/${slug}`
    }
  }
  return link.url || '#'
}

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []
  const pathname = usePathname()

  return (
    <>
      {/* Desktop Navigation (>= md) */}
      <nav className="hidden md:flex gap-1.5 items-center">
        {navItems.map((item, i) => {
          if (item.hasSubmenu && item.childrenLinks && item.childrenLinks.length > 0) {
            return <DropdownNavItem key={i} item={item} />
          }

          const href = getNavHref(item.link)
          const isExternal = Boolean(item.link?.newTab || href.startsWith('http'))
          const isActive =
            !isExternal &&
            (href === '/'
              ? pathname === '/'
              : pathname === href || (href !== '/' && pathname.startsWith(href + '/')))

          if (isExternal) {
            return (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors font-medium text-sm md:text-base px-3 py-2 rounded-lg no-underline"
              >
                {item.link?.label}
              </a>
            )
          }

          return (
            <Link
              key={i}
              href={href}
              className={cn(
                'transition-all duration-150 font-medium text-sm md:text-base px-3 py-2 rounded-lg select-none no-underline',
                isActive
                  ? 'text-primary font-semibold bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/70',
              )}
            >
              {item.link?.label}
            </Link>
          )
        })}

        {/* Search Icon Link */}
        <Link
          href="/search"
          aria-label="Pencarian"
          className={cn(
            'p-2 rounded-lg transition-colors ml-1',
            pathname === '/search'
              ? 'text-primary bg-primary/10'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/70',
          )}
        >
          <SearchIcon className="w-5 h-5" />
        </Link>

        {/* CTA Donasi Button */}
        <Link
          href="/donasi"
          className={cn(
            'inline-flex items-center gap-1.5 ml-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 shadow-xs no-underline',
            pathname === '/donasi'
              ? 'bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2 ring-offset-background'
              : 'bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02]',
          )}
        >
          <HeartHandshake className="w-4 h-4" />
          <span>Donasi</span>
        </Link>
      </nav>

      {/* Mobile Navigation (< md) */}
      <div className="flex md:hidden items-center gap-1.5">
        <Link
          href="/search"
          aria-label="Pencarian"
          className={cn(
            'p-2 rounded-lg transition-colors',
            pathname === '/search'
              ? 'text-primary bg-primary/10'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/70',
          )}
        >
          <SearchIcon className="w-5 h-5" />
        </Link>
        <MobileNav data={data} />
      </div>
    </>
  )
}

function DropdownNavItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  // Close on Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  // Determine if any child URL matches current pathname
  const isChildActive = Boolean(
    item.childrenLinks?.some((child) => {
      if (!child.url || child.url.startsWith('http')) return false
      return pathname === child.url || (child.url !== '/' && pathname.startsWith(child.url + '/'))
    }),
  )

  return (
    <div
      ref={ref}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex items-center gap-1.5 font-medium text-sm md:text-base px-3 py-2 rounded-lg cursor-pointer select-none transition-colors no-underline',
          isChildActive
            ? 'text-primary font-semibold bg-primary/10'
            : open
              ? 'text-foreground bg-muted/80'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/70',
        )}
      >
        <span>{item.link?.label}</span>
        <ChevronDown
          className={cn('w-4 h-4 transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      {/* Hitbox bridge: top-full with pt-2 ensures cursor stays inside ref boundary */}
      {open && (
        <div className="absolute top-full left-0 pt-2 min-w-60 z-50 animate-in fade-in-50 zoom-in-95 duration-150">
          {/* Transparent bridge extending 8px above the menu to eliminate any gap */}
          <div className="absolute -top-2 left-0 right-0 h-4 bg-transparent" />
          <div className="bg-popover/95 backdrop-blur-md border border-border/80 rounded-xl shadow-xl py-1.5 overflow-hidden">
            {item.childrenLinks?.map((child, ci) => {
              const isExternal = Boolean(child.newTab || child.url?.startsWith('http'))
              const isCurrent =
                !isExternal &&
                (pathname === child.url ||
                  (child.url !== '/' && pathname.startsWith(child.url + '/')))

              if (isExternal) {
                return (
                  <a
                    key={ci}
                    href={child.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors mx-1 rounded-lg no-underline font-medium"
                  >
                    <span>{child.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  </a>
                )
              }

              return (
                <Link
                  key={ci}
                  href={child.url}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex items-center justify-between gap-2 px-3.5 py-2.5 text-sm transition-colors mx-1 rounded-lg no-underline',
                    isCurrent
                      ? 'text-primary font-semibold bg-primary/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/80 font-medium',
                  )}
                >
                  <span>{child.label}</span>
                  {isCurrent && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
