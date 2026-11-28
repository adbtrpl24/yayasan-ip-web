import type { GlobalConfig } from 'payload'

import { checkRole } from '@/access/checkRole'
import { isAdminKonten } from '@/access/isAdminKonten'
import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
    update: isAdminKonten,
  },
  admin: {
    hidden: ({ user }) => !checkRole(['admin_konten'], user),
  },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
        {
          name: 'hasSubmenu',
          type: 'checkbox',
          label: 'Tampilkan sebagai Dropdown',
          defaultValue: false,
        },
        {
          name: 'childrenLinks',
          type: 'array',
          label: 'Sub-Menu Items',
          admin: {
            condition: (_, siblingData) => Boolean(siblingData?.hasSubmenu),
          },
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
              label: 'Label',
            },
            {
              name: 'url',
              type: 'text',
              required: true,
              label: 'URL',
            },
            {
              name: 'newTab',
              type: 'checkbox',
              defaultValue: false,
              label: 'Buka di tab baru',
            },
          ],
        },
      ],
      maxRows: 8,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
