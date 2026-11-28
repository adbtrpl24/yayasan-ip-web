import fs from 'fs'
import path from 'path'
import 'dotenv/config'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { seed } from './index'

/**
 * Seeder hanya boleh berjalan di atas database kosong.
 * Data demo bisa berubah-ubah, jadi seeding selalu dimulai dari file .db baru
 * agar tidak ada sisa dokumen/relasi lama yang membuat data demo tidak konsisten.
 */
function assertFreshDatabase() {
  const databaseUrl = process.env.DATABASE_URL || 'file:./insanprianganweb.db'

  // Guard ini hanya relevan untuk adapter SQLite berbasis file
  if (!databaseUrl.startsWith('file:')) return

  const dbFile = path.resolve(process.cwd(), databaseUrl.slice('file:'.length))

  if (!fs.existsSync(dbFile)) return

  console.error(
    [
      '',
      '❌ Seeding dibatalkan: file database sudah ada.',
      `   Ditemukan: ${dbFile}`,
      '',
      '   `pnpm seed` kini hanya boleh dijalankan dari database baru (fresh start).',
      '   Hapus dulu file database, lalu jalankan ulang:',
      '',
      '     rm -f insanprianganweb.db insanprianganweb.db-shm insanprianganweb.db-wal',
      '     pnpm seed',
      '',
    ].join('\n'),
  )
  process.exit(1)
}

async function run() {
  assertFreshDatabase()

  console.log('🌱 Menyiapkan payload untuk seeding database...')
  const payload = await getPayload({ config: configPromise })
  await seed({ payload })
  console.log('✅ Proses seeding database selesai dengan sukses!')
  process.exit(0)
}

run().catch((err) => {
  console.error('❌ Gagal menjalankan seeding database:', err)
  process.exit(1)
})
