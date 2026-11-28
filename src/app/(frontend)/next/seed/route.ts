import { createLocalReq, getPayload } from 'payload'
import { seed } from '@/endpoints/seed'
import config from '@payload-config'
import { headers } from 'next/headers'

export const maxDuration = 120 // Allow sufficient time for seeding images and collections

export async function POST(): Promise<Response> {
  const payload = await getPayload({ config })
  const requestHeaders = await headers()

  // Authenticate by passing request headers
  const { user } = await payload.auth({ headers: requestHeaders })
  const { totalDocs: usersCount } = await payload.count({ collection: 'users' })

  // Cek otorisasi:
  // 1. Jika database masih kosong (usersCount === 0), izinkan seeding inisialisasi awal.
  // 2. Jika database sudah ada user, wajib user yang sedang login atau gunakan token Bearer rahasia.
  const authHeader = requestHeaders.get('authorization')
  const cronSecret = process.env.CRON_SECRET
  const previewSecret = process.env.PREVIEW_SECRET

  const isSecretMatch =
    (cronSecret && authHeader === `Bearer ${cronSecret}`) ||
    (previewSecret && authHeader === `Bearer ${previewSecret}`)

  if (usersCount > 0 && !user && !isSecretMatch) {
    return Response.json(
      {
        error:
          'Akses ditolak. Database sudah memiliki pengguna. Silakan login sebagai Super Admin untuk melakukan seeding ulang.',
      },
      { status: 403 },
    )
  }

  try {
    const payloadReq = await createLocalReq({ user: user || undefined }, payload)
    await seed({ payload, req: payloadReq })

    return Response.json({
      success: true,
      message: 'Database Yayasan Insan Priangan berhasil di-seed!',
    })
  } catch (e: any) {
    payload.logger.error({ err: e, message: 'Error seeding data' })
    return Response.json(
      {
        error: e?.message || 'Terjadi kesalahan saat melakukan seeding data.',
      },
      { status: 500 },
    )
  }
}

export async function GET(): Promise<Response> {
  const payload = await getPayload({ config })
  const { totalDocs: usersCount } = await payload.count({ collection: 'users' })

  // Jika database baru (belum ada user sama sekali), GET juga dapat menginisialisasi
  if (usersCount === 0) {
    try {
      const payloadReq = await createLocalReq({}, payload)
      await seed({ payload, req: payloadReq })

      return Response.json({
        success: true,
        message: 'Database baru yang kosong berhasil diinisialisasi dan di-seed!',
      })
    } catch (e: any) {
      payload.logger.error({ err: e, message: 'Error auto-seeding empty database' })
      return Response.json({ error: e?.message || 'Gagal inisialisasi database' }, { status: 500 })
    }
  }

  return Response.json({
    status: 'ready',
    message:
      'Endpoint seeder Yayasan Insan Priangan aktif. Kirimkan permintaan POST untuk menjalankan seeding ulang.',
  })
}
