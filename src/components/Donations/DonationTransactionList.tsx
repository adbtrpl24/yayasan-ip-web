import { CalendarDays, Heart, Quote, ShieldCheck } from 'lucide-react'

import { cn } from '@/utilities/ui'
import { formatRupiah, getAllocationLabel } from '@/utilities/donationUtils'

export interface PublicDonationTransaction {
  id: number | string
  donorName?: string | null
  isAnonymous?: boolean | null
  amount?: number | null
  allocation?: string | null
  customAllocation?: string | null
  message?: string | null
  createdAt?: string | null
}

type Props = {
  transactions: PublicDonationTransaction[]
}

function formatDate(value?: string | null) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(date)
}

/** Inisial nama donatur untuk avatar, mis. "Siti Nurhaliza" → "SN". */
function getInitials(name: string) {
  return name
    .replace(/[^\p{L}\s]/gu, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
}

export function DonationTransactionList({ transactions }: Props) {
  const totalAmount = transactions.reduce((sum, trx) => sum + (trx.amount || 0), 0)

  return (
    <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xl">
      {/* Header */}
      <div className="border-b border-border/60 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-xl">
            <div className="mb-2 flex items-center gap-3">
              <span className="rounded-xl bg-primary p-2 text-primary-foreground">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Transparansi Donasi
              </span>
            </div>
            <h2 className="text-xl font-black tracking-tight text-foreground sm:text-2xl">
              Donasi Terverifikasi
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Setiap donasi diverifikasi manual oleh tim admin. Nama donatur anonim tetap kami
              rahasiakan.
            </p>
          </div>

          {transactions.length > 0 && (
            <div className="flex items-center divide-x divide-border/70 rounded-xl border border-primary/20 bg-background/70 shadow-sm backdrop-blur">
              <div className="px-4 py-2 text-center">
                <p className="text-lg font-black leading-tight text-foreground">
                  {transactions.length}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Donasi
                </p>
              </div>
              <div className="px-4 py-2 text-center">
                <p className="text-lg font-black leading-tight text-primary">
                  {formatRupiah(totalAmount)}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Total
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
          <span className="rounded-full border border-border/70 bg-muted/40 p-3 text-muted-foreground">
            <Heart className="h-5 w-5" />
          </span>
          <p className="text-sm font-semibold text-foreground">Belum ada donasi terverifikasi</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Jadilah donatur pertama hari ini — setiap kebaikan akan tercatat di sini setelah
            diverifikasi.
          </p>
        </div>
      ) : (
        <>
          {/* Daftar dapat di-scroll */}
          <div
            className={cn(
              'max-h-[26rem] overflow-y-auto overscroll-contain',
              '[scrollbar-width:thin]',
              '[&::-webkit-scrollbar]:w-2',
              '[&::-webkit-scrollbar-track]:bg-transparent',
              '[&::-webkit-scrollbar-thumb]:rounded-full',
              '[&::-webkit-scrollbar-thumb]:bg-border',
              '[&::-webkit-scrollbar-thumb:hover]:bg-muted-foreground/50',
            )}
          >
            {/* Header kolom (sticky, desktop) */}
            <div className="sticky top-0 z-10 hidden grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-border/60 bg-muted/40 px-5 py-2.5 backdrop-blur sm:grid">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Donatur &amp; Peruntukan
              </span>
              <span className="text-right text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Nominal
              </span>
            </div>

            <ul className="divide-y divide-border/60">
              {transactions.map((transaction) => {
                const isAnonymous = Boolean(transaction.isAnonymous)
                const donorName = isAnonymous
                  ? 'Donatur Anonim'
                  : transaction.donorName || 'Donatur'
                const allocationLabel =
                  transaction.customAllocation?.trim() || getAllocationLabel(transaction.allocation)
                const date = formatDate(transaction.createdAt)

                return (
                  <li
                    key={transaction.id}
                    className="grid gap-3 px-4 py-4 transition-colors hover:bg-muted/30 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4 sm:px-5"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        aria-hidden
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                          isAnonymous
                            ? 'border border-border/70 bg-muted text-muted-foreground'
                            : 'bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-sm',
                        )}
                      >
                        {isAnonymous ? <Heart className="h-4 w-4" /> : getInitials(donorName)}
                      </span>

                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <p className="truncate text-sm font-bold text-foreground sm:text-[15px]">
                            {donorName}
                          </p>
                          {isAnonymous && (
                            <span className="rounded-full border border-border/70 bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                              Anonim
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                          <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">
                            {allocationLabel}
                          </span>
                          {date && (
                            <span className="inline-flex items-center gap-1">
                              <CalendarDays className="h-3 w-3" />
                              {date}
                            </span>
                          )}
                        </div>

                        {transaction.message ? (
                          <p className="flex gap-1.5 rounded-lg border border-border/60 bg-muted/40 px-3 py-2 text-xs italic leading-relaxed text-muted-foreground sm:text-sm">
                            <Quote className="mt-0.5 h-3 w-3 shrink-0 opacity-60" />
                            <span className="line-clamp-2">{transaction.message}</span>
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="pl-13 sm:pl-0 sm:text-right">
                      <span className="text-base font-black tabular-nums text-primary sm:text-lg">
                        {formatRupiah(transaction.amount)}
                      </span>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between gap-3 border-t border-border/60 bg-muted/20 px-5 py-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Data berasal dari verifikasi admin yayasan.
            </span>
            <span className="hidden sm:inline">
              Menampilkan {transactions.length} donasi terbaru
            </span>
          </div>
        </>
      )}
    </div>
  )
}
