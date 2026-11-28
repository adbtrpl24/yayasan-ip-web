import type { Access } from 'payload'
import { checkRole } from './checkRole'

export const isAdminKontenOrPublished: Access = ({ req: { user } }) => {
  if (checkRole(['admin_konten'], user as any)) {
    return true
  }

  return {
    _status: {
      equals: 'published',
    },
  }
}
