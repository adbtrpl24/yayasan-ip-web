import type { User } from '@/payload-types'

export type UserRole = 'superadmin' | 'admin_konten' | 'admin_donasi' | 'kontributor'

/**
 * Memeriksa apakah user memiliki salah satu role yang diizinkan.
 * Role 'superadmin' secara otomatis selalu lolos (Full Access).
 */
export const checkRole = (
  allRoles: UserRole[] = [],
  user?: User | any | null,
): boolean => {
  if (!user) return false
  const userRoles: string[] = Array.isArray(user.roles) ? user.roles : []
  if (userRoles.includes('superadmin')) return true
  return allRoles.some((role) => userRoles.includes(role))
}
