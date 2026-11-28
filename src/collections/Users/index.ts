import type { CollectionConfig } from 'payload'

import { checkRole } from '../../access/checkRole'
import { isSelfOrSuperAdmin } from '../../access/isSelfOrSuperAdmin'
import { isStaff } from '../../access/isStaff'
import { isSuperAdmin } from '../../access/isSuperAdmin'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Pengguna',
    plural: 'Pengguna',
  },
  access: {
    admin: isStaff,
    create: isSuperAdmin,
    delete: isSuperAdmin,
    read: isSelfOrSuperAdmin,
    update: isSelfOrSuperAdmin,
  },
  admin: {
    defaultColumns: ['name', 'email', 'roles'],
    useAsTitle: 'name',
    hidden: ({ user }) => !checkRole(['superadmin'], user),
  },
  auth: true,
  fields: [
    {
      name: 'name',
      label: 'Nama Lengkap',
      type: 'text',
    },
    {
      name: 'roles',
      label: 'Hak Akses (Roles)',
      type: 'select',
      hasMany: true,
      defaultValue: ['admin_konten'],
      options: [
        { label: 'Super Admin (Akses Penuh)', value: 'superadmin' },
        { label: 'Admin Konten (Kelola Halaman & Berita)', value: 'admin_konten' },
        { label: 'Admin Donasi (Kelola Data & Transaksi Donasi)', value: 'admin_donasi' },
        { label: 'Kontributor (Menulis Draf Berita)', value: 'kontributor' },
      ],
      access: {
        // Hanya superadmin yang dapat mengubah roles pengguna (mencegah eskalasi privilese)
        update: ({ req: { user } }) => checkRole(['superadmin'], user),
      },
    },
  ],
  timestamps: true,
}
