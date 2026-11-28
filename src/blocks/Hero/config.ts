import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { linkGroup } from '@/fields/linkGroup'

export const HeroBlock: Block = {
  slug: 'heroBlock',
  interfaceName: 'HeroBlock',
  labels: {
    singular: 'Hero Banner',
    plural: 'Hero Banners',
  },
  fields: [
    {
      name: 'layoutStyle',
      label: 'Tipe Tata Letak Hero',
      type: 'select',
      defaultValue: 'background',
      options: [
        { label: 'Foto Background Penuh (Full Background with Overlay)', value: 'background' },
        { label: 'Split 2 Kolom (Teks & Foto Berdampingan)', value: 'split' },
        { label: 'Minimalis Tengah (Center Content)', value: 'center' },
      ],
      required: true,
    },
    {
      name: 'splitPosition',
      label: 'Posisi Foto (Khusus Split 2 Kolom)',
      type: 'select',
      defaultValue: 'right',
      options: [
        { label: 'Foto di Kanan, Teks di Kiri', value: 'right' },
        { label: 'Foto di Kiri, Teks di Kanan', value: 'left' },
      ],
      admin: {
        condition: (_, siblingData) => siblingData?.layoutStyle === 'split',
      },
    },
    {
      name: 'textPosition',
      label: 'Perataan & Posisi Teks',
      type: 'select',
      defaultValue: 'left',
      options: [
        { label: 'Rata Kiri', value: 'left' },
        { label: 'Rata Tengah (Center)', value: 'center' },
        { label: 'Rata Kanan', value: 'right' },
      ],
    },
    {
      name: 'textColorTheme',
      label: 'Warna / Kontras Teks Utama',
      type: 'select',
      defaultValue: 'light',
      options: [
        { label: 'Light (Teks Terang / Putih untuk Background Gelap)', value: 'light' },
        { label: 'Dark (Teks Gelap untuk Background Terang)', value: 'dark' },
      ],
      admin: {
        condition: (_, siblingData) => siblingData?.layoutStyle === 'background',
      },
    },
    {
      name: 'richText',
      label: 'Teks & Judul Hero',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
      required: true,
    },
    {
      name: 'media',
      label: 'Media Gambar / Foto Hero',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),
  ],
}
