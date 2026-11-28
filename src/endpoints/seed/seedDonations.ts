import configPromise from '@payload-config'
import { getPayload, type Payload, type PayloadRequest } from 'payload'

function textNode(text: string, format = 0) {
  return {
    type: 'text',
    text,
    detail: 0,
    format,
    mode: 'normal',
    style: '',
    version: 1,
  }
}

function headingNode(text: string, tag: 'h1' | 'h2' | 'h3', format = 0) {
  return {
    type: 'heading',
    tag,
    format: '',
    indent: 0,
    version: 1,
    children: [textNode(text, format)],
  }
}

function paragraphNode(text: string) {
  return {
    type: 'paragraph',
    format: '',
    indent: 0,
    version: 1,
    children: [textNode(text)],
  }
}

function richTextRoot(...children: object[]) {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children,
    },
  }
}

export async function seedDonations(
  payloadInstance?: Payload,
  defaultThumbnailId?: number | string,
  req?: PayloadRequest,
) {
  const payload = payloadInstance || (await getPayload({ config: configPromise }))
  payload.logger?.info ? payload.logger.info('🌱 Seeding program donasi...') : console.log('🌱 Seeding program donasi...')

  let thumbnailId = defaultThumbnailId

  if (!thumbnailId) {
    const mediaList = await payload.find({
      collection: 'media',
      limit: 10,
      req,
    })
    thumbnailId = mediaList.docs?.[0]?.id
  }

  // Pastikan konfigurasi Setting Form Donasi tersedia di koleksi form-donation
  try {
    const existingDonationConfig = await payload.find({
      collection: 'form-donation',
      limit: 1,
      req,
    })

    if (existingDonationConfig.docs.length === 0) {
      await payload.create({
        collection: 'form-donation',
        req,
        context: { disableRevalidate: true },
        data: {
          title: 'Pengaturan Utama Portal Donasi Terpadu',
          badge: 'Portal Donasi Terpadu',
          heading: 'Salurkan Amal Jariyah Anda',
          description:
            'Dikelola secara amanah, transparan, dan profesional untuk pengembangan pendidikan tinggi Kampus Akademi Digital Bandung & Kampus STAI Sabilu Salam Bandung, serta aksi sosial berkelanjutan.',
          cardStyle: 'modern',
          whatsappNumber: '6282120806767',
          whatsappButtonText: 'Konfirmasi Donasi via WhatsApp',
          bankAccounts: [
            {
              key: 'bsi',
              bank: 'Bank Syariah Indonesia (BSI)',
              accountNumber: '7190012345',
              accountHolder: 'Yayasan Insan Priangan',
              badge: 'Syariah',
            },
            {
              key: 'mandiri',
              bank: 'Bank Mandiri',
              accountNumber: '1310023456789',
              accountHolder: 'Yayasan Insan Priangan',
              badge: 'Nasional',
            },
            {
              key: 'bca',
              bank: 'Bank Central Asia (BCA)',
              accountNumber: '0081234567',
              accountHolder: 'Yayasan Insan Priangan',
              badge: 'Swasta',
            },
          ],
          qrisTitle: 'QRIS Standar Pembayaran Nasional (NMID)',
          qrisDescription:
            'Dapat dipindai melalui seluruh aplikasi mobile banking (BSI, Mandiri, BCA, BRI, BNI) dan dompet digital (GoPay, OVO, Dana, LinkAja, ShopeePay).',
          allocations: [
            {
              value: 'dana-abadi-beasiswa',
              label: 'Dana Abadi Pendidikan & Beasiswa Mahasiswa',
              description:
                'Disalurkan 100% untuk biaya SPP/UKT dan sarana belajar mahasiswa dhuafa berprestasi di Kampus Akademi Digital Bandung dan Kampus STAI Sabilu Salam Bandung.',
            },
            {
              value: 'sarana-kampus',
              label: 'Pengembangan Sarana & Laboratorium Digital Kampus',
              description:
                'Alokasi fasilitas riset komputer dan sarana digital di Kampus Akademi Digital Bandung dan Kampus STAI Sabilu Salam Bandung.',
            },
            {
              value: 'rumah-baca',
              label: 'Rumah Baca & Literasi Sains Santri',
              description:
                'Pengadaan buku referensi ilmiah, internet edukasi, dan kelas literasi santri Priangan.',
            },
            {
              value: 'sosial-kemanusiaan',
              label: 'Layanan Sosial & Tanggap Bencana Kemanusiaan',
              description:
                'Logistik tanggap darurat bencana IPF Quick Response dan santunan keluarga prasejahtera Jawa Barat.',
            },
            {
              value: 'lainnya',
              label: 'Alokasi Khusus / Kebutuhan Lainnya',
              description:
                'Memberikan kebebasan bagi donatur untuk menuliskan peruntukan dana sesuai preferensi pada catatan formulir.',
            },
          ],
          presets: [
            { amount: 50000 },
            { amount: 100000 },
            { amount: 250000 },
            { amount: 500000 },
            { amount: 1000000 },
          ],
          minAmount: 10000,
          customNominalPlaceholder: 'Contoh: 1.500.000',
        },
      })
      payload.logger?.info
        ? payload.logger.info('  ➕ Dokumen konfigurasi "donation" berhasil dibuat di koleksi Form Donation')
        : console.log('  ➕ Dokumen konfigurasi "donation" berhasil dibuat di koleksi Form Donation')
    }
  } catch (err) {
    console.warn('⚠️ Gagal memeriksa/membuat dokumen Setting Form Donasi:', err)
  }

  // Pastikan halaman sistem /donasi tersedia di koleksi pages (skema standar, tanpa perlakuan khusus)
  try {
    const existingDonasiPage = await payload.find({
      collection: 'pages',
      where: {
        slug: {
          equals: 'donasi',
        },
      },
      limit: 1,
      req,
    })

    const donasiPageData = {
      title: 'Program Donasi',
      slug: 'donasi',
      _status: 'published' as const,
      layout: [
        {
          blockType: 'heroBlock',
          layoutStyle: 'center',
          splitPosition: 'right',
          textPosition: 'center',
          richText: richTextRoot(
            headingNode('Program Donasi', 'h1', 1), // format 1 = bold
            paragraphNode(
              'Berkhidmat menghadirkan masa depan berkelanjutan bagi beasiswa mahasiswa berprestasi & dhuafa di Kampus Akademi Digital Bandung dan Kampus STAI Sabilu Salam Bandung, sarana riset digital, serta aksi sosial kemanusiaan di Jawa Barat.',
            ),
          ),
        },
        {
          blockType: 'content',
          columns: [
            {
              size: 'full',
              richText: richTextRoot(
                headingNode('Dana Abadi & Pengembangan Pendidikan', 'h2'),
                paragraphNode(
                  'Dana Abadi (Endowment Fund) Yayasan Insan Priangan dihimpun dari para dermawan, alumni, dan lembaga mitra, lalu dikelola secara amanah untuk membiayai beasiswa, sarana pendidikan, dan program sosial secara berkelanjutan.',
                ),
                paragraphNode(
                  'Seluruh dana yang masuk dicatat secara akuntabel dan dilaporkan secara berkala kepada publik. Yayasan berkedudukan di Surapati Core Blok F17 Bandung dengan legalitas SK Kemenkumham RI No. AHU-0012345.AH.01.04.Tahun 2020.',
                ),
                paragraphNode(
                  'Untuk mulai berdonasi, silakan gunakan formulir di bawah ini. Nomor rekening, QRIS, pilihan peruntukan, dan nominal preset dikelola terpusat melalui menu Setting Form Donasi di panel admin.',
                ),
              ),
            },
          ],
        },
        {
          blockType: 'faq',
          heading: 'Pertanyaan Umum (FAQ) Donasi',
          description:
            'Penjelasan singkat mengenai Dana Abadi, transparansi penyaluran, dan proses verifikasi donasi.',
          items: [
            {
              question: 'Apa itu Dana Abadi & Pengembangan Pendidikan Yayasan Insan Priangan?',
              answer:
                'Dana Abadi (Endowment Fund) adalah dana pokok yang dihimpun dari para dermawan, alumni, dan lembaga mitra yang diinvestasikan secara amanah dan berkelanjutan. Hasil manfaat dan penyalurannya digunakan 100% untuk membiayai beasiswa mahasiswa berprestasi & dhuafa di Kampus Akademi Digital Bandung dan Kampus STAI Sabilu Salam Bandung, sarana riset digital, dan operasional dakwah.',
            },
            {
              question: 'Bagaimana transparansi penyaluran dana donasi dilakukan?',
              answer:
                'Seluruh dana yang masuk dicatat secara akuntabel dan diaudit secara berkala. Yayasan Insan Priangan menerbitkan laporan rekapitulasi penyaluran beasiswa dan kegiatan sosial per semester pada website resmi serta laporan tertulis kepada dewan pembina dan instansi terkait.',
            },
            {
              question: 'Mengapa saya dicatat sebagai "Donatur Anonim"?',
              answer:
                'Bagi donatur yang mencentang opsi "Berdonasi Secara Anonim", sistem kami secara otomatis menyamarkan identitas publik Anda menjadi "Donatur Anonim" (Anonymous Donor) sesuai standar filantropi akademik perguruan tinggi. Namun, data transaksi Anda tetap tercatat aman di database internal yayasan untuk keperluan audit dan tanda terima.',
            },
            {
              question: 'Berapa lama proses verifikasi manual donasi berlangsung?',
              answer:
                'Proses verifikasi mutasi rekening dilakukan secara berkala oleh Tim Bendahara Yayasan (biasanya dalam kurun waktu 1x24 jam hari kerja). Setelah mutasi bank terkonfirmasi, status donasi Anda akan berubah menjadi "Verified" dan tercatat pada laporan penyaluran.',
            },
            {
              question: 'Apakah saya bisa mendapatkan tanda terima atau kwitansi resmi?',
              answer:
                'Bisa. Setelah melakukan transfer dan mengisi formulir, Anda dapat mengklik tombol "Konfirmasi via WhatsApp" untuk terhubung langsung dengan Tim Layanan Donasi Yayasan guna meminta pengiriman e-kwitansi resmi berstempel dan bertanda tangan digital yayasan.',
            },
          ],
        },
        {
          blockType: 'cta',
          richText: richTextRoot(
            headingNode('Salurkan Donasi Terbaik Anda', 'h2'),
            paragraphNode(
              'Setiap rupiah yang Anda titipkan menjadi investasi peradaban: beasiswa mahasiswa dhuafa, sarana pendidikan, dan pertolongan nyata bagi sesama.',
            ),
          ),
          links: [
            {
              link: {
                type: 'custom',
                label: 'Salurkan Donasi',
                url: '#form-donasi',
                appearance: 'default',
                newTab: false,
              },
            },
          ],
        },
      ] as any,
    }

    if (existingDonasiPage.docs.length > 0) {
      await payload.update({
        collection: 'pages',
        id: existingDonasiPage.docs[0].id,
        req,
        context: { disableRevalidate: true },
        data: donasiPageData,
      })
      payload.logger?.info
        ? payload.logger.info('  ✏️  Halaman sistem "donasi" diperbarui di koleksi Pages')
        : console.log('  ✏️  Halaman sistem "donasi" diperbarui di koleksi Pages')
    } else {
      await payload.create({
        collection: 'pages',
        req,
        context: { disableRevalidate: true },
        data: donasiPageData,
      })
      payload.logger?.info
        ? payload.logger.info('  ➕ Halaman sistem "donasi" berhasil dibuat di koleksi Pages')
        : console.log('  ➕ Halaman sistem "donasi" berhasil dibuat di koleksi Pages')
    }
  } catch (err) {
    console.warn('⚠️ Gagal memeriksa/membuat halaman sistem /donasi:', err)
  }

  payload.logger?.info
    ? payload.logger.info('🌱 Seeding transaksi donasi portal terpadu...')
    : console.log('🌱 Seeding transaksi donasi portal terpadu...')

  const existingTransactions = await payload.find({
    collection: 'donation-transactions',
    req,
    limit: 10,
  })

  if (existingTransactions.docs.length === 0) {
    const sampleTransactions = [
      {
        donorName: 'Drs. H. Maman Suryaman',
        donorType: 'personal' as const,
        allocation: 'dana-abadi-beasiswa' as const,
        amount: 5000000,
        isAnonymous: false,
        phone: '08122334455',
        paymentMethod: 'bsi' as const,
        message:
          'Semoga berkah bagi adik-adik mahasiswa Akademi Digital Bandung & STAI yang sedang berjuang menuntut ilmu.',
        status: 'verified' as const,
      },
      {
        donorName: 'Rian Hidayat, S.Kom.',
        donorType: 'alumni' as const,
        alumniDetails: {
          graduationYear: '2020',
          major: 'Teknik Informatika Akademi Digital Bandung',
        },
        allocation: 'sarana-kampus' as const,
        customAllocation: 'Pengadaan infokus & peripheral lab komputer',
        amount: 1500000,
        isAnonymous: false,
        phone: '081399887766',
        paymentMethod: 'mandiri' as const,
        message: 'Alhamdulillah bisa berkontribusi kembali untuk almamater tercinta.',
        status: 'verified' as const,
      },
      {
        donorName: 'H. Ridwan Abdullah',
        donorType: 'personal' as const,
        allocation: 'dana-abadi-beasiswa' as const,
        amount: 10000000,
        isAnonymous: true,
        phone: '082111223344',
        paymentMethod: 'bca' as const,
        message: 'Mohon doa untuk kelancaran studi ananda dan keberkahan keluarga.',
        status: 'verified' as const,
      },
      {
        donorName: 'Direksi PT Priangan Teknologi Digital',
        donorType: 'organisasi' as const,
        organizationName: 'PT Priangan Teknologi Digital',
        allocation: 'sarana-kampus' as const,
        amount: 25000000,
        isAnonymous: false,
        phone: '0227208899',
        paymentMethod: 'bsi' as const,
        message: 'CSR Perusahaan untuk percepatan digitalisasi kampus dan literasi sains pemuda.',
        status: 'verified' as const,
      },
      {
        donorName: 'Siti Nurhaliza, S.Pd.',
        donorType: 'alumni' as const,
        alumniDetails: {
          graduationYear: '2019',
          major: 'Pendidikan Agama Islam STAI',
        },
        allocation: 'rumah-baca' as const,
        amount: 750000,
        isAnonymous: false,
        phone: '085712345678',
        paymentMethod: 'qris' as const,
        message: 'Semoga Rumah Baca Insan Priangan terus menebarkan cahaya ilmu bagi santri.',
        status: 'verified' as const,
      },
      {
        donorName: 'Keluarga Besar Bpk. Hendra Gunawan',
        donorType: 'personal' as const,
        allocation: 'sosial-kemanusiaan' as const,
        amount: 2500000,
        isAnonymous: false,
        phone: '081900112233',
        paymentMethod: 'mandiri' as const,
        message: 'Untuk operasional tanggap darurat bencana IPF Quick Response dan sembako dhuafa.',
        status: 'verified' as const,
      },
    ]

    for (const trx of sampleTransactions) {
      await payload.create({
        collection: 'donation-transactions',
        req,
        context: { disableRevalidate: true },
        data: trx as any,
      })
      payload.logger?.info
        ? payload.logger.info(`  ➕ Seeded transaction: ${trx.donorName} (${trx.amount})`)
        : console.log(`  ➕ Seeded transaction: ${trx.donorName} (${trx.amount})`)
    }
  }

  payload.logger?.info
    ? payload.logger.info('✅ Setelan form & transaksi donasi berhasil di-seed!')
    : console.log('✅ Setelan form & transaksi donasi berhasil di-seed!')
}
