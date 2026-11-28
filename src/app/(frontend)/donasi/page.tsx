import type { Metadata } from 'next/types'
import React, { cache } from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import {
  DonationPortalForm,
  DonationTransactionList,
  type DonationPortalSettings,
  type PublicDonationTransaction,
} from '@/components/Donations'
import { HeroBlockComponent } from '@/blocks/Hero/Component'
import { RenderHero } from '@/heros/RenderHero'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { generateMeta } from '@/utilities/generateMeta'
import { cn } from '@/utilities/ui'

export const dynamic = 'force-static'
export const revalidate = 600

const queryDonasiPage = cache(async () => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: 'donasi',
      },
    },
  })

  return result.docs?.[0] || null
})

export async function generateMetadata(): Promise<Metadata> {
  const page = await queryDonasiPage()

  if (page) {
    return generateMeta({ doc: page })
  }

  return {
    title: 'Program Donasi | Yayasan Insan Priangan',
    description:
      'Portal donasi resmi Yayasan Insan Priangan untuk pendidikan, beasiswa, dan layanan sosial kemanusiaan.',
  }
}

export default async function DonasiPage() {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const [page, donationSettingsRes, transactionsRes] = await Promise.all([
    queryDonasiPage(),
    payload.find({
      collection: 'form-donation',
      limit: 1,
      overrideAccess: true,
    }),
    payload.find({
      collection: 'donation-transactions',
      where: { status: { equals: 'verified' } },
      sort: '-createdAt',
      limit: 12,
      depth: 0,
    }),
  ])

  // Pengaturan formulir donasi dari koleksi 'form-donation'
  const donationDoc = (donationSettingsRes.docs?.[0] as Record<string, any>) || {}

  const portalDonasiSettings: DonationPortalSettings = {
    cardStyle: donationDoc?.cardStyle || 'modern',
    header: {
      badge: donationDoc?.badge || 'Portal Donasi Terpadu',
      title: donationDoc?.heading || 'Salurkan Amal Jariyah Anda',
      description: donationDoc?.description,
    },
    stepAllocation: {
      allocations:
        donationDoc?.allocations && donationDoc.allocations.length > 0
          ? donationDoc.allocations
          : null,
      customAllocationLabel: donationDoc?.customAllocationLabel,
      customAllocationPlaceholder: donationDoc?.customAllocationPlaceholder,
    },
    stepNominal: {
      presets:
        donationDoc?.presets && donationDoc.presets.length > 0 ? donationDoc.presets : null,
      minAmount: donationDoc?.minAmount ?? 10000,
      customPlaceholder: donationDoc?.customNominalPlaceholder,
    },
    stepPayment: {
      bankAccounts:
        donationDoc?.bankAccounts && donationDoc.bankAccounts.length > 0
          ? donationDoc.bankAccounts
          : null,
      qrisImage: donationDoc?.qrisImage,
      qrisTitle: donationDoc?.qrisTitle,
      qrisDescription: donationDoc?.qrisDescription,
    },
    whatsappHotline: {
      phoneNumber: donationDoc?.whatsappNumber || '6282120806767',
      buttonText: donationDoc?.whatsappButtonText || 'Konfirmasi Donasi via WhatsApp',
    },
  }

  // Tata letak halaman — blok standar, sama seperti halaman lain.
  const transactions: PublicDonationTransaction[] = (transactionsRes.docs || []).map((doc: any) => ({
    id: doc.id,
    donorName: doc.donorName,
    isAnonymous: doc.isAnonymous,
    amount: doc.amount,
    allocation: doc.allocation,
    customAllocation: doc.customAllocation,
    message: doc.message,
    createdAt: doc.createdAt,
  }))

  const { layout } = (page as any) || {}
  const heroBlock = layout?.find((b: any) => b.blockType === 'heroBlock')
  const otherBlocks = layout?.filter((b: any) => b.blockType !== 'heroBlock') || []
  const legacyHero = (page as any)?.hero
  const hasLegacyHero = Boolean(legacyHero && (legacyHero.richText || legacyHero.media))
  const isBgHero = heroBlock?.layoutStyle === 'background'
  const defaultDescription = donationDoc?.description

  return (
    <article className={cn('pb-24', isBgHero ? 'pt-0' : 'pt-20')}>
      {draft && <LivePreviewListener />}

      {heroBlock ? (
        <div className={isBgHero ? 'mb-12' : 'mb-8 md:mb-12'}>
          <HeroBlockComponent {...heroBlock} />
        </div>
      ) : hasLegacyHero ? (
        <div className="mb-12">
          <RenderHero {...legacyHero} />
        </div>
      ) : (
        <div className="container mb-10 md:mb-12">
          <div className="prose dark:prose-invert max-w-none">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
              {page?.title || 'Program Donasi'}
            </h1>
            {defaultDescription && (
              <p className="text-muted-foreground mt-2 text-lg">{defaultDescription}</p>
            )}
          </div>
        </div>
      )}

      <section id="form-donasi" className="container mb-16 md:mb-20">
        <div className="max-w-3xl mx-auto">
          <DonationPortalForm settings={portalDonasiSettings} />
        </div>
      </section>

      <section id="donasi-terverifikasi" className="container mb-16 md:mb-20">
        <div className="max-w-3xl mx-auto">
          <DonationTransactionList transactions={transactions} />
        </div>
      </section>

      {otherBlocks.length > 0 && <RenderBlocks blocks={otherBlocks} />}
    </article>
  )
}
