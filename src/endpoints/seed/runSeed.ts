import 'dotenv/config'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { seed } from './index'

/**
 * Seeder hanya boleh berjalan di atas database kosong.
 * Data demo bisa berubah-ubah, jadi seeding selalu dimulai dari database baru
 * agar tidak ada sisa dokumen/relasi lama yang membuat data demo tidak konsisten.
 *
 * Database yang dipakai adalah Postgres (Supabase). Jalankan `pnpm seed` pada
 * project Supabase yang masih kosong, atau kosongkan tabelnya lebih dulu.
 */
async function assertFreshDatabase() {
  const payload = await getPayload({ config: configPromise })

  const existingUsers = await payload.count({ collection: 'users' })

  if (existingUsers.totalDocs > 0) {
    console.error(
      [
        '',
        '❌ Seeding dibatalkan: database sudah berisi data.',
        `   Ditemukan ${existingUsers.totalDocs} dokumen pada koleksi "users".`,
        '',
        '   `pnpm seed` hanya boleh dijalankan pada database baru (fresh start).',
        '   Gunakan project Supabase baru, atau kosongkan tabelnya lebih dulu.',
        '',
      ].join('\n'),
    )
    process.exit(1)
  }

  return payload
}

async function run() {
  console.log('🌱 Menyiapkan payload untuk seeding database...')
  const payload = await assertFreshDatabase()
  await seed({ payload })
  console.log('✅ Proses seeding database selesai dengan sukses!')
  process.exit(0)
}

run().catch((err) => {
  console.error('❌ Gagal menjalankan seeding database:', err)
  process.exit(1)
})
