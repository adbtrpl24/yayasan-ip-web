import type { Block } from 'payload'

export const CardInfoBlock: Block = {
  slug: 'cardInfo',
  interfaceName: 'CardInfoBlock',
  labels: {
    singular: 'Info Cards (Daftar Kartu)',
    plural: 'Info Cards (Daftar Kartu)',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Judul Utama',
      admin: {
        placeholder: 'Contoh: Fitur Unggulan Kami, Langkah-Langkah, Pilar Program',
      },
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'badge',
          type: 'text',
          label: 'Badge Kecil (Opsional)',
          admin: {
            width: '50%',
            placeholder: 'Contoh: Program Aktif, Unggulan',
          },
        },
        {
          name: 'icon',
          type: 'select',
          label: 'Icon Header',
          defaultValue: 'GraduationCap',
          admin: {
            width: '50%',
          },
          options: [
            { label: 'Topi Toga (Pendidikan)', value: 'GraduationCap' },
            { label: 'Perisai Centang (Legalitas / Amanah)', value: 'ShieldCheck' },
            { label: 'Jabat Tangan (Kemitraan / Sosial)', value: 'HeartHandshake' },
            { label: 'Hati (Kebaikan / Donasi)', value: 'Heart' },
            { label: 'Buku Terbuka (Literasi / Sains)', value: 'BookOpen' },
            { label: 'Gedung / Kampus', value: 'Building' },
            { label: 'Bintang / Kilau', value: 'Sparkles' },
            { label: 'Piala / Prestasi', value: 'Award' },
            { label: 'Komunitas / Dermawan', value: 'Users' },
            { label: 'Koin / Finansial', value: 'Coins' },
            { label: 'Informasi', value: 'Info' },
          ],
        },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Deskripsi / Pengantar Singkat (Opsional)',
      admin: {
        placeholder: 'Deskripsi singkat yang tampil di bawah judul (opsional).',
      },
    },
    {
      name: 'layoutStyle',
      type: 'select',
      label: 'Gaya Tampilan (Layout)',
      defaultValue: 'grid',
      options: [
        { label: 'Grid Responsif (2–3 Kolom, cocok untuk banyak item)', value: 'grid' },
        { label: 'Card Compact / Kolom Bertingkat (cocok untuk sidebar)', value: 'card' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      label: 'Daftar Item',
      minRows: 1,
      labels: {
        singular: 'Item',
        plural: 'Daftar Item',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'badgeType',
              type: 'select',
              label: 'Tipe Penanda',
              defaultValue: 'number',
              admin: {
                width: '33%',
              },
              options: [
                { label: 'Nomor Urut', value: 'number' },
                { label: 'Icon', value: 'icon' },
                { label: 'Titik / Dot', value: 'dot' },
              ],
            },
            {
              name: 'customNumber',
              type: 'text',
              label: 'Teks Penanda (Misal: 1, 01, A)',
              admin: {
                width: '33%',
                condition: (_, siblingData) => siblingData?.badgeType === 'number',
              },
            },
            {
              name: 'icon',
              type: 'select',
              label: 'Pilihan Icon Item',
              defaultValue: 'GraduationCap',
              admin: {
                width: '33%',
                condition: (_, siblingData) => siblingData?.badgeType === 'icon',
              },
              options: [
                { label: 'Pendidikan (GraduationCap)', value: 'GraduationCap' },
                { label: 'Buku (BookOpen)', value: 'BookOpen' },
                { label: 'Hati (Heart)', value: 'Heart' },
                { label: 'Amal (HeartHandshake)', value: 'HeartHandshake' },
                { label: 'Perisai (ShieldCheck)', value: 'ShieldCheck' },
                { label: 'Gedung (Building)', value: 'Building' },
                { label: 'Sains (Sparkles)', value: 'Sparkles' },
                { label: 'Piala (Award)', value: 'Award' },
                { label: 'Komunitas / Orang (Users)', value: 'Users' },
                { label: 'Koin (Coins)', value: 'Coins' },
                { label: 'Informasi (Info)', value: 'Info' },
                { label: 'Centang (CheckCircle)', value: 'CheckCircle' },
              ],
            },
            {
              name: 'color',
              type: 'select',
              label: 'Warna Aksen Penanda',
              defaultValue: 'emerald',
              admin: {
                width: '34%',
              },
              options: [
                { label: 'Emerald (Hijau)', value: 'emerald' },
                { label: 'Primary (Biru Utama)', value: 'primary' },
                { label: 'Amber (Oranye / Emas)', value: 'amber' },
                { label: 'Blue (Biru)', value: 'blue' },
                { label: 'Purple (Ungu)', value: 'purple' },
                { label: 'Rose (Merah Muda)', value: 'rose' },
              ],
            },
          ],
        },
        {
          name: 'title',
          type: 'text',
          label: 'Judul Item',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Penjelasan Item',
          required: true,
        },
      ],
    },
  ],
}
