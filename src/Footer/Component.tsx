import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
  Instagram,
  Youtube,
  Facebook,
  Heart,
} from 'lucide-react'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import type { Footer as FooterType } from '@/payload-types'

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
    </svg>
  )
}

function formatWhatsAppUrl(wa?: string | null): string {
  if (!wa) return ''
  if (wa.startsWith('http://') || wa.startsWith('https://')) return wa
  const digits = wa.replace(/\D/g, '')
  const formattedDigits = digits.startsWith('0') ? '62' + digits.slice(1) : digits
  return `https://wa.me/${formattedDigits}`
}

function formatPhoneUrl(phone?: string | null): string {
  if (!phone) return ''
  if (phone.startsWith('tel:')) return phone
  const cleanPhone = phone.replace(/[^\d+]/g, '')
  return `tel:${cleanPhone}`
}

function formatSocialUrl(
  url?: string | null,
  platform?: 'instagram' | 'youtube' | 'facebook' | 'tiktok',
): string {
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  const cleanHandle = url.replace(/^@/, '')
  switch (platform) {
    case 'instagram':
      return `https://instagram.com/${cleanHandle}`
    case 'youtube':
      return cleanHandle.startsWith('@')
        ? `https://youtube.com/${cleanHandle}`
        : `https://youtube.com/@${cleanHandle}`
    case 'facebook':
      return `https://facebook.com/${cleanHandle}`
    case 'tiktok':
      return `https://tiktok.com/@${cleanHandle}`
    default:
      return url
  }
}

export async function Footer() {
  const footerData = (await getCachedGlobal('footer', 1)()) as FooterType | null

  const about = footerData?.about
  const contact = footerData?.contact
  const socials = footerData?.socials
  const navItems = Array.isArray(footerData?.navItems) ? footerData.navItems : []

  const currentYear = new Date().getFullYear()

  // Dynamic optional inputs with no hardcoded fallback strings
  const description = about?.description?.trim() || null
  const legalText = about?.legalText?.trim() || null

  const phone = contact?.phone?.trim() || null
  const whatsapp = contact?.whatsapp?.trim() || null
  const email = contact?.email?.trim() || null
  const address = contact?.address?.trim() || null
  const mapsUrl = contact?.mapsUrl?.trim() || null

  const instagramUrl = socials?.instagram?.trim() || null
  const youtubeUrl = socials?.youtube?.trim() || null
  const facebookUrl = socials?.facebook?.trim() || null
  const tiktokUrl = socials?.tiktok?.trim() || null

  const hasSocials = Boolean(instagramUrl || youtubeUrl || facebookUrl || tiktokUrl)
  const hasContacts = Boolean(phone || whatsapp || email || address || mapsUrl)
  const hasNavItems = navItems.length > 0

  return (
    <footer className="mt-auto border-t border-border bg-card text-foreground">
      {/* Main Multi-Column Content */}
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Kolom 1: Profil & Legalitas Yayasan */}
          <div className="flex flex-col gap-4">
            <Link className="inline-block" href="/">
              <Logo className="h-10 md:h-12 w-auto" />
            </Link>
            {description && (
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                {description}
              </p>
            )}
            {legalText && (
              <div className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-foreground block">
                    Legalitas Resmi
                  </span>
                  <span>{legalText}</span>
                </div>
              </div>
            )}
          </div>

          {/* Kolom 2: Tautan Navigasi (Hanya tampil jika ada navItems yang diinput) */}
          {hasNavItems && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
                Navigasi
              </h3>
              <ul className="space-y-2.5">
                {navItems.map(({ link }, i) => (
                  <li key={i}>
                    <CMSLink
                      className="text-sm text-muted-foreground hover:text-primary transition-colors block"
                      {...link}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Kolom 3: Kontak & Sekretariat (Hanya tampil jika ada info kontak yang diinput) */}
          {hasContacts && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
                Kontak & Alamat
              </h3>
              <div className="space-y-3.5">
                {address && (
                  <div className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-1" />
                    <div>
                      <p className="leading-relaxed whitespace-pre-line">{address}</p>
                      {mapsUrl && (
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline mt-1.5"
                        >
                          <span>Buka di Google Maps</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {!address && mapsUrl && (
                  <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary shrink-0" />
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                    >
                      <span>Buka di Google Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}

                {phone && (
                  <div className="flex items-center gap-2.5 text-sm">
                    <Phone className="h-4 w-4 text-primary shrink-0" />
                    <a
                      href={formatPhoneUrl(phone)}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {phone}
                    </a>
                  </div>
                )}

                {whatsapp && (
                  <div className="flex items-center gap-2.5 text-sm">
                    <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <a
                      href={formatWhatsAppUrl(whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium"
                    >
                      Hotline: {whatsapp}
                    </a>
                  </div>
                )}

                {email && (
                  <div className="flex items-center gap-2.5 text-sm">
                    <Mail className="h-4 w-4 text-primary shrink-0" />
                    <a
                      href={`mailto:${email}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {email}
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Kolom 4: Media Sosial & Aksi Donasi */}
          <div>
            {hasSocials && (
              <>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
                  Media Sosial
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Terhubung dengan aktivitas dakwah dan pembaruan program yayasan melalui kanal resmi kami.
                </p>
                <div className="flex items-center gap-2.5 mb-6">
                  {instagramUrl && (
                    <a
                      href={formatSocialUrl(instagramUrl, 'instagram')}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram Yayasan Insan Priangan"
                      className="p-2 rounded-lg border border-border bg-muted/40 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                  {youtubeUrl && (
                    <a
                      href={formatSocialUrl(youtubeUrl, 'youtube')}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube Channel Yayasan Insan Priangan"
                      className="p-2 rounded-lg border border-border bg-muted/40 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                    >
                      <Youtube className="h-4 w-4" />
                    </a>
                  )}
                  {facebookUrl && (
                    <a
                      href={formatSocialUrl(facebookUrl, 'facebook')}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook Yayasan Insan Priangan"
                      className="p-2 rounded-lg border border-border bg-muted/40 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                  )}
                  {tiktokUrl && (
                    <a
                      href={formatSocialUrl(tiktokUrl, 'tiktok')}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="TikTok Yayasan Insan Priangan"
                      className="p-2 rounded-lg border border-border bg-muted/40 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                    >
                      <TikTokIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </>
            )}

            {/* Quick Donation Card */}
            <div className="rounded-xl border border-primary/20 bg-primary/5 dark:bg-primary/10 p-4">
              <span className="text-xs font-semibold text-primary uppercase tracking-wide block mb-1">
                Amanah Kebaikan
              </span>
              <p className="text-xs text-muted-foreground mb-3">
                Salurkan zakat, infak, dan sedekah terbaik Anda untuk kebermanfaatan umat.
              </p>
              <Link
                href="/donasi"
                className="inline-flex items-center justify-center gap-2 w-full py-2 px-3 text-xs font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
              >
                <Heart className="h-3.5 w-3.5 fill-current" />
                <span>Salurkan Donasi</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar / Sub-footer */}
      <div className="border-t border-border bg-muted/20">
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} Yayasan Insan Priangan. Seluruh hak cipta dilindungi undang-undang.</p>
          <div className="flex items-center gap-4">
            <ThemeSelector />
          </div>
        </div>
      </div>
    </footer>
  )
}
