export const DONATION_CATEGORIES = [
  { label: 'Semua', value: 'all' },
  { label: 'Wakaf & Endowment', value: 'wakaf' },
  { label: 'Pendidikan', value: 'pendidikan' },
  { label: 'Kemanusiaan', value: 'kemanusiaan' },
  { label: 'Sosial & Keagamaan', value: 'sosial' },
  { label: 'Kesehatan', value: 'kesehatan' },
  { label: 'Pemberdayaan', value: 'pemberdayaan' },
] as const

export type DonationCategoryValue = (typeof DONATION_CATEGORIES)[number]['value']

/**
 * Format nominal angka ke dalam mata uang Rupiah Indonesia (misal: "Rp 65.000.000")
 */
export function formatRupiah(amount?: number | null): string {
  if (typeof amount !== 'number' || isNaN(amount)) {
    return 'Rp 0'
  }
  const rounded = Math.round(amount)
  return `Rp ${rounded.toLocaleString('id-ID')}`
}

export interface ProgressResult {
  /** Persentase terpotong maksimal 100% untuk width visual bar */
  percentage: number
  /** Persentase riil (bisa >100% jika melebihi target) */
  displayPercentage: number
  /** Apakah target telah terpenuhi (>= 100%) */
  isCompleted: boolean
  /** Apakah kampanye tidak memiliki target kaku */
  isOpenEnded: boolean
}

/**
 * Hitung persentase ketercapaian donasi dari nominal terkumpul vs target
 */
export function calculateProgress(
  current: number = 0,
  target: number = 0,
): ProgressResult {
  const safeCurrent = Math.max(0, current || 0)
  const safeTarget = Math.max(0, target || 0)

  if (safeTarget <= 0) {
    return {
      percentage: 100,
      displayPercentage: 100,
      isCompleted: false,
      isOpenEnded: true,
    }
  }

  const rawPercent = Math.round((safeCurrent / safeTarget) * 100)
  return {
    percentage: Math.min(100, Math.max(0, rawPercent)),
    displayPercentage: rawPercent,
    isCompleted: rawPercent >= 100,
    isOpenEnded: false,
  }
}

export interface DaysLeftResult {
  daysLeft: number | null
  isExpired: boolean
  isUrgent: boolean
  label: string
  isEndowment: boolean
}

/**
 * Hitung sisa hari kampanye donasi berdasarkan tanggal berakhir atau status endowment/dana abadi
 */
export function calculateDaysLeft(
  endDate?: string | null,
  isEndowment?: boolean | null,
): DaysLeftResult {
  if (isEndowment) {
    return {
      daysLeft: null,
      isExpired: false,
      isUrgent: false,
      label: 'Tak Terbatas',
      isEndowment: true,
    }
  }

  if (!endDate) {
    return {
      daysLeft: null,
      isExpired: false,
      isUrgent: false,
      label: 'Program Berkelanjutan',
      isEndowment: false,
    }
  }

  const end = new Date(endDate)
  // Set to end of day in target date for fair calculation
  end.setHours(23, 59, 59, 999)

  const now = new Date()
  const diffTime = end.getTime() - now.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays < 0) {
    return {
      daysLeft: 0,
      isExpired: true,
      isUrgent: false,
      label: 'Selesai',
      isEndowment: false,
    }
  }

  if (diffDays === 0) {
    return {
      daysLeft: 0,
      isExpired: false,
      isUrgent: true,
      label: 'Hari terakhir',
      isEndowment: false,
    }
  }

  return {
    daysLeft: diffDays,
    isExpired: false,
    isUrgent: diffDays <= 3,
    label: `${diffDays} hari lagi`,
    isEndowment: false,
  }
}

/**
 * Mendapatkan label teks bahasa Indonesia untuk kategori donasi
 */
export function getCategoryLabel(category?: string | null): string {
  if (!category) return 'Program Kebaikan'
  const item = DONATION_CATEGORIES.find((c) => c.value === category)
  return item ? item.label : category.charAt(0).toUpperCase() + category.slice(1)
}

export const DONATION_ALLOCATIONS = [
  {
    value: 'dana-abadi-beasiswa',
    label: 'Dana Abadi Pendidikan & Beasiswa Mahasiswa',
    description:
      'Dana disalurkan 100% untuk biaya SPP/UKT, sarana belajar, dan beasiswa prestasi bagi mahasiswa dhuafa berprestasi di Kampus ADB dan Kampus STAI Sabilu Salam Bandung dengan pelaporan berkala.',
  },
  {
    value: 'sarana-kampus',
    label: 'Pengembangan Sarana & Laboratorium Digital Kampus',
    description:
      'Dana dialokasikan untuk pembaruan fasilitas riset teknologi, komputer spesifikasi tinggi laboratorium, server jaringan, dan lisensi software edukasi kampus.',
  },
  {
    value: 'rumah-baca',
    label: 'Rumah Baca & Literasi Sains Generasi Muda',
    description:
      'Pengadaan ribuan koleksi buku referensi, fasilitas internet gratis, dan kelas pelatihan literasi digital & adab untuk generasi muda dan santri Priangan.',
  },
  {
    value: 'sosial-kemanusiaan',
    label: 'Layanan Sosial & Tanggap Bencana Kemanusiaan',
    description:
      'Penyediaan logistik tanggap darurat bencana IPF Quick Response, santunan langsung kaum dhuafa, dan pertolongan pertama keluarga prasejahtera.',
  },
  {
    value: 'lainnya',
    label: 'Alokasi Khusus / Kebutuhan Lainnya',
    description:
      'Memberikan kebebasan bagi donatur untuk menuliskan pengkhususan peruntukan dana sesuai preferensi pribadi atau amanah organisasi pada catatan khusus di bawah.',
  },
] as const

export function getAllocationLabel(value?: string | null): string {
  const found = DONATION_ALLOCATIONS.find((a) => a.value === value)
  return found ? found.label : 'Dana Abadi & Beasiswa'
}

export function getAllocationDescription(value?: string | null): string {
  const found = DONATION_ALLOCATIONS.find((a) => a.value === value)
  return found ? found.description : ''
}

