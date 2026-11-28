import { redirect, RedirectType } from 'next/navigation'

export const dynamic = 'force-static'

export function generateStaticParams() {
  return []
}

export default async function DonationSlugPage() {
  redirect('/donasi', RedirectType.replace)
}
