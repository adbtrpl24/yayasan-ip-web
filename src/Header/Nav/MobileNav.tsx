'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Menu, X, Search, HeartHandshake, ChevronDown, ExternalLink } from 'lucide-react'
import type { Header as HeaderType } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { getNavHref } from './index'

export const MobileNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState<number | null>(null)
  const pathname = usePathname()
  const navItems = data?.navItems || []

  useEffect(() => {
    setMounted(true)
  }, [])

  // Auto-close drawer on route navigation
  useEffect(() => {
    setIsOpen(false)
    setOpenSubmenu(null)
  }, [pathname])

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 -mr-1.5 text-foreground hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
      >
        <Menu className="w-6 h-6" />
      </button>

      {mounted &&
        createPortal(
          <div
            className={cn(
              'fixed inset-0 z-50 md:hidden transition-opacity duration-300',
              isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
            )}
          >
            {/* Backdrop */}
            <div
              className={cn(
                'fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300',
                isOpen ? 'opacity-100' : 'opacity-0',
              )}
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />

            {/* Slide-over Drawer Panel */}
            <div
              className={cn(
                'fixed top-0 right-0 h-full w-[84vw] max-w-xs bg-background border-l border-border p-6 shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-in-out',
                isOpen ? 'translate-x-0' : 'translate-x-full',
              )}
              role="dialog"
              aria-modal="true"
              aria-label="Menu Navigasi Mobile"
            >
              {/* Drawer Top */}
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <span className="font-semibold text-sm tracking-wide uppercase text-muted-foreground">
                    Menu Navigasi
                  </span>
                  <button
                    type="button"
                    aria-label="Tutup menu"
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col py-4 gap-1">
                  {navItems.map((item, i) => {
                    if (item.hasSubmenu && item.childrenLinks && item.childrenLinks.length > 0) {
                      const isSubmenuOpen = openSubmenu === i
                      const isAnyChildActive = Boolean(
                        item.childrenLinks.some(
                          (c) =>
                            !c.url?.startsWith('http') &&
                            (pathname === c.url ||
                              (c.url !== '/' && pathname.startsWith(c.url + '/'))),
                        ),
                      )

                      return (
                        <div key={i}>
                          <button
                            type="button"
                            onClick={() => setOpenSubmenu(isSubmenuOpen ? null : i)}
                            className={cn(
                              'flex items-center justify-between w-full py-2.5 px-3 text-base font-medium rounded-lg transition-colors cursor-pointer',
                              isAnyChildActive
                                ? 'text-primary font-semibold bg-primary/10'
                                : 'text-foreground hover:text-primary hover:bg-muted',
                            )}
                          >
                            <span>{item.link?.label}</span>
                            <ChevronDown
                              className={cn(
                                'w-4 h-4 transition-transform duration-200',
                                isSubmenuOpen && 'rotate-180',
                              )}
                            />
                          </button>
                          {isSubmenuOpen && (
                            <div className="ml-3 mt-1 flex flex-col gap-0.5 border-l border-border pl-3">
                              {item.childrenLinks.map((child, ci) => {
                                const isExternal = Boolean(
                                  child.newTab || child.url?.startsWith('http'),
                                )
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
                                      onClick={() => setIsOpen(false)}
                                      className="flex items-center justify-between gap-2 py-2 px-2.5 text-sm text-muted-foreground hover:text-primary hover:bg-muted rounded-md transition-colors font-medium no-underline"
                                    >
                                      <span>{child.label}</span>
                                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                    </a>
                                  )
                                }
                                return (
                                  <Link
                                    key={ci}
                                    href={child.url}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                      'flex items-center justify-between gap-2 py-2 px-2.5 text-sm rounded-md transition-colors font-medium no-underline',
                                      isCurrent
                                        ? 'text-primary font-semibold bg-primary/10'
                                        : 'text-muted-foreground hover:text-primary hover:bg-muted',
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
                          )}
                        </div>
                      )
                    }

                    const href = getNavHref(item.link)
                    const isExternal = Boolean(item.link?.newTab || href.startsWith('http'))
                    const isActive =
                      !isExternal &&
                      (href === '/'
                        ? pathname === '/'
                        : pathname === href || (href !== '/' && pathname.startsWith(href + '/')))

                    return (
                      <div key={i} onClick={() => setIsOpen(false)}>
                        {isExternal ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center py-2.5 px-3 text-base font-medium rounded-lg text-foreground hover:text-primary hover:bg-muted transition-colors w-full no-underline"
                          >
                            {item.link?.label}
                          </a>
                        ) : (
                          <Link
                            href={href}
                            className={cn(
                              'flex items-center py-2.5 px-3 text-base font-medium rounded-lg transition-colors w-full no-underline',
                              isActive
                                ? 'text-primary font-semibold bg-primary/10'
                                : 'text-foreground hover:text-primary hover:bg-muted',
                            )}
                          >
                            {item.link?.label}
                          </Link>
                        )}
                      </div>
                    )
                  })}
                </nav>
              </div>

              {/* Drawer Bottom Actions */}
              <div className="pt-4 border-t border-border flex flex-col gap-2.5">
                {/* CTA Donasi */}
                <Link
                  href="/donasi"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-xs no-underline',
                    pathname === '/donasi'
                      ? 'bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2 ring-offset-background'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90',
                  )}
                >
                  <HeartHandshake className="w-4 h-4" />
                  <span>Salurkan Donasi</span>
                </Link>
                <Link
                  href="/search"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-border transition-colors no-underline',
                    pathname === '/search'
                      ? 'text-primary bg-primary/10 border-primary/30'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted',
                  )}
                >
                  <Search className="w-4 h-4" />
                  <span>Pencarian</span>
                </Link>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
