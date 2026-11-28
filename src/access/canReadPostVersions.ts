import type { Access, Where } from 'payload'
import { checkRole } from './checkRole'

/**
 * Hak membaca versi riwayat postingan berita:
 * - Super Admin & Admin Konten: membaca seluruh versi
 * - Kontributor: hanya membaca versi untuk postingan miliknya sendiri
 */
export const canReadPostVersions: Access = ({ req: { user } }) => {
  if (checkRole(['admin_konten'], user)) {
    return true
  }

  if (checkRole(['kontributor'], user) && user?.id) {
    const where: Where = {
      'version.authors': {
        contains: user.id,
      },
    }
    return where
  }

  return false
}
