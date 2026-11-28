import fs from 'fs'
import path from 'path'
import {
  createLocalReq,
  type CollectionSlug,
  type GlobalSlug,
  type Payload,
  type PayloadRequest,
  type File,
} from 'payload'

import { contact as contactPageData } from './contact-page'
import { home } from './home'
import { image1 } from './image-1'
import { image2 } from './image-2'
import { imageHero1 } from './image-hero-1'
import { post1 } from './post-1'
import { post2 } from './post-2'
import { post3 } from './post-3'
import {
  createPost4,
  createPost5,
  createPost6,
  createPost7,
} from './seedMorePosts'
import { seedRolesUsers } from './seedRolesUsers'
import {
  createPersonalDraft,
  createRevisionDraft,
  createSubmittedDraft,
} from './seedEditorialDrafts'
import { seedDonations } from './seedDonations'
import { seedProfilePages } from './seedProfilePages'

// Resolve the seed assets directory using process.cwd() (always the project root)
// This is more reliable than import.meta.url when running under tsx or Next.js
const SEED_ASSETS_DIR = path.join(process.cwd(), 'src', 'endpoints', 'seed')

const collections: CollectionSlug[] = [
  'categories',
  'media',
  'pages',
  'posts',
  'form-donation',
  'donation-transactions',
  'search',
]

const globals: GlobalSlug[] = ['header', 'footer']

const categories = [
  'Kabar Yayasan',
  'Pendidikan',
  'Sosial & Dakwah',
  'Kemanusiaan',
  'Penyaluran Donasi',
]

async function readLocalImage(fileName: string, mimetype = 'image/webp'): Promise<File> {
  const filePath = path.join(SEED_ASSETS_DIR, fileName)
  const data = await fs.promises.readFile(filePath)
  return {
    name: fileName,
    data,
    mimetype,
    size: data.byteLength,
  }
}

