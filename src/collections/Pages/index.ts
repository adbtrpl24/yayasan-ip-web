import type { CollectionConfig, TextField } from 'payload'

import { checkRole } from '../../access/checkRole'
import { isAdminKonten } from '../../access/isAdminKonten'
import { isAdminKontenOrPublished } from '../../access/isAdminKontenOrPublished'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'
import { pageBlocks } from '@/blocks'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: isAdminKonten,
    delete: isAdminKonten,
    read: isAdminKontenOrPublished,
    update: isAdminKonten,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>`
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    hidden: ({ user }) => !checkRole(['admin_konten'], user),
    livePreview: {
      url: ({ data }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
        }),
    },
    preview: (data) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
      }),
    useAsTitle: 'title',
  },
  fields: [
    // ── MAIN FIELDS (HANYA SATU PANEL UTAMA UNTUK EDIT TITLE & LAYOUT) ───────
    {
      name: 'title',
      label: 'Judul Halaman',
      type: 'text',
      required: true,
    },
    {
      name: 'beritaNotice',
      type: 'ui',
      admin: {
        condition: (data) => data?.slug === 'berita',
        components: {
          Field: '@/collections/Pages/components/BeritaNotice#BeritaNotice',
        },
      },
    },
    {
      name: 'layout',
      label: 'Tata Letak Konten (Blocks)',
      type: 'blocks',
      blocks: pageBlocks, // Termasuk HeroBlock, CallToAction, Content, MediaBlock, Archive
      admin: {
        initCollapsed: true,
      },
      validate: (value: any, { data, siblingData }: any) => {
        const slug = data?.slug || siblingData?.slug
        if (slug === 'berita' || slug === 'donasi') {
          return true
        }
        if (!value || (Array.isArray(value) && value.length === 0)) {
          return 'Layout is required'
        }
        return true
      },
    },

    // ── SIDEBAR FIELDS ──────────────────────────────────────────────────────
    {
      name: 'publishedAt',
      label: 'Tanggal Terbit',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField({
      overrides: (rowField) => {
        const slugInput = rowField.fields[1] as TextField
        if (slugInput && slugInput.admin) {
          slugInput.admin.description =
            'URL slug untuk halaman ini. Slug halaman sistem (berita, donasi) dikunci otomatis dan tidak dapat diubah.'
        }
        return rowField
      },
    }),

    // ── SEO TAB (DIPERTAHANKAN TERPISAH DI BAGIAN BAWAH) ────────────────────
    {
      type: 'tabs',
      tabs: [
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [
      populatePublishedAt,
      ({ data, originalDoc }) => {
        // Lock slug untuk halaman sistem — tidak boleh diubah
        if (originalDoc?.slug === 'berita' && data) {
          data.slug = 'berita'
        }
        if (originalDoc?.slug === 'donasi' && data) {
          data.slug = 'donasi'
        }
        return data
      },
    ],
    beforeDelete: [
      async ({ req, id }) => {
        if (req?.context?.disableRevalidate) {
          return
        }
        const doc = await req.payload.findByID({ collection: 'pages', id })
        if (doc?.slug === 'berita') {
          throw new Error('Halaman berita adalah halaman sistem dan tidak dapat dihapus.')
        }
        if (doc?.slug === 'donasi') {
          throw new Error('Halaman donasi adalah halaman sistem dan tidak dapat dihapus.')
        }
      },
    ],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
