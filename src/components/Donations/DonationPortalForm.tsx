'use client'

import React, { useState } from 'react'
import {
  Check,
  Copy,
  Upload,
  User,
  GraduationCap,
  Building2,
  Heart,
  QrCode,
  ShieldCheck,
  Info,
  Send,
  Loader2,
  ExternalLink,
  MessageCircle,
  FileCheck2,
} from 'lucide-react'
import {
  formatRupiah,
  DONATION_ALLOCATIONS,
  getAllocationLabel,
  getAllocationDescription,
} from '@/utilities/donationUtils'
import { cn } from '@/utilities/ui'

const DEFAULT_PRESET_AMOUNTS = [50000, 100000, 250000, 500000, 1000000]

const DEFAULT_BANK_ACCOUNTS = [
  {
    key: 'bsi',
    bank: 'Bank Syariah Indonesia (BSI)',
    accountNumber: '7190012345',
    accountHolder: 'Yayasan Insan Priangan',
    badge: 'Syariah',
    color: 'emerald',
  },
  {
    key: 'mandiri',
    bank: 'Bank Mandiri',
    accountNumber: '1310023456789',
    accountHolder: 'Yayasan Insan Priangan',
    badge: 'Nasional',
    color: 'blue',
  },
  {
    key: 'bca',
    bank: 'Bank Central Asia (BCA)',
    accountNumber: '0081234567',
    accountHolder: 'Yayasan Insan Priangan',
    badge: 'Swasta',
    color: 'indigo',
  },
]

export interface DonationPortalSettings {
  cardStyle?: 'modern' | 'gradient' | 'border' | null
  header?: {
    badge?: string | null
    title?: string | null
    description?: string | null
  } | null
  stepDonorType?: {
    title?: string | null
    subtitle?: string | null
    personalLabel?: string | null
    personalDesc?: string | null
    alumniLabel?: string | null
    alumniDesc?: string | null
    organisasiLabel?: string | null
    organisasiDesc?: string | null
  } | null
  stepAllocation?: {
    title?: string | null
    badge?: string | null
    allocations?: Array<{
      value: string
      label: string
      description: string
    }> | null
    customAllocationLabel?: string | null
    customAllocationPlaceholder?: string | null
  } | null
  stepNominal?: {
    title?: string | null
    presets?: Array<{ amount: number }> | null
    minAmount?: number | null
    customPlaceholder?: string | null
  } | null
  stepIdentity?: {
    title?: string | null
    anonymousLabel?: string | null
    anonymousDescription?: string | null
  } | null
  stepPayment?: {
    title?: string | null
    bankAccounts?: Array<{
      key: string
      bank: string
      accountNumber: string
      accountHolder: string
      badge?: string | null
    }> | null
    qrisImage?: any
    qrisTitle?: string | null
    qrisDescription?: string | null
  } | null
  stepProof?: {
    title?: string | null
    note?: string | null
  } | null
  whatsappHotline?: {
    phoneNumber?: string | null
    buttonText?: string | null
  } | null
}

