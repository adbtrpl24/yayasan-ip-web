import type { Access, Where } from 'payload'
import { checkRole } from './checkRole'

/**
 * Hak memperbarui postingan berita:
 * - Super Admin & Admin Konten: berwenang penuh mengedit dan mempublikasikan (publish) seluruh berita.
 * - Kontributor:
 *   1. DILARANG mempublikasikan artikel (_status: 'published' ditolak -> return false).
 *      Mekanisme ini secara otomatis menghilangkan tombol "Publish" pada antarmuka Payload CMS UI (hasPublishPermission = false).
 *   2. Hanya diizinkan memperbarui draf artikel miliknya sendiri (authors contains user.id).
 */
export const canUpdatePost: Access = ({ req: { user }, data }) => {
  // Super Admin dan Admin Konten memiliki wewenang penuh
  if (checkRole(['admin_konten'], user)) {
    return true
  }

  // Kontributor
  if (checkRole(['kontributor'], user) && user?.id) {
    // Jika ada upaya untuk mempublikasikan (status 'published' atau 'schedulePublish'), tolak!
    if (data?._status === 'published' || (data as any)?._status === 'schedulePublish') {
      return false
    }

    // Hanya boleh mengedit dokumen miliknya sendiri
    const where: Where = {
      authors: {
        contains: user.id,
      },
    }
    return where
  }

  return false
}
