import type { Block } from 'payload'

export const FAQBlock: Block = {
  slug: 'faq',
  interfaceName: 'FAQBlock',
  labels: {
    singular: 'FAQ (Accordion)',
    plural: 'FAQ (Accordion)',
  },
  fields: [
    {
      name: 'heading',
      label: 'Judul Section FAQ',
      type: 'text',
      required: true,
      defaultValue: 'Pertanyaan Umum (FAQ)',
      admin: {
        placeholder: 'Contoh: Pertanyaan Umum (FAQ) Donasi',
      },
    },
    {
      name: 'description',
      label: 'Deskripsi / Pengantar Singkat (Opsional)',
      type: 'textarea',
      admin: {
        placeholder: 'Penjelasan singkat yang tampil di bawah judul (opsional).',
      },
    },
    {
      name: 'items',
      label: 'Daftar Pertanyaan & Jawaban',
      type: 'array',
      minRows: 1,
      labels: {
        singular: 'Pertanyaan',
        plural: 'Daftar Pertanyaan',
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'question',
          label: 'Pertanyaan',
          type: 'text',
          required: true,
        },
        {
          name: 'answer',
          label: 'Jawaban',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
}
