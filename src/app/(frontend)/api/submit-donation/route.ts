import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function POST(req: Request) {
  try {
    const payload = await getPayload({ config: configPromise })
    const contentType = req.headers.get('content-type') || ''

    let donorName = ''
    let donorType = 'personal'
    let graduationYear = ''
    let major = ''
    let organizationName = ''
    let allocation = 'dana-abadi-beasiswa'
    let customAllocation = ''
    let amount = 0
    let isAnonymous = false
    let phone = ''
    let email = ''
    let paymentMethod = 'bsi'
    let message = ''
    let uploadedMediaId: number | string | undefined = undefined

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData()
      donorName = String(formData.get('donorName') || '').trim()
      donorType = String(formData.get('donorType') || 'personal')
      graduationYear = String(formData.get('graduationYear') || '').trim()
      major = String(formData.get('major') || '').trim()
      organizationName = String(formData.get('organizationName') || '').trim()
      allocation = String(formData.get('allocation') || 'dana-abadi-beasiswa')
      customAllocation = String(formData.get('customAllocation') || '').trim()
      amount = Number(formData.get('amount') || 0)
      isAnonymous = formData.get('isAnonymous') === 'true' || formData.get('isAnonymous') === '1'
      phone = String(formData.get('phone') || '').trim()
      email = String(formData.get('email') || '').trim()
      paymentMethod = String(formData.get('paymentMethod') || 'bsi')
      message = String(formData.get('message') || '').trim()

      const file = formData.get('proofOfTransfer') as File | null
      if (file && file.size > 0 && typeof file.arrayBuffer === 'function') {
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        const mediaDoc = await payload.create({
          collection: 'media',
          data: {
            alt: `Bukti Transfer Donasi - ${donorName || 'Anonim'}`,
          },
          file: {
            data: buffer,
            mimetype: file.type || 'image/jpeg',
            name: file.name || `bukti-${Date.now()}.jpg`,
            size: file.size,
          },
        })
        if (mediaDoc) {
          uploadedMediaId = mediaDoc.id
        }
      }
    } else {
      const body = await req.json()
      donorName = String(body.donorName || '').trim()
      donorType = String(body.donorType || 'personal')
      graduationYear = String(body.graduationYear || '').trim()
      major = String(body.major || '').trim()
      organizationName = String(body.organizationName || '').trim()
      allocation = String(body.allocation || 'dana-abadi-beasiswa')
      customAllocation = String(body.customAllocation || '').trim()
      amount = Number(body.amount || 0)
      isAnonymous = Boolean(body.isAnonymous)
      phone = String(body.phone || '').trim()
      email = String(body.email || '').trim()
      paymentMethod = String(body.paymentMethod || 'bsi')
      message = String(body.message || '').trim()
    }

    if (!donorName) {
      return NextResponse.json({ success: false, error: 'Nama donatur wajib diisi.' }, { status: 400 })
    }
    if (!amount || amount < 10000) {
      return NextResponse.json(
        { success: false, error: 'Nominal donasi minimal Rp10.000.' },
        { status: 400 },
      )
    }
    if (!phone) {
      return NextResponse.json(
        { success: false, error: 'Nomor WhatsApp / kontak aktif wajib diisi.' },
        { status: 400 },
      )
    }

    const transaction = await payload.create({
      collection: 'donation-transactions',
      data: {
        donorName,
        donorType: donorType as any,
        alumniDetails:
          donorType === 'alumni'
            ? {
                graduationYear: graduationYear || undefined,
                major: major || undefined,
              }
            : undefined,
        organizationName: donorType === 'organisasi' ? organizationName : undefined,
        allocation: allocation as any,
        customAllocation: customAllocation || undefined,
        amount,
        isAnonymous,
        phone,
        email: email || undefined,
        paymentMethod: paymentMethod as any,
        proofOfTransfer: uploadedMediaId,
        message: message || undefined,
        status: 'pending',
      },
    })

    return NextResponse.json({
      success: true,
      id: transaction.id,
      donorName: isAnonymous ? 'Donatur Anonim' : donorName,
      amount,
      allocation,
      paymentMethod,
    })
  } catch (err: any) {
    console.error('Error in submit-donation route:', err)
    return NextResponse.json(
      { success: false, error: err?.message || 'Terjadi kesalahan sistem saat memproses donasi.' },
      { status: 500 },
    )
  }
}
