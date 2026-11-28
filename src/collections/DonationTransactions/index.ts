import type { CollectionConfig } from 'payload'
import { anyone } from '../../access/anyone'
import { checkRole } from '../../access/checkRole'
import { isAdminDonasi } from '../../access/isAdminDonasi'

const isAdminDonasiField = ({ req: { user } }: any) => checkRole(['admin_donasi'], user)

export const DonationTransactions: CollectionConfig<'donation-transactions'> = {
  slug: 'donation-transactions',
  labels: {
    singular: 'Transaksi Donasi',
    plural: 'Transaksi Donasi',
  },
  admin: {
    useAsTitle: 'donorName',
    defaultColumns: ['donorName', 'amount', 'allocation', 'paymentMethod', 'status', 'createdAt'],
  },
  access: {
    create: anyone,
    read: anyone,
    update: isAdminDonasi,
    delete: isAdminDonasi,
  },
  fields: [
    {
      name: 'donorName',
      type: 'text',
      required: true,
      label: 'Nama Donatur',
    },
    {
      name: 'donorType',
      type: 'select',
      defaultValue: 'personal',
      required: true,
      label: 'Tipe Donatur',
      options: [
        {
          label: 'Personal (Perorangan / Dermawan)',
          value: 'personal',
        },
        {
          label: 'Alumni (Kampus ADB / Kampus STAI Sabilu Salam Bandung / IPF)',
          value: 'alumni',
        },
        {
          label: 'Organisasi / Korporat / Lembaga Mitra',
          value: 'organisasi',
        },
      ],
    },
    {
      name: 'alumniDetails',
      type: 'group',
      label: 'Rincian Alumni',
      admin: {
        condition: (data) => data?.donorType === 'alumni',
      },
      fields: [
        {
          name: 'graduationYear',
          type: 'text',
          label: 'Tahun Kelulusan / Angkatan',
        },
        {
          name: 'major',
          type: 'text',
          label: 'Program Studi / Institusi Kampus',
        },
      ],
    },
    {
      name: 'organizationName',
      type: 'text',
      label: 'Nama Lembaga / Perusahaan Mitra',
      admin: {
        condition: (data) => data?.donorType === 'organisasi',
      },
    },
    {
      name: 'allocation',
      type: 'select',
      defaultValue: 'dana-abadi-beasiswa',
      required: true,
      label: 'Alokasi Peruntukan Donasi',
      options: [
        {
          label: 'Dana Abadi Pendidikan & Beasiswa Mahasiswa',
          value: 'dana-abadi-beasiswa',
        },
        {
          label: 'Pengembangan Sarana & Laboratorium Digital Kampus',
          value: 'sarana-kampus',
        },
        {
          label: 'Rumah Baca & Literasi Sains Generasi Muda',
          value: 'rumah-baca',
        },
        {
          label: 'Layanan Sosial & Tanggap Bencana Kemanusiaan',
          value: 'sosial-kemanusiaan',
        },
        {
          label: 'Alokasi Khusus / Kebutuhan Lainnya',
          value: 'lainnya',
        },
      ],
    },
    {
      name: 'customAllocation',
      type: 'text',
      label: 'Catatan Khusus Peruntukan Donasi (Opsional)',
      admin: {
        description: 'Catatan fleksibel dari donatur untuk pengkhususan alokasi dana.',
      },
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
      min: 10000,
      label: 'Nominal Donasi (Rp)',
    },
    {
      name: 'isAnonymous',
      type: 'checkbox',
      defaultValue: false,
      label: 'Berdonasi Secara Anonim (Tampil sebagai "Donatur Anonim" di publik)',
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
      label: 'Nomor WhatsApp / HP Aktif',
      access: {
        read: isAdminDonasiField,
      },
    },
    {
      name: 'email',
      type: 'email',
      label: 'Alamat Email (Opsional)',
      access: {
        read: isAdminDonasiField,
      },
    },
    {
      name: 'paymentMethod',
      type: 'select',
      defaultValue: 'bsi',
      required: true,
      label: 'Metode Pembayaran',
      options: [
        {
          label: 'Transfer Bank Syariah Indonesia (BSI)',
          value: 'bsi',
        },
        {
          label: 'Transfer Bank Mandiri',
          value: 'mandiri',
        },
        {
          label: 'Transfer Bank Central Asia (BCA)',
          value: 'bca',
        },
        {
          label: 'QRIS Nasional (Scan Mobile Banking / E-Wallet)',
          value: 'qris',
        },
      ],
    },
    {
      name: 'proofOfTransfer',
      type: 'upload',
      relationTo: 'media',
      label: 'Foto Bukti Transfer',
      access: {
        read: isAdminDonasiField,
      },
    },
    {
      name: 'message',
      type: 'textarea',
      label: 'Doa / Harapan Kebaikan Donatur',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      required: true,
      label: 'Status Verifikasi Transaksi',
      options: [
        {
          label: 'Pending (Menunggu Verifikasi Bank)',
          value: 'pending',
        },
        {
          label: 'Verified (Terverifikasi & Diterima)',
          value: 'verified',
        },
        {
          label: 'Rejected (Ditolak / Tidak Sah)',
          value: 'rejected',
        },
      ],
      access: {
        update: isAdminDonasiField,
      },
    },
  ],
}
