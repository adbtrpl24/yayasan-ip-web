import type { User } from '@/payload-types'
import { checkRole } from './checkRole'

/**
 * Memeriksa apakah user adalah bagian dari staf internal (memiliki salah satu role).
 * Digunakan untuk izin login ke panel admin Payload (`access.admin`).
 */
export const isStaff = ({ req: { user } }: { req: { user?: User | any | null } }): boolean => {
  return checkRole(['superadmin', 'admin_konten', 'admin_donasi', 'kontributor'], user)
}
