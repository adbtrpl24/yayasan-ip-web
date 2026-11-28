import type { CollectionConfig, TextField } from 'payload'

import {
  BlockquoteFeature,
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { checkRole } from '../../access/checkRole'
import { isAdminKonten } from '../../access/isAdminKonten'
import { canCreatePost } from '../../access/canCreatePost'
import { canReadPost } from '../../access/canReadPost'
import { canReadPostVersions } from '../../access/canReadPostVersions'
import { canUpdatePost } from '../../access/canUpdatePost'
import { Banner } from '../../blocks/Banner/config'
import { Code } from '../../blocks/Code/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { populateAuthors } from './hooks/populateAuthors'
import { revalidateDelete, revalidatePost } from './hooks/revalidatePost'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField } from 'payload'

export const Posts: CollectionConfig<'posts'> = {
  slug: 'posts',
  labels: {
    singular: 'Berita',
    plural: 'Berita',
  },
  access: {
    create: canCreatePost,
    delete: isAdminKonten,
    read: canReadPost,
    readVersions: canReadPostVersions,
    update: canUpdatePost,
  },
  // This config controls what's populated by default when a post is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'posts'>
  defaultPopulate: {
    title: true,
    slug: true,
    categories: true,
    editorialStatus: true,
    submissionAction: true,
    revisionNotes: true,
    reviewedBy: true,
    reviewedAt: true,
    meta: {
      image: true,
      description: true,
    },
    publishedAt: true,
  },
  admin: {
    defaultColumns: ['title', 'editorialStatus', 'categories', 'publishedAt', 'updatedAt'],
    hidden: ({ user }) => !checkRole(['admin_konten', 'kontributor'], user),
    livePreview: {
      url: ({ data }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'posts',
        }),
    },
    preview: (data) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'posts',
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      label: 'Judul Berita',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'content',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                    BlockquoteFeature(),
                    BlocksFeature({ blocks: [Banner, Code, MediaBlock] }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                    HorizontalRuleFeature(),
                  ]
                },
              }),
              label: false,
              required: true,
            },
          ],
          label: 'Content',
        },
        {
          fields: [
            {
              name: 'relatedPosts',
              type: 'relationship',
              admin: {
                position: 'sidebar',
              },
              filterOptions: ({ id }) => {
                return {
                  id: {
                    not_in: [id],
                  },
                }
              },
              hasMany: true,
              relationTo: 'posts',
            },
            {
              name: 'categories',
              type: 'relationship',
              admin: {
                position: 'sidebar',
              },
              hasMany: true,
              relationTo: 'categories',
            },
          ],
          label: 'Meta',
        },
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
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'editorialWorkflowCard',
      type: 'ui',
      admin: {
        position: 'sidebar',
        components: {
          Field: '@/collections/Posts/components/EditorialWorkflowCard#EditorialWorkflowCard',
        },
      },
    },
    {
      name: 'editorialStatus',
      label: 'Status Meja Redaksi (Resmi)',
      type: 'radio',
      defaultValue: 'draft',
      admin: {
        position: 'sidebar',
        layout: 'horizontal',
        description:
          'Keputusan verifikasi redaksi. Hanya dapat diubah oleh Admin Konten / Super Admin.',
        // Disembunyikan dari Kontributor sehingga tidak ada tampilan dropdown disabled yang kaku
        condition: (data, siblingData, { user }) => checkRole(['admin_konten'], user),
      },
      access: {
        // Kontributor dilarang mengubah langsung status verifikasi naskah
        update: ({ req: { user } }) => checkRole(['admin_konten'], user),
      },
      options: [
        {
          label: '📝 Draf',
          value: 'draft',
        },
        {
          label: '⏳ Tinjau',
          value: 'submitted',
        },
        {
          label: '⚠️ Revisi',
          value: 'revision_needed',
        },
        {
          label: '✅ Setujui',
          value: 'approved',
        },
      ],
    },
    {
      name: 'submissionAction',
      label: 'Aksi Pengajuan Penulis',
      type: 'select',
      defaultValue: 'draft',
      admin: {
        position: 'sidebar',
        // Dikelola langsung melalui Button Toggle interaktif pada Dashboard Card di atas
        hidden: true,
      },
      options: [
        {
          label: 'Draf Pribadi',
          value: 'draft',
        },
        {
          label: 'Ajukan ke Meja Redaksi',
          value: 'submit',
        },
        {
          label: 'Tarik Naskah ke Draf',
          value: 'withdraw',
        },
      ],
    },
    {
      name: 'revisionNotes',
      label: 'Catatan Revisi dari Meja Redaksi',
      type: 'textarea',
      admin: {
        position: 'sidebar',
        description:
          'Tuliskan poin arahan perbaikan untuk penulis di sini jika status naskah Perlu Revisi.',
        placeholder: 'Tuliskan catatan perbaikan konkret untuk penulis di sini...',
        // Hanya editor yang mengisi textarea ini. Penulis melihat catatan dalam kotak alert di Dashboard Card
        condition: (data, siblingData, { user }) => checkRole(['admin_konten'], user),
      },
      access: {
        update: ({ req: { user } }) => checkRole(['admin_konten'], user),
      },
    },
    {
      name: 'reviewedBy',
      label: 'Diverifikasi Oleh',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: 'Staf meja redaksi yang memverifikasi atau menyetujui artikel ini.',
        condition: (data, siblingData, { user }) => checkRole(['admin_konten'], user),
      },
      access: {
        update: ({ req: { user } }) => checkRole(['admin_konten'], user),
      },
    },
    {
      name: 'reviewedAt',
      label: 'Waktu Verifikasi Redaksi',
      type: 'date',
      admin: {
        position: 'sidebar',
        readOnly: true,
        condition: (data, siblingData, { user }) => checkRole(['admin_konten'], user),
      },
      access: {
        update: () => false,
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        position: 'sidebar',
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === 'published' && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
    {
      name: 'authors',
      type: 'relationship',
      admin: {
        position: 'sidebar',
      },
      hasMany: true,
      relationTo: 'users',
      defaultValue: ({ user }: { user?: any }) => (user ? [user.id] : []),
      access: {
        // Hanya admin konten & superadmin yang dapat mengubah penulis artikel
        update: ({ req: { user } }) => checkRole(['admin_konten'], user),
      },
    },
    // This field is only used to populate the user data via the `populateAuthors` hook
    // This is because the `user` collection has access control locked to protect user privacy
    // GraphQL will also not return mutated user data that differs from the underlying schema
    {
      name: 'populatedAuthors',
      type: 'array',
      access: {
        update: () => false,
      },
      admin: {
        disabled: true,
        readOnly: true,
      },
      fields: [
        {
          name: 'id',
          type: 'text',
        },
        {
          name: 'name',
          type: 'text',
        },
      ],
    },
    slugField({
      overrides: (rowField) => {
        const slugInput = rowField.fields[1] as TextField
        if (slugInput && slugInput.admin) {
          slugInput.admin.description =
            'Slug URL berita ini. URL publik: /berita/[slug] (contoh: nama-berita-disini)'
        }
        return rowField
      },
    }),
  ],
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        const user = req?.user
        if (!user) return data

        const isKontributor =
          checkRole(['kontributor'], user) && !checkRole(['admin_konten'], user)

        if (isKontributor) {
          // 1. Kontributor DILARANG mempublikasikan langsung
          if (data?._status === 'published' || (data as any)?._status === 'schedulePublish') {
            throw new Error(
              'Kontributor tidak memiliki izin mempublikasikan artikel secara langsung. Silakan gunakan tombol toggle "Ajukan Naskah ke Meja Redaksi" pada panel Status Verifikasi Naskah.',
            )
          }

          // 2. Kontributor tidak dapat menandai artikel sebagai Disetujui
          if (data?.editorialStatus === 'approved') {
            throw new Error(
              'Kontributor tidak memiliki wewenang menandai artikel sebagai Disetujui. Keputusan verifikasi berada di bawah wewenang Admin Konten.',
            )
          }

          // 3. Tangani Aksi Pengajuan / Penarikan dari Kontributor
          if (data?.submissionAction === 'submit') {
            data.editorialStatus = 'submitted'
            data.submissionAction = 'draft' // Reset kembali setelah diajukan
          } else if (
            data?.submissionAction === 'withdraw' &&
            data?.editorialStatus === 'submitted'
          ) {
            data.editorialStatus = 'draft'
            data.submissionAction = 'draft' // Reset kembali setelah ditarik
          }

          // Pastikan status dokumen Payload tetap draft
          if (data) {
            data._status = 'draft'
          }

          // 4. Pada saat membuat baru, otomatis tetapkan kontributor sebagai penulis jika belum diisi
          if (operation === 'create') {
            if (!data.authors || (Array.isArray(data.authors) && data.authors.length === 0)) {
              data.authors = [user.id]
            }
          }
        }

        // 5. Logika untuk Admin Konten & Super Admin
        const isAdmin = checkRole(['admin_konten'], user)
        if (isAdmin) {
          // Jika admin mengubah status menjadi revision_needed atau approved, otomatis rekam verifikator & tanggal
          if (
            data?.editorialStatus &&
            (data.editorialStatus === 'revision_needed' || data.editorialStatus === 'approved')
          ) {
            data.reviewedBy = user.id
            data.reviewedAt = new Date().toISOString()
          }

          // Jika admin mempublikasikan artikel, otomatis sinkronkan editorialStatus ke 'approved' & rekam reviewer
          if (data?._status === 'published') {
            data.editorialStatus = 'approved'
            data.reviewedBy = user.id
            data.reviewedAt = new Date().toISOString()
          }
        }

        return data
      },
    ],
    afterChange: [revalidatePost],
    afterRead: [populateAuthors],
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
