import 'dotenv/config'
import configPromise from '@payload-config'
import { getPayload, type Payload, type PayloadRequest } from 'payload'

export async function seedRolesUsers(payloadInstance?: Payload, req?: PayloadRequest) {
  const payload = payloadInstance || (await getPayload({ config: configPromise }))
  payload.logger?.info
    ? payload.logger.info('🌱 Seeding Roles & Users...')
    : console.log('🌱 Seeding Roles & Users...')

  const demoUsers = [
    {
      email: 'superadmin@insanpriangan.org',
      name: 'Dr. H. Ahmad Priangan, M.Ag.',
      password: 'Password123!',
      roles: ['superadmin'] as ('superadmin' | 'admin_konten' | 'admin_donasi' | 'kontributor')[],
    },
    {
      email: 'konten@insanpriangan.org',
      name: 'Siti Nurhaliza, M.Pd.',
      password: 'Password123!',
      roles: ['admin_konten'] as ('superadmin' | 'admin_konten' | 'admin_donasi' | 'kontributor')[],
    },
    {
      email: 'donasi@insanpriangan.org',
      name: 'Rahmat Hidayat, S.E.',
      password: 'Password123!',
      roles: ['admin_donasi'] as ('superadmin' | 'admin_konten' | 'admin_donasi' | 'kontributor')[],
    },
    {
      email: 'kontributor@insanpriangan.org',
      name: 'Asep Saepuloh, S.Sos.',
      password: 'Password123!',
      roles: ['kontributor'] as ('superadmin' | 'admin_konten' | 'admin_donasi' | 'kontributor')[],
    },
  ]

  for (const account of demoUsers) {
    const existing = await payload.find({
      collection: 'users',
      req,
      where: {
        email: {
          equals: account.email,
        },
      },
    })

    if (existing.docs.length > 0) {
      await payload.update({
        collection: 'users',
        id: existing.docs[0].id,
        req,
        data: {
          name: account.name,
          roles: account.roles,
        },
      })
    } else {
      await payload.create({
        collection: 'users',
        req,
        data: account,
      })
    }
  }

  payload.logger?.info
    ? payload.logger.info('✅ Roles & Users seeded successfully!')
    : console.log('✅ Roles & Users seeded successfully!')
}

// Hanya dieksekusi langsung jika dipanggil via CLI
if (process.argv[1] && process.argv[1].includes('seedRolesUsers')) {
  import('dotenv/config').then(() => {
    seedRolesUsers()
      .then(() => process.exit(0))
      .catch((err) => {
        console.error('❌ Error during roles & users seeding:', err)
        process.exit(1)
      })
  })
}
