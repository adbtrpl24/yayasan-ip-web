import type { CollectionConfig } from 'payload'
import { checkRole } from '../../access/checkRole'
import { isAdminDonasi } from '../../access/isAdminDonasi'

export const FormDonation: CollectionConfig<'form-donation'> = {
  slug: 'form-donation',
  typescript: {
    interface: 'DonationSetting',
  },
  labels: {
    singular: 'Form Donasi',
    plural: 'Form Donasi',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'updatedAt'],
    description:
      'Pusat pengaturan operasional formulir donasi terpadu: nomor rekening bank resmi, QRIS yayasan, opsi alokasi peruntukan donasi, dan nominal preset.',
  },
  access: {
    read: () => true,
    create: isAdminDonasi,
    update: isAdminDonasi,
    delete: isAdminDonasi,
  },
  fields: [
    {
      name: 'title',
      label: 'Nama Konfigurasi / Judul Form',
      type: 'text',
      defaultValue: 'Pengaturan Utama Portal Donasi Terpadu',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        // ── TAB 1: HEADER & TEKS FORMULIR ───────────────────────────────────
        {
          label: 'Teks Formulir & Kontak',
          fields: [
            {
              name: 'badge',
              label: 'Badge Header Form',
              type: 'text',
              defaultValue: 'Portal Donasi Terpadu',
            },
            {
              name: 'heading',
              label: 'Judul Utama Form',
              type: 'text',
              defaultValue: 'Salurkan Amal Jariyah Anda',
            },
            {
              name: 'description',
              label: 'Deskripsi / Sub-judul Form',
              type: 'textarea',
              defaultValue:
                'Dikelola secara amanah, transparan, dan profesional untuk pengembangan pendidikan tinggi Kampus ADB & Kampus STAI Sabilu Salam Bandung, serta aksi sosial berkelanjutan.',
            },
            {
              name: 'cardStyle',
              label: 'Gaya Desain Kartu Form',
              type: 'select',
              defaultValue: 'modern',
              options: [
                { label: 'Modern Clean (Border Lembut + Shadow Halus)', value: 'modern' },
                { label: 'Gradient Elegan (Aksen Card Mewah)', value: 'gradient' },
                { label: 'Border Only (Minimalis Ramping)', value: 'border' },
              ],
            },
            {
              name: 'whatsappNumber',
              label: 'Nomor WhatsApp Hotline Konfirmasi (Format: 628...)',
              type: 'text',
              defaultValue: '6281234567890',
            },
            {
              name: 'whatsappButtonText',
              label: 'Teks Tombol WhatsApp',
              type: 'text',
              defaultValue: 'Konfirmasi Donasi via WhatsApp',
            },
          ],
        },

        // ── TAB 2: REKENING BANK & QRIS ─────────────────────────────────────
        {
          label: 'Rekening Bank & QRIS',
          fields: [
            {
              name: 'bankAccounts',
              label: 'Daftar Rekening Bank Resmi',
              type: 'array',
              labels: {
                singular: 'Rekening Bank',
                plural: 'Daftar Rekening Bank',
              },
              defaultValue: [
                {
                  key: 'bsi',
                  bank: 'Bank Syariah Indonesia (BSI)',
                  accountNumber: '7190012345',
                  accountHolder: 'Yayasan Insan Priangan',
                  badge: 'Syariah',
                },
                {
                  key: 'mandiri',
                  bank: 'Bank Mandiri',
                  accountNumber: '1310023456789',
                  accountHolder: 'Yayasan Insan Priangan',
                  badge: 'Nasional',
                },
                {
                  key: 'bca',
                  bank: 'Bank Central Asia (BCA)',
                  accountNumber: '0081234567',
                  accountHolder: 'Yayasan Insan Priangan',
                  badge: 'Swasta',
                },
              ],
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'key',
                      label: 'Kode Bank (Kecil, tanpa spasi)',
                      type: 'text',
                      required: true,
                      admin: { width: '25%' },
                    },
                    {
                      name: 'bank',
                      label: 'Nama Bank',
                      type: 'text',
                      required: true,
                      admin: { width: '40%' },
                    },
                    {
                      name: 'badge',
                      label: 'Badge Tipe (Syariah / Nasional)',
                      type: 'text',
                      admin: { width: '35%' },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'accountNumber',
                      label: 'Nomor Rekening',
                      type: 'text',
                      required: true,
                      admin: { width: '50%' },
                    },
                    {
                      name: 'accountHolder',
                      label: 'Atas Nama Rekening',
                      type: 'text',
                      required: true,
                      admin: { width: '50%' },
                    },
                  ],
                },
              ],
            },
            {
              name: 'qrisImage',
              label: 'Gambar / Barcode QRIS Resmi',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'qrisTitle',
              label: 'Judul Pembayaran QRIS',
              type: 'text',
              defaultValue: 'QRIS Standar Pembayaran Nasional (NMID)',
            },
            {
              name: 'qrisDescription',
              label: 'Keterangan QRIS',
              type: 'textarea',
              defaultValue:
                'Dapat dipindai melalui seluruh aplikasi mobile banking (BSI, Mandiri, BCA, BRI, BNI) dan dompet digital (GoPay, OVO, Dana, LinkAja, ShopeePay).',
            },
          ],
        },

        // ── TAB 3: OPSI PERUNTUKAN ALOKASI DONASI ───────────────────────────
        {
          label: 'Peruntukan Alokasi',
          fields: [
            {
              name: 'allocations',
              label: 'Daftar Dropdown Alokasi Peruntukan',
              type: 'array',
              labels: {
                singular: 'Pilihan Alokasi',
                plural: 'Daftar Alokasi Donasi',
              },
              defaultValue: [
                {
                  value: 'dana-abadi-beasiswa',
                  label: 'Dana Abadi Pendidikan & Beasiswa Mahasiswa',
                  description:
                    'Disalurkan 100% untuk biaya SPP/UKT dan sarana belajar mahasiswa dhuafa berprestasi di Kampus ADB dan Kampus STAI Sabilu Salam Bandung.',
                },
                {
                  value: 'sarana-kampus',
                  label: 'Pengembangan Sarana & Laboratorium Digital Kampus',
                  description:
                    'Alokasi fasilitas riset komputer dan sarana digital di Kampus ADB dan Kampus STAI Sabilu Salam Bandung.',
                },
                {
                  value: 'rumah-baca',
                  label: 'Rumah Baca & Literasi Sains Santri',
                  description:
                    'Pengadaan buku referensi ilmiah, internet edukasi, dan kelas literasi santri Priangan.',
                },
                {
                  value: 'sosial-kemanusiaan',
                  label: 'Layanan Sosial & Tanggap Bencana Kemanusiaan',
                  description:
                    'Logistik tanggap darurat bencana IPF Quick Response dan santunan keluarga prasejahtera Jawa Barat.',
                },
                {
                  value: 'lainnya',
                  label: 'Alokasi Khusus / Kebutuhan Lainnya',
                  description:
                    'Memberikan kebebasan bagi donatur untuk menuliskan peruntukan dana sesuai preferensi pada catatan formulir.',
                },
              ],
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'value',
                      label: 'Slug Nilai (Kode Unik)',
                      type: 'text',
                      required: true,
                      admin: { width: '30%' },
                    },
                    {
                      name: 'label',
                      label: 'Nama Alokasi (Tampil di Dropdown)',
                      type: 'text',
                      required: true,
                      admin: { width: '70%' },
                    },
                  ],
                },
                {
                  name: 'description',
                  label: 'Deskripsi Keterangan Alokasi',
                  type: 'textarea',
                  required: true,
                },
              ],
            },
          ],
        },

        // ── TAB 4: NOMINAL PRESET & MINIMUM ────────────────────────────────
        {
          label: 'Preset Nominal & Minimum',
          fields: [
            {
              name: 'presets',
              label: 'Tombol Cepat Pilihan Nominal Donasi (Rp)',
              type: 'array',
              labels: {
                singular: 'Nominal Preset',
                plural: 'Daftar Nominal Preset',
              },
              defaultValue: [
                { amount: 50000 },
                { amount: 100000 },
                { amount: 250000 },
                { amount: 500000 },
                { amount: 1000000 },
              ],
              fields: [
                {
                  name: 'amount',
                  label: 'Nominal Rupiah (Rp)',
                  type: 'number',
                  required: true,
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'minAmount',
                  label: 'Nominal Donasi Minimum (Rp)',
                  type: 'number',
                  defaultValue: 10000,
                  admin: {
                    width: '50%',
                    description: 'Batas minimal transfer donasi (default: 10000).',
                  },
                },
                {
                  name: 'customNominalPlaceholder',
                  label: 'Placeholder Input Nominal Manual',
                  type: 'text',
                  defaultValue: 'Contoh: 1.500.000',
                  admin: {
                    width: '50%',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
