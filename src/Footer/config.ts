import type { GlobalConfig } from 'payload'

import { checkRole } from '@/access/checkRole'
import { isAdminKonten } from '@/access/isAdminKonten'
import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
    update: isAdminKonten,
  },
  admin: {
    hidden: ({ user }) => !checkRole(['admin_konten'], user),
  },
  fields: [
    {
      name: 'about',
      label: 'Tentang Yayasan & Legalitas',
      type: 'group',
      fields: [
        {
          name: 'description',
          type: 'textarea',
          label: 'Deskripsi Profil Singkat',
          admin: {
            description: 'Opsional. Kosongkan jika tidak ingin menampilkan teks deskripsi profil.',
          },
        },
        {
          name: 'legalText',
          type: 'text',
          label: 'No. SK / Izin Operasional Yayasan',
          admin: {
            description: 'Opsional. Kosongkan jika tidak ingin menampilkan lencana legalitas resmi.',
          },
        },
      ],
    },
    {
      name: 'contact',
      label: 'Kontak & Alamat',
      type: 'group',
      fields: [
        {
          name: 'phone',
          type: 'text',
          label: 'Telepon Kantor',
          admin: {
            description: 'Opsional. Contoh: +62 22 7201234',
          },
        },
        {
          name: 'whatsapp',
          type: 'text',
          label: 'WhatsApp Hotline',
          admin: {
            description: 'Opsional. Contoh: 6281234567890 (hanya tampil jika diisi)',
          },
        },
        {
          name: 'email',
          type: 'email',
          label: 'Email Resmi',
          admin: {
            description: 'Opsional. Contoh: sekretariat@insanpriangan.org',
          },
        },
        {
          name: 'address',
          type: 'textarea',
          label: 'Alamat Sekretariat',
          admin: {
            description: 'Opsional. Kosongkan jika tidak ingin menampilkan alamat kantor.',
          },
        },
        {
          name: 'mapsUrl',
          type: 'text',
          label: 'Tautan Google Maps',
          admin: {
            description: 'Opsional. URL ke lokasi Google Maps yayasan.',
          },
        },
      ],
    },
    {
      name: 'socials',
      label: 'Media Sosial',
      type: 'group',
      fields: [
        {
          name: 'instagram',
          type: 'text',
          label: 'URL / Username Instagram',
          admin: {
            description: 'Opsional. Ikon Instagram hanya muncul jika diisi.',
          },
        },
        {
          name: 'youtube',
          type: 'text',
          label: 'URL YouTube Channel',
          admin: {
            description: 'Opsional. Ikon YouTube hanya muncul jika diisi.',
          },
        },
        {
          name: 'facebook',
          type: 'text',
          label: 'URL Facebook',
          admin: {
            description: 'Opsional. Ikon Facebook hanya muncul jika diisi.',
          },
        },
        {
          name: 'tiktok',
          type: 'text',
          label: 'URL TikTok',
          admin: {
            description: 'Opsional. Ikon TikTok hanya muncul jika diisi.',
          },
        },
      ],
    },
    {
      name: 'navItems',
      label: 'Tautan Navigasi Footer',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 8,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Footer/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
