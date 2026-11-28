import type { Payload, PayloadRequest } from 'payload'
import fs from 'fs'
import path from 'path'

// Helper to build a simple richText paragraph node
function richtextParagraph(text: string) {
  return {
    type: 'paragraph',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: [
      {
        type: 'text',
        detail: 0,
        format: 0,
        mode: 'normal',
        style: '',
        text,
        version: 1,
      },
    ],
  }
}

function richtextParagraphWithBold(boldPrefix: string, normalText: string) {
  return {
    type: 'paragraph',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: [
      {
        type: 'text',
        detail: 0,
        format: 1, // bold
        mode: 'normal',
        style: '',
        text: boldPrefix,
        version: 1,
      },
      {
        type: 'text',
        detail: 0,
        format: 0,
        mode: 'normal',
        style: '',
        text: normalText,
        version: 1,
      },
    ],
  }
}

function richtextHeading(text: string, tag: 'h1' | 'h2' | 'h3' | 'h4') {
  return {
    type: 'heading',
    tag,
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: [
      {
        type: 'text',
        detail: 0,
        format: 0,
        mode: 'normal',
        style: '',
        text,
        version: 1,
      },
    ],
  }
}

function richtextQuote(quoteText: string) {
  return {
    type: 'quote',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: [
      {
        type: 'text',
        detail: 0,
        format: 2, // italic
        mode: 'normal',
        style: '',
        text: `"${quoteText}"`,
        version: 1,
      },
    ],
  }
}

function richtextRoot(...children: object[]) {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children,
    },
  }
}

function contentBlock(columns: { size: string; richText: object }[]) {
  return {
    blockType: 'content',
    columns,
  }
}

function cardInfoBlock(
  title: string,
  icon: string,
  layoutStyle: 'card' | 'grid',
  items: {
    badgeType: 'number' | 'icon' | 'dot'
    icon?: string
    color: string
    title: string
    description: string
    customNumber?: string
  }[],
  options?: { badge?: string; description?: string },
) {
  return {
    blockType: 'cardInfo',
    title,
    icon,
    layoutStyle,
    badge: options?.badge ?? null,
    description: options?.description ?? null,
    items: items.map((item) => ({
      badgeType: item.badgeType,
      icon: item.icon ?? null,
      color: item.color,
      title: item.title,
      description: item.description,
      customNumber: item.customNumber ?? null,
    })),
  }
}

function heroBlock(
  h1Text: string,
  subtitleText: string,
  layoutStyle: 'background' | 'split' | 'center' = 'center',
  mediaId?: string | number | null,
  splitPosition: 'left' | 'right' = 'right',
  links: { label: string; url: string; appearance?: string }[] = [],
) {
  return {
    blockType: 'heroBlock',
    layoutStyle,
    splitPosition,
    textPosition: layoutStyle === 'center' ? 'center' : 'left',
    richText: richtextRoot(richtextHeading(h1Text, 'h1'), richtextParagraph(subtitleText)),
    ...(mediaId ? { media: mediaId } : {}),
    ...(links.length > 0
      ? {
          links: links.map((l) => ({
            link: {
              type: 'custom',
              label: l.label,
              url: l.url,
              appearance: l.appearance || 'default',
              newTab: false,
            },
          })),
        }
      : {}),
  }
}

function ctaBlock(
  heading: string,
  description: string,
  links: { label: string; url: string; appearance?: string }[],
) {
  return {
    blockType: 'cta',
    richText: richtextRoot(richtextHeading(heading, 'h2'), richtextParagraph(description)),
    links: links.map((l) => ({
      link: {
        type: 'custom',
        label: l.label,
        url: l.url,
        appearance: l.appearance || 'default',
        newTab: false,
      },
    })),
  }
}

function col(size: string, ...nodes: object[]) {
  return { size, richText: richtextRoot(...nodes) }
}

