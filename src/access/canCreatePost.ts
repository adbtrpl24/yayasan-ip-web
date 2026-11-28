import type { Access } from 'payload'
import { checkRole } from './checkRole'

/**
 * Hak membuat berita: Super Admin, Admin Konten, dan Kontributor.
 */
export const canCreatePost: Access = ({ req: { user } }) => {
  return checkRole(['admin_konten', 'kontributor'], user)
}