export const seed = async ({
  payload,
  req: passedReq,
}: {
  payload: Payload
  req?: PayloadRequest
}): Promise<void> => {
  const req = passedReq ?? (await createLocalReq({}, payload))
  req.context = {
    ...req.context,
    disableRevalidate: true,
  }

  payload.logger.info('🚀 Memulai proses seeding database Yayasan Insan Priangan...')

  // 1. Bersihkan Globals
  payload.logger.info('— Membersihkan globals...')
  await Promise.all(
    globals.map((global) =>
      payload.updateGlobal({
        slug: global,
        req,
        data: {
          navItems: [],
        },
        depth: 0,
        context: {
          disableRevalidate: true,
        },
      }),
    ),
  )

  // 2. Bersihkan Koleksi Konten
  payload.logger.info('— Membersihkan koleksi konten lama...')
  await Promise.all(
    collections.map((collection) =>
      payload.db.deleteMany({ collection, req: req as any, where: {} }).catch(() => null),
    ),
  )

  await Promise.all(
    collections
      .filter((collection) => Boolean(payload.collections[collection]?.config?.versions))
      .map((collection) =>
        payload.db.deleteVersions({ collection, req: req as any, where: {} }).catch(() => null),
      ),
  )

  // 3. Seed Roles & Users
  payload.logger.info('— Menyiapkan akun pengguna & peran staf...')
  await seedRolesUsers(payload, req)

  // Ambil salah satu user admin sebagai penulis berita
  const users = await payload.find({
    collection: 'users',
    req,
    limit: 5,
  })
  const authorUser =
    users.docs.find((u) => u.email === 'konten@insanpriangan.org') ||
    users.docs.find((u) => u.email === 'superadmin@insanpriangan.org') ||
    users.docs[0]
  // Editor meja redaksi (admin konten) dan penulis kontributor untuk variasi status naskah
  const reviewerUser =
    users.docs.find((u) => u.email === 'konten@insanpriangan.org') || users.docs[0]
  const contributorUser =
    users.docs.find((u) => u.email === 'kontributor@insanpriangan.org') ||
    reviewerUser ||
    authorUser

  // 4. Seed Media dari file lokal (offline-ready, tanpa unduh external GitHub)
  payload.logger.info('— Menyiapkan aset media dari file lokal...')

  // Bersihkan file media seed lama dari folder public/media jika ada
  const mediaOutputDir = path.join(process.cwd(), 'public', 'media')
  try {
    const existingMediaFiles = await fs.promises.readdir(mediaOutputDir)
    for (const f of existingMediaFiles) {
      if (
        f.startsWith('image-hero1') ||
        f.startsWith('image-post1') ||
        f.startsWith('image-post2') ||
        f.startsWith('image-post3') ||
        f.startsWith('logo_yip_utama')
      ) {
        await fs.promises.unlink(path.join(mediaOutputDir, f)).catch(() => null)
      }
    }
  } catch {
    // Abaikan jika folder belum ada
  }

  const [hero1File, post1File, post2File, post3File] = await Promise.all([
    readLocalImage('image-hero1.webp'),
    readLocalImage('image-post1.webp'),
    readLocalImage('image-post2.webp'),
    readLocalImage('image-post3.webp'),
  ])

  // Buat dokumen media secara sekuensial agar aman pada transaksi database
  const imageHeroDoc = await payload.create({
    collection: 'media',
    req,
    data: imageHero1,
    file: hero1File,
  })
  const image1Doc = await payload.create({
    collection: 'media',
    req,
    data: image1,
    file: post1File,
  })
  const image2Doc = await payload.create({
    collection: 'media',
    req,
    data: image2,
    file: post2File,
  })
  const image3Doc = await payload.create({
    collection: 'media',
    req,
    data: image2,
    file: post3File,
  })

  // 5. Seed Kategori Berita
  payload.logger.info('— Menyiapkan kategori berita...')
  const categoryDocs = []
  for (const category of categories) {
    const cat = await payload.create({
      collection: 'categories',
      req,
      data: {
        title: category,
        slug: category
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, ''),
      },
    })
    categoryDocs.push(cat)
  }

  // 6. Seed Berita / Posts (7 posts untuk menguji paginasi 6 post/halaman)
  payload.logger.info('— Menyiapkan artikel & kabar berita yayasan (7 berita)...')
  const now = Date.now()

  // Semua artikel terbit dianggap sudah lolos verifikasi meja redaksi, bukan draf
  const approvedEditorial = (publishedAtIso: string) => ({
    editorialStatus: 'approved' as const,
    reviewedBy: reviewerUser.id,
    reviewedAt: publishedAtIso,
  })

  const post1PublishedAt = new Date(now - 1000 * 60 * 60 * 108).toISOString()
  const post1Doc = await payload.create({
    collection: 'posts',
    req,
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: {
      ...post1({
        heroImage: image1Doc,
        blockImage: image2Doc,
        author: authorUser,
        categories: [categoryDocs[0].id, categoryDocs[3].id],
      }),
      publishedAt: post1PublishedAt,
      ...approvedEditorial(post1PublishedAt),
    },
  })

  const post2PublishedAt = new Date(now - 1000 * 60 * 60 * 132).toISOString()
  const post2Doc = await payload.create({
    collection: 'posts',
    req,
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: {
      ...post2({
        heroImage: image2Doc,
        blockImage: image3Doc,
        author: authorUser,
        categories: [categoryDocs[1].id],
      }),
      publishedAt: post2PublishedAt,
      ...approvedEditorial(post2PublishedAt),
    },
  })

  const post3PublishedAt = new Date(now - 1000 * 60 * 60 * 156).toISOString()
  const post3Doc = await payload.create({
    collection: 'posts',
    req,
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: {
      ...post3({
        heroImage: image3Doc,
        blockImage: image1Doc,
        author: authorUser,
        categories: [categoryDocs[2].id, categoryDocs[4].id],
      }),
      publishedAt: post3PublishedAt,
      ...approvedEditorial(post3PublishedAt),
    },
  })

  const post4PublishedAt = new Date(now - 1000 * 60 * 60 * 12).toISOString()
  const post4Doc = await payload.create({
    collection: 'posts',
    req,
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: {
      ...createPost4({
        heroImage: imageHeroDoc,
        blockImage: image1Doc,
        author: authorUser,
        categories: [categoryDocs[0].id, categoryDocs[1].id],
        publishedAt: post4PublishedAt,
      }),
      ...approvedEditorial(post4PublishedAt),
    },
  })

  const post5PublishedAt = new Date(now - 1000 * 60 * 60 * 36).toISOString()
  const post5Doc = await payload.create({
    collection: 'posts',
    req,
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: {
      ...createPost5({
        heroImage: image1Doc,
        blockImage: image2Doc,
        author: authorUser,
        categories: [categoryDocs[1].id, categoryDocs[4].id],
        publishedAt: post5PublishedAt,
      }),
      ...approvedEditorial(post5PublishedAt),
    },
  })

  const post6PublishedAt = new Date(now - 1000 * 60 * 60 * 60).toISOString()
  const post6Doc = await payload.create({
    collection: 'posts',
    req,
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: {
      ...createPost6({
        heroImage: image2Doc,
        blockImage: image3Doc,
        author: authorUser,
        categories: [categoryDocs[1].id, categoryDocs[2].id],
        publishedAt: post6PublishedAt,
      }),
      ...approvedEditorial(post6PublishedAt),
    },
  })

  const post7PublishedAt = new Date(now - 1000 * 60 * 60 * 84).toISOString()
  const post7Doc = await payload.create({
    collection: 'posts',
    req,
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: {
      ...createPost7({
        heroImage: image3Doc,
        blockImage: imageHeroDoc,
        author: authorUser,
        categories: [categoryDocs[3].id, categoryDocs[4].id],
        publishedAt: post7PublishedAt,
      }),
      ...approvedEditorial(post7PublishedAt),
    },
  })

  // 6b. Seed naskah draf dengan variasi status Meja Redaksi (tidak tampil di /berita)
  payload.logger.info('— Menyiapkan naskah draf dengan variasi status meja redaksi...')
  const draftReviewedAt = new Date(now - 1000 * 60 * 60 * 30).toISOString()

  await payload.create({
    collection: 'posts',
    req,
    depth: 0,
    context: { disableRevalidate: true },
    data: createSubmittedDraft({
      heroImage: imageHeroDoc,
      categories: [categoryDocs[1].id],
      author: contributorUser,
      reviewer: reviewerUser,
      reviewedAt: draftReviewedAt,
    }),
  })
  await payload.create({
    collection: 'posts',
    req,
    depth: 0,
    context: { disableRevalidate: true },
    data: createRevisionDraft({
      heroImage: image2Doc,
      categories: [categoryDocs[1].id, categoryDocs[0].id],
      author: contributorUser,
      reviewer: reviewerUser,
      reviewedAt: draftReviewedAt,
    }),
  })
  await payload.create({
    collection: 'posts',
    req,
    depth: 0,
    context: { disableRevalidate: true },
    data: createPersonalDraft({
      heroImage: image1Doc,
      categories: [categoryDocs[2].id],
      author: contributorUser,
      reviewer: reviewerUser,
      reviewedAt: draftReviewedAt,
    }),
  })

  // Relasikan artikel terkait
  await payload.update({
    id: post4Doc.id,
    collection: 'posts',
    req,
    context: { disableRevalidate: true },
    data: {
      relatedPosts: [post5Doc.id, post6Doc.id],
    },
  })
  await payload.update({
    id: post1Doc.id,
    collection: 'posts',
    req,
    context: { disableRevalidate: true },
    data: {
      relatedPosts: [post4Doc.id, post2Doc.id],
    },
  })

  // 7. Seed Program Donasi
  payload.logger.info('— Menyiapkan katalog program donasi & wakaf...')
  await seedDonations(payload, imageHeroDoc.id, req)

  // 8. Seed Halaman Utama & Kontak
  payload.logger.info('— Menyiapkan halaman Beranda, Kontak, & Berita...')
  const [_, contactPage] = await Promise.all([
    payload.create({
      collection: 'pages',
      req,
      context: { disableRevalidate: true },
      depth: 0,
      data: home({ heroImage: imageHeroDoc, metaImage: image2Doc }),
    }),
    payload.create({
      collection: 'pages',
      req,
      context: { disableRevalidate: true },
      depth: 0,
      data: contactPageData(),
    }),
    payload.create({
      collection: 'pages',
      req,
      context: { disableRevalidate: true },
      depth: 0,
      data: {
        title: 'Berita',
        slug: 'berita',
        _status: 'published',
        layout: [],
      },
    }),
  ])

  // 9. Seed Halaman Profil Yayasan (Tentang Kami, Sejarah, Filosofi Logo, Visi-Misi, Legalitas)
  payload.logger.info('— Menyiapkan halaman profil yayasan (Tentang Kami, Sejarah, Filosofi Logo, Visi & Misi, Legalitas)...')
  await seedProfilePages(payload, req)

  // 10. Seed Menu Navigasi Header & Footer
  payload.logger.info('— Menyiapkan navigasi Header & Footer...')
  await Promise.all([
    payload.updateGlobal({
      slug: 'header',
      req,
      context: { disableRevalidate: true },
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Beranda',
              url: '/',
            },
            hasSubmenu: false,
          },
          {
            link: {
              type: 'custom',
              label: 'Tentang Kami',
              url: '/tentang-kami',
            },
            hasSubmenu: true,
            childrenLinks: [
              { label: 'Tentang Kami', url: '/tentang-kami', newTab: false },
              { label: 'Sejarah', url: '/sejarah', newTab: false },
              { label: 'Filosofi Logo', url: '/filosofi-logo', newTab: false },
              { label: 'Visi & Misi', url: '/visi-misi', newTab: false },
              { label: 'Legalitas', url: '/legalitas', newTab: false },
            ],
          },
          {
            link: {
              type: 'custom',
              label: 'Perguruan Tinggi',
              url: '#',
            },
            hasSubmenu: true,
            childrenLinks: [
              {
                label: 'Kampus Akademi Digital Bandung',
                url: 'https://digitalbdg.ac.id/',
                newTab: true,
              },
              {
                label: 'Kampus STAI Sabilu Salam Bandung',
                url: 'https://staisabilusalam.ac.id/',
                newTab: true,
              },
            ],
          },
          {
            link: {
              type: 'custom',
              label: 'Berita',
              url: '/berita',
            },
            hasSubmenu: false,
          },
          {
            link: {
              type: 'reference',
              label: 'Kontak',
              reference: {
                relationTo: 'pages',
                value: contactPage.id,
              },
            },
            hasSubmenu: false,
          },
        ],
      },
    }),
    payload.updateGlobal({
      slug: 'footer',
      req,
      context: { disableRevalidate: true },
      data: {
        about: {
          description:
            'Yayasan Insan Priangan berkomitmen mendampingi dan memberdayakan umat melalui program dakwah, pendidikan, sosial kemanusiaan, dan kesehatan demi terwujudnya kemandirian masyarakat.',
          legalText: 'SK Kemenkumham RI No. AHU-0012345.AH.01.04.Tahun 2020',
        },
        contact: {
          phone: '+62 821-2080-6767',
          whatsapp: '6282120806767',
          email: 'yayasaninsanpriangan@gmail.com',
          address: 'Surapati Core Blok F No. 17, Kota Bandung, Jawa Barat 40192',
          mapsUrl: 'https://maps.google.com/?q=Surapati+Core+Blok+F+No+17+Bandung',
        },
        socials: {
          instagram: 'https://instagram.com/insanpriangan',
          youtube: 'https://youtube.com/@insanpriangan',
          facebook: 'https://facebook.com/insanpriangan',
          tiktok: 'https://tiktok.com/@insanpriangan',
        },
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Beranda',
              url: '/',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Program Donasi',
              url: '/donasi',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Kabar Berita',
              url: '/berita',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Hubungi Kami',
              url: '/contact',
            },
          },
        ],
      },
    }),
  ])

  payload.logger.info('🎉 Database Yayasan Insan Priangan berhasil di-seed 100%!')

  try {
    const { revalidatePath, revalidateTag } = await import('next/cache')
    revalidateTag('global_header', { expire: 0 })
    revalidateTag('global_footer', { expire: 0 })
    revalidatePath('/', 'layout')
  } catch {
    // Abaikan jika dijalankan di luar konteks Next.js runtime
  }
}