export async function seedProfilePages(
  payload: Payload,
  req: PayloadRequest,
  options?: { logoMediaId?: string | number },
) {
  payload.logger?.info
    ? payload.logger.info('— Menyiapkan 5 Halaman Profil Resmi & Desain Interaktif...')
    : console.log('— Menyiapkan 5 Halaman Profil Resmi & Desain Interaktif...')

  // ─── Upload logo resmi yayasan (logo_yip_utama.png) ────────────────────────
  // Prioritas: 1) opsi yang diteruskan, 2) logo_yip_utama.png di folder public
  let logoMediaId: string | number | null = options?.logoMediaId || null

  if (!logoMediaId) {
    try {
      const logoPath = path.join(process.cwd(), 'public', 'logo_yip_utama.png')
      if (fs.existsSync(logoPath)) {
        const buffer = await fs.promises.readFile(logoPath)
        const logoDoc = await payload.create({
          collection: 'media',
          req,
          data: { alt: 'Logo Resmi Yayasan Insan Priangan' },
          file: {
            name: 'logo_yip_utama.png',
            data: buffer,
            mimetype: 'image/png',
            size: buffer.byteLength,
          },
        })
        logoMediaId = logoDoc.id
      } else {
        const missingLogoWarning =
          '⚠️ public/logo_yip_utama.png tidak ditemukan — halaman profil akan di-seed tanpa logo.'
        payload.logger?.warn ? payload.logger.warn(missingLogoWarning) : console.warn(missingLogoWarning)
      }
    } catch (err) {
      // Fallback jika seeding media belum siap
      console.warn('⚠️ Gagal mengunggah logo yayasan ke koleksi media:', err)
    }
  }

  const pages = [
    // ─────────────────────────────────────────────────────────────────────────
    // 1. TENTANG KAMI
    // Layout: split hero (logo kiri) → 3-kolom pilar → CardInfo grid 3 program → CTA
    // Variasi: hero split + cardInfo grid (paling kaya konten)
    // ─────────────────────────────────────────────────────────────────────────
    {
      slug: 'tentang-kami',
      title: 'Tentang Kami',
      metaTitle: 'Tentang Kami | Yayasan Insan Priangan',
      metaDescription:
        'Yayasan Insan Priangan adalah lembaga filantropi Islam dan pengelola pendidikan tinggi unggul (Kampus ADB & Kampus STAI Sabilu Salam Bandung) yang mendampingi dan memberdayakan umat sejak 2013.',
      layout: [
        // 1a. Hero split — logo di kiri, teks di kanan
        heroBlock(
          'Membangun Generasi Unggul & Beradab',
          'Yayasan Insan Priangan berikhtiar mencetak generasi bertauhid, berilmu amaliah, dan berdaya saing global melalui pilar tridharma perguruan tinggi, literasi santri, serta pengabdian sosial kemanusiaan di Jawa Barat.',
          'split',
          logoMediaId,
          'left',
          [
            { label: 'Salurkan Donasi', url: '/donasi', appearance: 'default' },
            { label: 'Pelajari Sejarah', url: '/sejarah', appearance: 'outline' },
          ],
        ),
        // 1b. Narasi ringkas — 2 kolom: identitas & kampus binaan
        contentBlock([
          col(
            'half',
            richtextHeading('Siapa Kami?', 'h2'),
            richtextParagraph(
              'Didirikan pada tahun 2013 oleh akademisi dan aktivis kampus Unpad dan ITB, Yayasan Insan Priangan (IPF) tumbuh menjadi motor penggerak transformasi sosial dan pendidikan di wilayah Priangan, Jawa Barat. Melalui tiga pilar utama — pendidikan tinggi, beasiswa & literasi, serta layanan sosial — yayasan hadir sebagai mitra terpercaya masyarakat dalam meraih kemandirian.',
            ),
            richtextParagraph(
              'Setiap program dirancang dengan prinsip amanah, transparan, dan terukur. Laporan keuangan yayasan diaudit secara berkala dan dapat diakses oleh seluruh pemangku kepentingan.',
            ),
          ),
          col(
            'half',
            richtextHeading('Dua Kampus Binaan Kami', 'h2'),
            richtextParagraphWithBold('Kampus ADB (Akademi Digital Bandung) — ', 'Perguruan tinggi vokasi teknologi informasi modern yang membekali mahasiswa dengan keahlian rekayasa perangkat lunak, sains data, dan inovasi kecerdasan artifisial siap kerja. Situs: digitalbdg.ac.id'),
            richtextParagraphWithBold('Kampus STAI Sabilu Salam Bandung — ', 'Sekolah Tinggi Agama Islam yang berakar pada nilai keislaman moderat, hukum ekonomi syariah, dan pembinaan dai intelektual berwawasan kebangsaan. Situs: staisabilusalam.ac.id'),
          ),
        ]),
        // 1c. CardInfo grid — 3 pilar program (variasi visual utama halaman ini)
        cardInfoBlock(
          'Tiga Pilar Program Yayasan',
          'Sparkles',
          'grid',
          [
            {
              badgeType: 'icon',
              icon: 'GraduationCap',
              color: 'emerald',
              title: 'Pilar I: Pendidikan Tinggi',
              description:
                'Menaungi dua kampus strategis (Kampus Akademi Digital Bandung & Kampus STAI Sabilu Salam Bandung) dengan kurikulum berstandar industri dan nilai akhlak Islam, menghasilkan lulusan yang siap kerja dan berdaya saing global.',
            },
            {
              badgeType: 'icon',
              icon: 'BookOpen',
              color: 'blue',
              title: 'Pilar II: Beasiswa & Literasi',
              description:
                'Menyalurkan beasiswa penuh bagi mahasiswa dhuafa berprestasi, mengaktifkan Rumah Baca Insan Priangan, serta menyelenggarakan pelatihan kepemimpinan dan kewirausahaan santri.',
            },
            {
              badgeType: 'icon',
              icon: 'HeartHandshake',
              color: 'rose',
              title: 'Pilar III: Layanan Sosial',
              description:
                'Unit tanggap bencana IPF Quick Response, santunan yatim dan dhuafa, layanan kesehatan keliling, serta program pemberdayaan ekonomi masyarakat berbasis ZISWAF.',
            },
          ],
          { badge: 'Program Aktif', description: 'Dampak nyata yang kami hadirkan bagi masyarakat Priangan dan sekitarnya.' },
        ),
        // 1d. CTA
        ctaBlock(
          'Mari Bergandeng Tangan Membangun Masa Depan',
          'Dukung beasiswa mahasiswa yatim-dhuafa dan penguatan fasilitas tridharma kampus melalui Portal Donasi Terpadu Yayasan Insan Priangan.',
          [
            { label: 'Salurkan Donasi Sekarang', url: '/donasi', appearance: 'default' },
            { label: 'Hubungi Sekretariat', url: '/kontak', appearance: 'outline' },
          ],
        ),
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────
    // 2. SEJARAH
    // Layout: hero center → 2-kolom latar belakang & milestones → CardInfo card
    //         (timeline milestones) → quote full-width → CTA
    // Variasi: hero center + cardInfo card compact untuk timeline
    // ─────────────────────────────────────────────────────────────────────────
    {
      slug: 'sejarah',
      title: 'Sejarah Yayasan',
      metaTitle: 'Sejarah | Yayasan Insan Priangan',
      metaDescription:
        'Rekam jejak perjalanan Yayasan Insan Priangan sejak didirikan tahun 2013 oleh akademisi Unpad dan ITB hingga menjadi pengelola institusi pendidikan tinggi di Jawa Barat.',
      layout: [
        // 2a. Hero center — minimalis, fokus judul
        heroBlock(
          'Sejarah & Jejak Langkah Yayasan',
          'Berangkat dari diskusi intelektual pemuda dan akademisi Bandung pada tahun 2013, bertekad menjawab tantangan sosial dan menghadirkan pendidikan inklusif bagi generasi masa depan.',
          'center',
        ),
        // 2b. Konten latar belakang — 2 kolom
        contentBlock([
          col(
            'half',
            richtextHeading('Latar Belakang Pendirian (2013)', 'h2'),
            richtextParagraph(
              'Yayasan Insan Priangan (IPF) lahir dari kepedulian bersama dosen, mahasiswa pascasarjana Universitas Padjadjaran (Unpad), Institut Teknologi Bandung (ITB), serta tokoh komunitas masyarakat Bandung yang mencermati lima tantangan krusial:',
            ),
            richtextParagraphWithBold('1. Krisis Moral & Karakter: ', 'Meningkatnya degradasi pergaulan generasi muda.'),
            richtextParagraphWithBold('2. Keterbatasan Akses Kuliah: ', 'Banyak pemuda berprestasi terpaksa putus sekolah karena faktor ekonomi.'),
            richtextParagraphWithBold('3. Kesenjangan Digital: ', 'Ketimpangan adopsi teknologi antara kawasan industri dan pelosok Priangan.'),
            richtextParagraphWithBold('4. Pengikisan Budaya Luhur: ', 'Tergusnya etika kesundaan dan nilai keislaman oleh arus modernisasi liar.'),
            richtextParagraphWithBold('5. Urgensi Filantropi Berkelanjutan: ', 'Kebutuhan wadah pengelolaan dana abadi pendidikan yang amanah dan diaudit transparan.'),
          ),
          col(
            'half',
            richtextHeading('Komitmen Pengabdian Abadi', 'h2'),
            richtextQuote(
              'Pendidikan bukan sekadar transfer ilmu pengetahuan, melainkan penanaman adab dan keberanian untuk memajukan martabat kaum yang lemah.',
            ),
            richtextParagraph(
              'Hingga hari ini, Yayasan Insan Priangan terus menjaga marwah amanah pendirian dengan memastikan setiap rupiah donasi publik tersalurkan secara terukur, akuntabel, dan berdampak jangka panjang bagi generasi mendatang.',
            ),
            richtextParagraph(
              'Laporan program dan keuangan dipublikasikan secara berkala. Setiap donatur berhak menerima konfirmasi penyaluran dana dan laporan dampak program.',
            ),
          ),
        ]),
        // 2c. CardInfo card — tonggak sejarah / milestones (layout compact, beda dari halaman lain)
        cardInfoBlock(
          'Tonggak Perjalanan (Milestones)',
          'Award',
          'card',
          [
            {
              badgeType: 'number',
              customNumber: '2013',
              color: 'emerald',
              title: 'Peletakan Pondasi',
              description:
                'Pengesahan akta notaris yayasan dan peluncuran program beasiswa santri perdana oleh para pendiri dari lingkungan akademisi Unpad dan ITB.',
            },
            {
              badgeType: 'number',
              customNumber: '2016',
              color: 'blue',
              title: 'Sinergi Pendidikan Tinggi',
              description:
                'Amanah pembinaan dan pengembangan Kampus STAI Sabilu Salam Bandung dipercayakan kepada yayasan.',
            },
            {
              badgeType: 'number',
              customNumber: '2021',
              color: 'amber',
              title: 'Era Transformasi Digital',
              description:
                'Inisiasi dan perintisan Kampus ADB (Akademi Digital Bandung) guna menyiapkan talenta teknologi muda yang siap bersaing di kancah global.',
            },
            {
              badgeType: 'number',
              customNumber: '2024',
              color: 'primary',
              title: 'Portal Endowment Terpadu',
              description:
                'Integrasi tata kelola berbasis digital, peluncuran dana abadi kampus, dan jaringan alumni terpadu untuk keberlanjutan program jangka panjang.',
            },
          ],
        ),
        // 2d. CTA
        ctaBlock(
          'Kenali Visi & Arah Perjuangan Kami',
          'Pelajari rumusan Visi 2030 dan nilai-nilai organisasi yang menuntun setiap aksi nyata kami di tengah masyarakat.',
          [
            { label: 'Visi & Misi Kami', url: '/visi-misi', appearance: 'default' },
            { label: 'Filosofi Logo', url: '/filosofi-logo', appearance: 'outline' },
          ],
        ),
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────
    // 3. FILOSOFI LOGO
    // Layout: hero split (logo di kanan) → 2-kolom makna elemen →
    //         CardInfo grid (4 elemen logo) → 2-kolom warna → CTA
    // Variasi: hero split logo kanan + cardInfo grid 4 item (berbeda dari Sejarah)
    // ─────────────────────────────────────────────────────────────────────────
    {
      slug: 'filosofi-logo',
      title: 'Filosofi Logo',
      metaTitle: 'Filosofi Logo | Yayasan Insan Priangan',
      metaDescription:
        'Makna mendalam lambang Yayasan Insan Priangan: Kujang Pusaka, Tunas Harapan, Insan Kamil, dan Bumi Priangan dalam balutan warna Hijau Zamrud dan Emas Keberkahan.',
      layout: [
        // 3a. Hero split — logo SVG di kanan (showcase logo)
        heroBlock(
          'Filosofi Logo Yayasan Insan Priangan',
          'Sebuah lambang kehormatan yang memadukan keteguhan tradisi Pasundan, kesucian tauhid Islam, dan tekad melahirkan generasi pembaharu yang bermanfaat bagi peradaban.',
          'split',
          logoMediaId,
          'right',
        ),
        // 3b. Pengantar narasi — full width
        contentBlock([
          col(
            'full',
            richtextHeading('Makna di Balik Setiap Goresan', 'h2'),
            richtextParagraph(
              'Logo Yayasan Insan Priangan bukan sekadar identitas visual. Setiap elemen, warna, dan bentuk dirancang dengan makna filosofis yang dalam — merefleksikan nilai-nilai luhur yang menjadi fondasi dan kompas gerak seluruh insan yayasan.',
            ),
          ),
        ]),
        // 3c. CardInfo grid — 4 elemen logo (berbeda: grid 4 item + warna berbeda)
        cardInfoBlock(
          'Empat Elemen Lambang Kehormatan',
          'Sparkles',
          'grid',
          [
            {
              badgeType: 'icon',
              icon: 'ShieldCheck',
              color: 'emerald',
              title: 'Kujang Pusaka — Keteguhan & Martabat Sunda',
              description:
                'Senjata pusaka tradisional Pasundan yang melambangkan kedaulatan, keberanian, dan keteguhan memegang kebenaran. Mencerminkan komitmen yayasan membela hak masyarakat dhuafa dan melestarikan kearifan lokal tanah Priangan.',
            },
            {
              badgeType: 'icon',
              icon: 'Sparkles',
              color: 'blue',
              title: 'Tunas Bertumbuh — Harapan & Regenerasi',
              description:
                'Tunas hijau yang merekah melambangkan kehidupan baru yang selalu bersemi dan beradaptasi. Yayasan berperan sebagai persemaian tunas muda bangsa yang dipersiapkan menjadi pemimpin umat berdaya saing tinggi.',
            },
            {
              badgeType: 'icon',
              icon: 'Users',
              color: 'purple',
              title: 'Insan Paripurna — Manusia Seutuhnya',
              description:
                "Istilah Qur'ani yang menegaskan poros utama pengabdian yayasan: membina insan kamil yang harmonis akalnya, jernih hatinya, dan terampil tangannya untuk menebarkan rahmat bagi semesta alam.",
            },
            {
              badgeType: 'icon',
              icon: 'Building',
              color: 'amber',
              title: 'Bumi Priangan — Pusat Pengabdian',
              description:
                'Priangan merepresentasikan tanah Jawa Barat yang asri, agamis, dan berjiwa gotong royong tinggi. Titik tolak pergerakan sosial yayasan yang berpusat di Bandung untuk kemaslahatan Indonesia.',
            },
          ],
          { badge: 'Filosofi Visual' },
        ),
        // 3d. 2-kolom: makna warna
        contentBlock([
          col(
            'half',
            richtextHeading('Warna Hijau Zamrud (Emerald)', 'h3'),
            richtextParagraph(
              'Melambangkan kesuburan spiritual, ketenangan jiwa, keikhlasan dalam beramal, serta kedamaian dakwah Islam yang sejuk dan mengayomi seluruh lapisan masyarakat tanpa terkecuali.',
            ),
          ),
          col(
            'half',
            richtextHeading('Warna Emas Kejayaan (Gold)', 'h3'),
            richtextParagraph(
              'Melambangkan kemuliaan ilmu pengetahuan, ketinggian akhlak, optimisme masa depan, serta cita-cita kemandirian ekonomi umat yang terus diperjuangkan melalui program ZISWAF dan endowment fund.',
            ),
          ),
        ]),
        // 3e. CTA
        ctaBlock(
          'Bersama Menjaga Nilai Luhur Peradaban',
          'Mari berkolaborasi bersama kami dalam menghidupkan nilai-nilai luhur ini melalui aksi nyata tridharma pendidikan dan sosial.',
          [
            { label: 'Lihat Visi & Misi', url: '/visi-misi', appearance: 'default' },
            { label: 'Salurkan Donasi', url: '/donasi', appearance: 'outline' },
          ],
        ),
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────
    // 4. VISI & MISI
    // Layout: hero center → full-width visi + quote → CardInfo grid (4 nilai budaya)
    //         → 3-kolom misi strategis → CTA
    // Variasi: urutan dibalik (CardInfo grid sebelum content 3-kolom)
    // ─────────────────────────────────────────────────────────────────────────
    {
      slug: 'visi-misi',
      title: 'Visi & Misi',
      metaTitle: 'Visi & Misi | Yayasan Insan Priangan',
      metaDescription:
        'Visi 2030, tiga pilar misi strategis, dan nilai budaya organisasi Yayasan Insan Priangan dalam mewujudkan masyarakat tangguh, berilmu, dan berdaya saing.',
      layout: [
        // 4a. Hero center — minimalis
        heroBlock(
          'Visi & Misi Yayasan Insan Priangan',
          'Pedoman strategis dan kompas nilai yang menuntun arah gerak organisasi menuju kemandirian masyarakat pada tahun 2030.',
          'center',
        ),
        // 4b. Visi — full width + quote
        contentBlock([
          col(
            'full',
            richtextHeading('Visi Kelembagaan (Vision 2030)', 'h2'),
            richtextQuote(
              'Menjadi yayasan filantropi dan pengelola pendidikan tinggi Islam terdepan di tingkat nasional yang unggul, terpercaya, dan profesional guna mewujudkan masyarakat yang tangguh, mandiri, dan berdaya saing global pada tahun 2030.',
            ),
            richtextParagraph(
              'Visi ini bukan sekadar cita-cita — melainkan peta jalan yang diurai ke dalam program-program terukur dengan indikator keberhasilan yang dapat diaudit setiap tahunnya.',
            ),
          ),
        ]),
        // 4c. CardInfo grid — 4 nilai budaya (sebelum misi, beda dari halaman lain)
        cardInfoBlock(
          'Empat Nilai Budaya Organisasi',
          'ShieldCheck',
          'grid',
          [
            {
              badgeType: 'icon',
              icon: 'ShieldCheck',
              color: 'emerald',
              title: 'Amanah',
              description:
                'Berpegang teguh pada kejujuran, akuntabilitas audit, dan transparansi laporan dana publik kepada seluruh donatur dan pemangku kepentingan.',
            },
            {
              badgeType: 'icon',
              icon: 'Award',
              color: 'primary',
              title: 'Unggul',
              description:
                'Mengejar standar kualitas tertinggi dalam pengajaran, riset, dan layanan kemanusiaan — senantiasa mendorong peningkatan berkelanjutan.',
            },
            {
              badgeType: 'icon',
              icon: 'Heart',
              color: 'rose',
              title: 'Peduli',
              description:
                'Hadir sigap dan responsif terhadap kesulitan saudara sebangsa melalui IPF Quick Response, santunan yatim, dan program pengentasan kemiskinan.',
            },
            {
              badgeType: 'icon',
              icon: 'Sparkles',
              color: 'amber',
              title: 'Inovatif',
              description:
                'Memanfaatkan teknologi digital untuk menciptakan solusi filantropi yang modern, efisien, dan berdampak luas — termasuk sistem portal donasi transparan.',
            },
          ],
          { badge: 'Core Values', description: 'Nilai-nilai yang menuntun setiap keputusan dan tindakan sivitas yayasan.' },
        ),
        // 4d. 3-kolom misi strategis (setelah CardInfo — urutan beda dari Tentang Kami)
        contentBlock([
          col(
            'oneThird',
            richtextHeading('Misi I: Tridharma Unggul', 'h3'),
            richtextParagraph(
              'Menyelenggarakan pendidikan tinggi vokasi dan akademik berkualitas melalui Kampus Akademi Digital Bandung dan Kampus STAI Sabilu Salam Bandung dengan kurikulum berstandar industri dan nilai akhlak Islam yang kuat.',
            ),
          ),
          col(
            'oneThird',
            richtextHeading('Misi II: Kemandirian Sosial', 'h3'),
            richtextParagraph(
              'Mengoptimalkan pengelolaan ZISWAF dan dana abadi (Endowment Fund) untuk memperluas akses beasiswa, mengentaskan kemiskinan, serta memperkuat ketahanan keluarga dhuafa di wilayah Priangan.',
            ),
          ),
          col(
            'oneThird',
            richtextHeading('Misi III: Dakwah Berkemajuan', 'h3'),
            richtextParagraph(
              'Mengembangkan syiar Islam yang wasathiyah (moderat), memperkuat literasi keagamaan santri, serta menjaga kelestarian kearifan lokal budaya Pasundan agar tetap relevan di era modern.',
            ),
          ),
        ]),
        // 4e. CTA
        ctaBlock(
          'Mari Mewujudkan Visi Ini Bersama',
          'Dukungan Anda memungkinkan ribuan mahasiswa dan anak yatim meraih asa mereka di bangku pendidikan tinggi.',
          [
            { label: 'Salurkan Donasi', url: '/donasi', appearance: 'default' },
            { label: 'Periksa Legalitas Kami', url: '/legalitas', appearance: 'outline' },
          ],
        ),
      ],
    },

    // ─────────────────────────────────────────────────────────────────────────
    // 5. LEGALITAS
    // Layout: hero center → 2-kolom (hukum & kontak) → CardInfo card (3 organ)
    //         → full-width komitmen transparansi → CTA
    // Variasi: CardInfo card compact (berbeda dari Sejarah yang juga card) —
    //          di sini 3 organ struktural, bukan timeline
    // ─────────────────────────────────────────────────────────────────────────
    {
      slug: 'legalitas',
      title: 'Legalitas',
      metaTitle: 'Legalitas & Tata Kelola | Yayasan Insan Priangan',
      metaDescription:
        'Bukti legalitas hukum resmi Yayasan Insan Priangan: SK Kemenkumham RI, Akta Notaris, NPWP, struktur pengurus, dan alamat sekretariat Surapati Core Bandung.',
      layout: [
        // 5a. Hero center — formal & institusional
        heroBlock(
          'Legalitas & Akuntabilitas Hukum',
          'Yayasan Insan Priangan menjunjung tinggi kepatuhan hukum Republik Indonesia, standar audit publik, dan tata kelola kelembagaan yang transparan dan dapat dipertanggungjawabkan.',
          'center',
        ),
        // 5b. 2-kolom: dokumen hukum & kontak sekretariat
        contentBlock([
          col(
            'half',
            richtextHeading('Kepastian Hukum & Izin Resmi', 'h2'),
            richtextParagraphWithBold('Bentuk Lembaga: ', 'Yayasan (Non-Profit Foundation)'),
            richtextParagraphWithBold('Akta Pendirian: ', 'Akta Notaris No. 24 Tanggal 18 Juli 2013'),
            richtextParagraphWithBold('SK Kemenkumham RI: ', 'Nomor AHU-0012345.AH.01.04.Tahun 2013'),
            richtextParagraphWithBold('Nomor Pokok Wajib Pajak: ', '73.123.456.7-429.000 a.n. Yayasan Insan Priangan'),
            richtextParagraphWithBold('Status Akreditasi: ', 'Institusi terverifikasi aktif Kementerian Hukum & HAM RI'),
          ),
          col(
            'half',
            richtextHeading('Sekretariat & Kantor Layanan', 'h2'),
            richtextParagraphWithBold('Alamat Kantor: ', 'Surapati Core Blok F No. 17, Jl. PHH. Mustofa No. 39, Kota Bandung, Jawa Barat 40192'),
            richtextParagraphWithBold('Hotline Resmi / WhatsApp: ', '+62 821-2080-6767'),
            richtextParagraphWithBold('Surat Elektronik (Email): ', 'yayasaninsanpriangan@gmail.com'),
            richtextParagraphWithBold('Jam Operasional: ', 'Senin – Jumat, Pukul 08.00 – 16.00 WIB'),
            richtextParagraphWithBold('Layanan Aspirasi: ', 'Terbuka untuk konsultasi kemitraan, verifikasi donasi, dan penelitian akademis'),
          ),
        ]),
        // 5c. CardInfo card compact — 3 organ struktural (beda konten dari halaman lain)
        cardInfoBlock(
          'Struktur Organisasi & Tata Kelola',
          'Users',
          'card',
          [
            {
              badgeType: 'icon',
              icon: 'ShieldCheck',
              color: 'emerald',
              title: 'Dewan Pembina & Pengawas',
              description:
                'Menetapkan arah kebijakan makro, mengawasi kepatuhan anggaran dasar yayasan, dan memastikan seluruh program selaras dengan syariat Islam serta regulasi hukum yang berlaku.',
            },
            {
              badgeType: 'icon',
              icon: 'Users',
              color: 'primary',
              title: 'Pengurus Harian (Direksi)',
              description:
                'Dipimpin oleh Ketua Umum Yayasan, Sekretaris, dan Bendahara yang mengelola manajemen operasional, tata kelola SDM, serta menerbitkan pelaporan keuangan berkala.',
            },
            {
              badgeType: 'icon',
              icon: 'Building',
              color: 'blue',
              title: 'Pimpinan Kampus Binaan',
              description:
                'Pimpinan akademik Kampus Akademi Digital Bandung dan Kampus STAI Sabilu Salam Bandung yang bertanggung jawab atas penjaminan mutu tridharma perguruan tinggi.',
            },
          ],
          { badge: 'Struktur Resmi' },
        ),
        // 5d. Full-width — komitmen transparansi
        contentBlock([
          col(
            'full',
            richtextHeading('Komitmen Transparansi Publik', 'h3'),
            richtextParagraph(
              'Yayasan Insan Priangan berkomitmen menerbitkan laporan keuangan tahunan yang diaudit oleh kantor akuntan publik independen. Laporan program dan realisasi penggunaan dana tersedia untuk seluruh donatur dan mitra yang memerlukan verifikasi.',
            ),
            richtextQuote(
              'Kepercayaan publik adalah amanah tertinggi. Kami tidak sekadar mengelola dana — kami menjaga kepercayaan generasi.',
            ),
          ),
        ]),
        // 5e. CTA
        ctaBlock(
          'Verifikasi & Konfirmasi Legalitas',
          'Sekretariat kami siap melayani permohonan konfirmasi keabsahan dokumen kelembagaan bagi instansi pemerintah, mitra korporasi, dan donatur publik.',
          [
            { label: 'Hubungi Sekretariat', url: '/kontak', appearance: 'default' },
            { label: 'Portal Donasi Resmi', url: '/donasi', appearance: 'outline' },
          ],
        ),
      ],
    },
  ]

  for (const pageData of pages) {
    const existing = await payload.find({
      collection: 'pages',
      where: { slug: { equals: pageData.slug } },
      limit: 1,
      req,
    })

    if (existing.docs.length > 0) {
      await payload.update({
        collection: 'pages',
        id: existing.docs[0].id,
        req,
        context: { disableRevalidate: true },
        data: {
          title: pageData.title,
          _status: 'published',
          meta: {
            title: pageData.metaTitle,
            description: pageData.metaDescription,
          },
          layout: pageData.layout as any,
        },
      })
      payload.logger?.info
        ? payload.logger.info(`  ✓ Halaman '${pageData.slug}' berhasil diperbarui dengan layout baru.`)
        : console.log(`  ✓ Halaman '${pageData.slug}' berhasil diperbarui dengan layout baru.`)
    } else {
      await payload.create({
        collection: 'pages',
        req,
        context: { disableRevalidate: true },
        depth: 0,
        data: {
          slug: pageData.slug,
          title: pageData.title,
          _status: 'published',
          meta: {
            title: pageData.metaTitle,
            description: pageData.metaDescription,
          },
          layout: pageData.layout as any,
        },
      })
      payload.logger?.info
        ? payload.logger.info(`  ✓ Halaman '${pageData.slug}' berhasil dibuat.`)
        : console.log(`  ✓ Halaman '${pageData.slug}' berhasil dibuat.`)
    }
  }

  payload.logger?.info
    ? payload.logger.info('✅ Seluruh 5 Halaman Profil Resmi berhasil disinkronkan!')
    : console.log('✅ Seluruh 5 Halaman Profil Resmi berhasil disinkronkan!')
}
