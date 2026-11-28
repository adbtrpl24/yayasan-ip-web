import type { Access, Where } from 'payload'
import { checkRole } from './checkRole'

/**
 * Hak membaca postingan berita:
 * - Super Admin & Admin Konten: membaca seluruh berita (status draft, published, dll)
 * - Kontributor: membaca berita published ATAU draf miliknya sendiri (authors contains user.id)
 * - Publik / User lain: hanya dapat membaca postingan berstatus published
 */
export const canReadPost: Access = ({ req: { user } }) => {
  if (checkRole(['admin_konten'], user)) {
    return true
  }

  if (checkRole(['kontributor'], user) && user?.id) {
    const where: Where = {
      or: [
        {
          _status: {
            equals: 'published',
          },
        },
        {
          authors: {
            contains: user.id,
          },
        },
      ],
    }
    return where
  }

  return {
    _status: {
      equals: 'published',
    },
  }
}