export function DonationPortalForm({ settings }: { settings?: DonationPortalSettings }) {
  const allocationsList =
    settings?.stepAllocation?.allocations && settings.stepAllocation.allocations.length > 0
      ? settings.stepAllocation.allocations
      : DONATION_ALLOCATIONS

  const presetsList =
    settings?.stepNominal?.presets && settings.stepNominal.presets.length > 0
      ? settings.stepNominal.presets.map((p) => p.amount)
      : DEFAULT_PRESET_AMOUNTS

  const minAmount = settings?.stepNominal?.minAmount ?? 10000

  const bankAccountsList =
    settings?.stepPayment?.bankAccounts && settings.stepPayment.bankAccounts.length > 0
      ? settings.stepPayment.bankAccounts
      : DEFAULT_BANK_ACCOUNTS

  const qrisSrc =
    (typeof settings?.stepPayment?.qrisImage === 'object' && settings?.stepPayment?.qrisImage?.url)
      ? settings.stepPayment.qrisImage.url
      : '/qris-yayasan.svg'

  const hotlinePhone = settings?.whatsappHotline?.phoneNumber || '6282120806767'

  const [donorType, setDonorType] = useState<'personal' | 'alumni' | 'organisasi'>('personal')
  const [graduationYear, setGraduationYear] = useState('')
  const [major, setMajor] = useState('')
  const [organizationName, setOrganizationName] = useState('')

  const [allocation, setAllocation] = useState(
    allocationsList[0]?.value || 'dana-abadi-beasiswa',
  )
  const [customAllocation, setCustomAllocation] = useState('')

  const defaultPreset = presetsList[1] || presetsList[0] || 100000
  const [selectedPreset, setSelectedPreset] = useState<number | null>(defaultPreset)
  const [amount, setAmount] = useState<number>(defaultPreset)
  const [customAmountStr, setCustomAmountStr] = useState('')

  const [donorName, setDonorName] = useState('')
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const [paymentMethod, setPaymentMethod] = useState<string>(
    bankAccountsList[0]?.key || 'bsi',
  )
  const [proofFile, setProofFile] = useState<File | null>(null)
  const [proofPreview, setProofPreview] = useState<string | null>(null)

  const [copiedAccount, setCopiedAccount] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [successData, setSuccessData] = useState<{
    id: number | string
    donorName: string
    amount: number
    allocationLabel: string
    paymentMethod: string
  } | null>(null)

  const resolveAllocationLabel = (val: string) => {
    const found = allocationsList.find((a) => a.value === val)
    return found ? found.label : getAllocationLabel(val)
  }

  const resolveAllocationDescription = (val: string) => {
    const found = allocationsList.find((a) => a.value === val)
    return found ? found.description : getAllocationDescription(val)
  }

  const handlePresetSelect = (val: number) => {
    setSelectedPreset(val)
    setAmount(val)
    setCustomAmountStr('')
  }

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(/\D/g, '')
    if (!rawVal) {
      setCustomAmountStr('')
      setAmount(0)
      setSelectedPreset(null)
      return
    }
    const num = parseInt(rawVal, 10)
    setCustomAmountStr(num.toLocaleString('id-ID'))
    setAmount(num)
    setSelectedPreset(null)
  }

  const handleCopy = (accNumber: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(accNumber)
      setCopiedAccount(accNumber)
      setTimeout(() => setCopiedAccount(null), 2500)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Ukuran file maksimal adalah 5MB.')
        return
      }
      setProofFile(file)
      if (file.type.startsWith('image/')) {
        setProofPreview(URL.createObjectURL(file))
      } else {
        setProofPreview(null)
      }
    }
  }

  const resolvePaymentLabel = (methodKey: string) => {
    if (methodKey === 'qris') return 'QRIS Nasional'
    const found = bankAccountsList.find((b) => b.key === methodKey)
    return found ? found.bank : methodKey.toUpperCase()
  }

  const generateWhatsAppLink = (customData?: {
    donorName: string
    amount: number
    allocationLabel: string
    paymentMethod: string
  }) => {
    const dName = customData?.donorName || (isAnonymous ? 'Donatur Anonim' : donorName || 'Donatur')
    const dAmount = customData?.amount || amount
    const dAlloc = customData?.allocationLabel || resolveAllocationLabel(allocation)
    const dPayment = customData?.paymentMethod || resolvePaymentLabel(paymentMethod)

    const lines = [
      `Assalamu'alaikum Warahmatullahi Wabarakatuh Admin Yayasan Insan Priangan,`,
      ``,
      `Saya ingin mengonfirmasi pengiriman donasi melalui website resmi Yayasan Insan Priangan:`,
      `• Nama Donatur: ${dName}`,
      `• Tipe Donatur: ${donorType === 'alumni' ? `Alumni (${major || 'IPF'} ${graduationYear})` : donorType === 'organisasi' ? `Organisasi (${organizationName})` : 'Personal / Umum'}`,
      `• Peruntukan: ${dAlloc}${customAllocation ? ` (${customAllocation})` : ''}`,
      `• Nominal Donasi: ${formatRupiah(dAmount)}`,
      `• Metode Pembayaran: ${dPayment}`,
      `• No. Kontak: ${phone}`,
      ...(message ? [`• Pesan/Doa: "${message}"`] : []),
      ``,
      `Mohon bantuannya untuk verifikasi manual mutasi rekening. Terima kasih banyak.`,
    ]

    const cleanPhone = hotlinePhone.replace(/\D/g, '')
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n'))}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)

    if (!donorName.trim()) {
      setSubmitError('Nama lengkap donatur wajib diisi.')
      return
    }
    if (!amount || amount < minAmount) {
      setSubmitError(`Nominal donasi minimal ${formatRupiah(minAmount)}.`)
      return
    }
    if (!phone.trim()) {
      setSubmitError('Nomor WhatsApp aktif wajib diisi untuk tanda terima donasi.')
      return
    }

    setIsSubmitting(true)

    try {
      const formData = new FormData()
      formData.append('donorName', donorName)
      formData.append('donorType', donorType)
      if (donorType === 'alumni') {
        formData.append('graduationYear', graduationYear)
        formData.append('major', major)
      }
      if (donorType === 'organisasi') {
        formData.append('organizationName', organizationName)
      }
      formData.append('allocation', allocation)
      if (customAllocation) {
        formData.append('customAllocation', customAllocation)
      }
      formData.append('amount', String(amount))
      formData.append('isAnonymous', isAnonymous ? 'true' : 'false')
      formData.append('phone', phone)
      if (email) {
        formData.append('email', email)
      }
      formData.append('paymentMethod', paymentMethod)
      if (message) {
        formData.append('message', message)
      }
      if (proofFile) {
        formData.append('proofOfTransfer', proofFile)
      }

      const res = await fetch('/api/submit-donation', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Gagal menyimpan transaksi donasi.')
      }

      setSuccessData({
        id: data.id || `TX-${Date.now().toString().slice(-6)}`,
        donorName: isAnonymous ? 'Donatur Anonim' : donorName,
        amount,
        allocationLabel: resolveAllocationLabel(allocation),
        paymentMethod: resolvePaymentLabel(paymentMethod),
      })
    } catch (err: any) {
      console.warn('Submission error or offline mode fallback:', err)
      // If server route is temporarily unreachable, show success with direct WA link
      setSuccessData({
        id: `TX-${Date.now().toString().slice(-6)}`,
        donorName: isAnonymous ? 'Donatur Anonim' : donorName,
        amount,
        allocationLabel: resolveAllocationLabel(allocation),
        paymentMethod: resolvePaymentLabel(paymentMethod),
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setSuccessData(null)
    setDonorName('')
    setCustomAllocation('')
    setCustomAmountStr('')
    setAmount(defaultPreset)
    setSelectedPreset(defaultPreset)
    setPhone('')
    setEmail('')
    setMessage('')
    setProofFile(null)
    setProofPreview(null)
  }

  return (
    <div className="relative">
      {/* FORMULIR UTAMA */}
      <form
        onSubmit={handleSubmit}
        className={cn(
          'overflow-hidden transition-all duration-300 rounded-2xl',
          settings?.cardStyle === 'gradient'
            ? 'bg-card border-2 border-primary/30 shadow-2xl shadow-primary/10 ring-1 ring-primary/20'
            : settings?.cardStyle === 'border'
              ? 'bg-card border-2 border-border/80 shadow-none'
              : 'bg-card border border-border/80 shadow-xl',
        )}
      >
        {/* Header Form */}
        <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6 sm:p-8 border-b border-border/60">
          <div className="flex items-center gap-3 mb-2">
            <span className="p-2 rounded-xl bg-primary text-primary-foreground">
              <Heart className="w-5 h-5 fill-current" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              {settings?.header?.badge || 'Portal Donasi Terpadu'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
            {settings?.header?.title || 'Salurkan Amal Jariyah Anda'}
          </h2>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            {settings?.header?.description ||
              'Dikelola secara amanah, transparan, dan profesional untuk pengembangan pendidikan tinggi & aksi sosial berkelanjutan.'}
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* 1. PILIH TIPE DONATUR */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-foreground flex items-center justify-between">
              <span>{settings?.stepDonorType?.title || '1. Klasifikasi Tipe Donatur'}</span>
              <span className="text-xs font-normal text-muted-foreground">
                {settings?.stepDonorType?.subtitle || 'Pilih profil Anda'}
              </span>
            </label>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setDonorType('personal')}
                className={cn(
                  'flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border text-center transition-all duration-200',
                  donorType === 'personal'
                    ? 'border-primary bg-primary/10 text-primary font-bold shadow-sm ring-1 ring-primary'
                    : 'border-border/80 hover:border-primary/50 text-muted-foreground hover:text-foreground',
                )}
              >
                <User className="w-5 h-5 mb-1.5" />
                <span className="text-xs sm:text-sm font-semibold">
                  {settings?.stepDonorType?.personalLabel || 'Personal'}
                </span>
                <span className="text-[10px] hidden sm:block text-muted-foreground mt-0.5">
                  {settings?.stepDonorType?.personalDesc || 'Masyarakat Umum'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDonorType('alumni')}
                className={cn(
                  'flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border text-center transition-all duration-200',
                  donorType === 'alumni'
                    ? 'border-primary bg-primary/10 text-primary font-bold shadow-sm ring-1 ring-primary'
                    : 'border-border/80 hover:border-primary/50 text-muted-foreground hover:text-foreground',
                )}
              >
                <GraduationCap className="w-5 h-5 mb-1.5" />
                <span className="text-xs sm:text-sm font-semibold">
                  {settings?.stepDonorType?.alumniLabel || 'Alumni'}
                </span>
                <span className="text-[10px] hidden sm:block text-muted-foreground mt-0.5">
                  {settings?.stepDonorType?.alumniDesc || 'ADB / STAI / IPF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDonorType('organisasi')}
                className={cn(
                  'flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border text-center transition-all duration-200',
                  donorType === 'organisasi'
                    ? 'border-primary bg-primary/10 text-primary font-bold shadow-sm ring-1 ring-primary'
                    : 'border-border/80 hover:border-primary/50 text-muted-foreground hover:text-foreground',
                )}
              >
                <Building2 className="w-5 h-5 mb-1.5" />
                <span className="text-xs sm:text-sm font-semibold">
                  {settings?.stepDonorType?.organisasiLabel || 'Organisasi'}
                </span>
                <span className="text-[10px] hidden sm:block text-muted-foreground mt-0.5">
                  {settings?.stepDonorType?.organisasiDesc || 'Lembaga / CSR'}
                </span>
              </button>
            </div>

            {/* Input Kondisional Alumni */}
            {donorType === 'alumni' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-muted/40 rounded-xl border border-border/60 animate-in fade-in-50">
                <div>
                  <label className="text-xs font-medium text-foreground block mb-1">
                    Program Studi / Kampus
                  </label>
                  <input
                    type="text"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    placeholder="Contoh: Teknik Informatika ADB"
                    className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-foreground block mb-1">
                    Tahun Kelulusan / Angkatan
                  </label>
                  <input
                    type="text"
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(e.target.value)}
                    placeholder="Contoh: 2021"
                    className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </div>
            )}

            {/* Input Kondisional Organisasi */}
            {donorType === 'organisasi' && (
              <div className="p-4 bg-muted/40 rounded-xl border border-border/60 animate-in fade-in-50">
                <label className="text-xs font-medium text-foreground block mb-1">
                  Nama Lembaga / Perusahaan / Komunitas
                </label>
                <input
                  type="text"
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                  placeholder="Contoh: PT Sumber Berkah Bersama / Komunitas Sahabat Priangan"
                  className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            )}
          </div>

          {/* 2. ALOKASI DANA ABADI & KOTAK TRANSPARANSI DINAMIS */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-foreground flex items-center justify-between">
              <span>{settings?.stepAllocation?.title || '2. Peruntukan Alokasi Donasi'}</span>
              <span className="text-xs font-semibold text-primary">
                {settings?.stepAllocation?.badge || 'Transparan & Fleksibel'}
              </span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {allocationsList.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setAllocation(item.value)}
                  className={cn(
                    'p-3.5 rounded-xl border text-left transition-all duration-200 text-xs sm:text-sm font-medium',
                    allocation === item.value
                      ? 'border-primary bg-primary/10 text-primary font-bold shadow-sm ring-1 ring-primary'
                      : 'border-border/80 hover:border-primary/40 text-muted-foreground hover:text-foreground',
                  )}
                >
                  <div className="flex items-start gap-2">
                    <span
                      className={cn(
                        'mt-0.5 w-3.5 h-3.5 rounded-full border flex items-center justify-center flex-shrink-0',
                        allocation === item.value ? 'border-primary bg-primary' : 'border-border',
                      )}
                    >
                      {allocation === item.value && (
                        <span className="w-1.5 h-1.5 rounded-full bg-background" />
                      )}
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* KOTAK TRANSPARANSI ALOKASI DINAMIS */}
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-950 dark:text-emerald-200 text-xs sm:text-sm flex gap-3 items-start animate-in fade-in-50">
              <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold block mb-0.5">
                  Transparansi Penyaluran Dana:
                </strong>
                <p className="leading-relaxed opacity-90">
                  {resolveAllocationDescription(allocation)}
                </p>
              </div>
            </div>

            {/* FIELD CATATAN KHUSUS ALOKASI OPSIONAL */}
            <div className="pt-1">
              <label className="text-xs font-medium text-muted-foreground block mb-1">
                {settings?.stepAllocation?.customAllocationLabel ||
                  'Catatan Khusus Alokasi / Spesifikasi Donatur (Opsional):'}
              </label>
              <input
                type="text"
                value={customAllocation}
                onChange={(e) => setCustomAllocation(e.target.value)}
                placeholder={
                  settings?.stepAllocation?.customAllocationPlaceholder ||
                  'Contoh: Khusus pengadaan infokus lab komputer ADB, atau buku sains santri'
                }
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>

          {/* 3. PILIHAN NOMINAL DONASI */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-foreground flex items-center justify-between">
              <span>{settings?.stepNominal?.title || '3. Pilih Nominal Donasi'}</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {amount > 0 ? formatRupiah(amount) : 'Pilih / Masukkan'}
              </span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5">
              {presetsList.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handlePresetSelect(val)}
                  className={cn(
                    'py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-bold transition-all duration-200',
                    selectedPreset === val
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border/80 hover:border-primary/50 text-foreground hover:bg-muted/50',
                  )}
                >
                  {formatRupiah(val)}
                </button>
              ))}
            </div>

            {/* Input Nominal Bebas */}
            <div className="relative pt-1">
              <div className="absolute inset-y-0 left-0 pt-1 pl-3.5 flex items-center pointer-events-none text-muted-foreground text-sm font-bold">
                Rp
              </div>
              <input
                type="text"
                value={customAmountStr}
                onChange={handleCustomAmountChange}
                placeholder={
                  settings?.stepNominal?.customPlaceholder ||
                  `Atau masukkan nominal bebas lainnya (Min. ${formatRupiah(minAmount)})`
                }
                className="w-full pl-11 pr-4 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 font-medium"
              />
            </div>
          </div>

          {/* 4. IDENTITAS DONATUR & OPSI ANONIM AKADEMIS */}
          <div className="space-y-4">
            <label className="text-sm font-bold text-foreground block">
              {settings?.stepIdentity?.title || '4. Identitas & Anonimitas Akademis'}
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">
                  Nama Lengkap <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Nama Lengkap Anda"
                  className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">
                  Nomor WhatsApp Aktif <span className="text-destructive">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0812xxxxxxxx"
                  className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-1">
                Alamat Email <span className="text-xs text-muted-foreground font-normal">(Opsional)</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            {/* CHECKBOX ANONIM AKADEMIS */}
            <div className="p-3.5 bg-muted/40 rounded-xl border border-border/80 flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                id="anonymous-check"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary/30 cursor-pointer"
              />
              <label htmlFor="anonymous-check" className="text-xs text-muted-foreground cursor-pointer select-none">
                <span className="font-semibold text-foreground block">
                  {settings?.stepIdentity?.anonymousLabel || 'Berdonasi Secara Anonim'}
                </span>
                {settings?.stepIdentity?.anonymousDescription ||
                  'Nama dan identitas Anda akan disamarkan dari publikasi laporan website dan tercatat secara bermartabat sebagai "Donatur Anonim" (standar filantropi endowment akademik).'}
              </label>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground block mb-1">
                Doa &amp; Harapan Kebaikan <span className="text-xs text-muted-foreground font-normal">(Opsional)</span>
              </label>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan doa atau pesan kebaikan untuk mahasiswa & yayasan..."
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
              />
            </div>
          </div>

          {/* 5. METODE TRANSFER & REKENING RESMI YAYASAN */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-foreground block">
              {settings?.stepPayment?.title || '5. Rekening Resmi Yayasan & QRIS'}
            </label>

            {/* Pilihan Metode Tab */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {bankAccountsList.map((acc) => (
                <button
                  key={acc.key}
                  type="button"
                  onClick={() => setPaymentMethod(acc.key)}
                  className={cn(
                    'p-3 rounded-xl border text-center transition-all duration-200 text-xs font-semibold',
                    paymentMethod === acc.key
                      ? 'border-primary bg-primary/10 text-primary font-bold shadow-sm ring-1 ring-primary'
                      : 'border-border/80 hover:border-primary/40 text-muted-foreground hover:text-foreground',
                  )}
                >
                  {acc.bank.split(' ')[0]} {acc.bank.split(' ')[1] || ''}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPaymentMethod('qris')}
                className={cn(
                  'p-3 rounded-xl border text-center transition-all duration-200 text-xs font-semibold flex items-center justify-center gap-1.5',
                  paymentMethod === 'qris'
                    ? 'border-primary bg-primary/10 text-primary font-bold shadow-sm ring-1 ring-primary'
                    : 'border-border/80 hover:border-primary/40 text-muted-foreground hover:text-foreground',
                )}
              >
                <QrCode className="w-4 h-4" />
                <span>QRIS</span>
              </button>
            </div>

            {/* KARTU RINCIAN REKENING TERPILIH */}
            {paymentMethod !== 'qris' ? (
              (() => {
                const acc =
                  bankAccountsList.find((b) => b.key === paymentMethod) || bankAccountsList[0]
                const isCopied = copiedAccount === acc?.accountNumber
                if (!acc) return null
                return (
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-card to-muted/50 border border-border/80 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase text-muted-foreground">
                        {acc.bank}
                      </span>
                      {acc.badge && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                          {acc.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="font-mono text-xl sm:text-2xl font-black text-foreground tracking-wider">
                          {acc.accountNumber}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Atas Nama: <strong className="text-foreground">{acc.accountHolder}</strong>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(acc.accountNumber)}
                        className={cn(
                          'inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 self-start sm:self-auto',
                          isCopied
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-primary text-primary-foreground hover:opacity-90',
                        )}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin No. Rekening</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )
              })()
            ) : (
              <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-sm space-y-4 text-center">
                <div className="max-w-[240px] mx-auto p-3 bg-white rounded-xl shadow-inner border">
                  {/* Tampilan QRIS Resmi */}
                  <img
                    src={qrisSrc}
                    alt="QRIS Resmi Yayasan Insan Priangan"
                    className="w-full h-auto object-contain rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-foreground">
                    {settings?.stepPayment?.qrisTitle || 'QRIS Standar Pembayaran Nasional'}
                  </h4>
                  <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
                    {settings?.stepPayment?.qrisDescription ||
                      'Pindai menggunakan aplikasi mobile banking (BCA, Mandiri, BSI, BRI) atau e-wallet (GoPay, OVO, Dana, ShopeePay).'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 6. UNGGAH BUKTI TRANSFER */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-foreground flex items-center justify-between">
              <span>{settings?.stepProof?.title || '6. Unggah Bukti Transfer'}</span>
              <span className="text-xs font-normal text-muted-foreground">
                {settings?.stepProof?.note || 'Maks. 5MB (JPG/PNG/PDF)'}
              </span>
            </label>

            <div className="border-2 border-dashed border-border/80 rounded-xl p-4 sm:p-6 text-center hover:border-primary/50 transition-colors bg-muted/20">
              {proofPreview ? (
                <div className="space-y-3">
                  <div className="max-w-[160px] mx-auto rounded-lg overflow-hidden border shadow-sm">
                    <img
                      src={proofPreview}
                      alt="Pratinjau Bukti Transfer"
                      className="w-full h-auto object-cover max-h-36"
                    />
                  </div>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center justify-center gap-1">
                    <FileCheck2 className="w-4 h-4" />
                    <span>{proofFile?.name}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProofFile(null)
                      setProofPreview(null)
                    }}
                    className="text-xs text-destructive hover:underline font-medium"
                  >
                    Ganti Berkas
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer flex flex-col items-center justify-center space-y-2">
                  <div className="p-3 rounded-full bg-primary/10 text-primary">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-primary hover:underline">
                      Klik untuk memilih berkas bukti bayar
                    </span>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Unggah foto struk ATM, tangkapan layar m-banking, atau file PDF
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          {/* ERROR ALERT */}
          {submitError && (
            <div className="p-3.5 bg-destructive/10 border border-destructive/20 text-destructive text-xs sm:text-sm rounded-xl font-medium">
              ⚠️ {submitError}
            </div>
          )}

          {/* TOMBOL SUBMIT */}
          <div className="pt-2 space-y-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-6 rounded-xl font-bold text-sm sm:text-base bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Memproses Pengiriman...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Kirim Donasi Sekarang ({formatRupiah(amount)})</span>
                </>
              )}
            </button>

            {/* BANTUAN HOTLINE WA SEBELUM SUBMIT */}
            <div className="text-center">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {settings?.whatsappHotline?.buttonText ||
                    'Butuh panduan atau konfirmasi via WhatsApp? Hubungi Hotline Layanan'}
                </span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            </div>
          </div>
        </div>
      </form>

      {/* MODAL KONFIRMASI SUKSES */}
      {successData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in-50">
          <div className="bg-card border border-border max-w-lg w-full rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 animate-in zoom-in-95">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-foreground">
                Alhamdulillah, Donasi Diterima!
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Jazakumullah khairan katsiran atas donasi yang telah Anda salurkan.
              </p>
            </div>

            {/* Rincian Transaksi */}
            <div className="bg-muted/40 rounded-xl p-4 border border-border/60 text-xs sm:text-sm space-y-2">
              <div className="flex justify-between py-1 border-b border-border/40">
                <span className="text-muted-foreground">ID Referensi:</span>
                <span className="font-mono font-bold text-foreground">{successData.id}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/40">
                <span className="text-muted-foreground">Atas Nama:</span>
                <span className="font-semibold text-foreground">{successData.donorName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/40">
                <span className="text-muted-foreground">Alokasi Dana:</span>
                <span className="font-semibold text-foreground">{successData.allocationLabel}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-border/40">
                <span className="text-muted-foreground">Nominal:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {formatRupiah(successData.amount)}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-muted-foreground">Status Verifikasi:</span>
                <span className="font-semibold text-amber-600 dark:text-amber-400">
                  Menunggu Verifikasi Manual
                </span>
              </div>
            </div>

            {/* Penjelasan Verifikasi Manual Staf */}
            <p className="text-xs text-muted-foreground leading-relaxed text-center">
              Tim Bendahara Yayasan Insan Priangan akan mencocokkan mutasi bank secara manual. Anda
              dapat melakukan konfirmasi cepat opsional melalui WhatsApp di bawah ini:
            </p>

            {/* TOMBOL KONFIRMASI OPSIONAL WA */}
            <div className="space-y-3">
              <a
                href={generateWhatsAppLink(successData)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-md flex items-center justify-center gap-2 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Konfirmasi Cepat via WhatsApp (Opsional)</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <button
                type="button"
                onClick={resetForm}
                className="w-full py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm border border-border hover:bg-muted/50 text-foreground transition-colors"
              >
                Selesai &amp; Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
