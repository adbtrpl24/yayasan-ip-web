import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { checkRole } from '../access/checkRole'
import { isAdminKonten } from '../access/isAdminKonten'
import { slugField } from 'payload'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: {
    singular: 'Kategori Berita',
    plural: 'Kategori Berita',
  },
  access: {
    create: isAdminKonten,
    delete: isAdminKonten,
    read: anyone,
    update: isAdminKonten,
  },
  admin: {
    useAsTitle: 'title',
    hidden: ({ user }) => !checkRole(['admin_konten'], user),
  },
  fields: [
    {
      name: 'title',
      label: 'Nama Kategori',
      type: 'text',
      required: true,
    },
    slugField({
      position: undefined,
    }),
  ],
}
