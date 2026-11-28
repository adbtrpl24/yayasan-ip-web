import type { Category, Media, User } from '@/payload-types'
import type { RequiredDataFromCollectionSlug } from 'payload'

type DraftPostArgs = {
  heroImage: Media
  categories: (number | Category)[]
  author: User
  reviewer: User
  reviewedAt: string
}

type PostContent = RequiredDataFromCollectionSlug<'posts'>['content']

const paragraph = (text: string) => ({
  type: 'paragraph' as const,
  format: '' as const,
  indent: 0,
  version: 1,
  direction: 'ltr' as const,
  children: [
    {
      type: 'text' as const,
      detail: 0,
      format: 0,
      mode: 'normal' as const,
      style: '',
      text,
      version: 1,
    },
  ],
})

const heading = (text: string, tag: 'h2' | 'h3' = 'h2') => ({
  type: 'heading' as const,
  tag,
  format: '' as const,
  indent: 0,
  version: 1,
  direction: 'ltr' as const,
  children: [
    {
      type: 'text' as const,
      detail: 0,
      format: 0,
      mode: 'normal' as const,
      style: '',
      text,
      version: 1,
    },
  ],
})

const buildContent = (...blocks: (ReturnType<typeof heading> | ReturnType<typeof paragraph>)[]): PostContent =>
  ({
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: blocks,
    },
  }) as PostContent

/**
 * Naskah kontributor yang sudah diajukan ke meja redaksi (menunggu tinjauan editor).
 */
export const createSubmittedDraft = ({
  heroImage,
  categories,
  author,
}: DraftPostArgs): RequiredDataFromCollectionSlug<'posts'> => ({
  slug: 'pelatihan-kewirausahaan-digital-umkm-binaan',
  _status: 'draft',
  editorialStatus: 'submitted',
  submissionAction: 'draft',
  authors: [author],
  categories,
  title: 'Pelatihan Kewirausahaan Digital untuk 60 Pelaku UMKM Binaan Yayasan Insan Priangan',
  meta: {
    title: 'Pelatihan Kewirausahaan Digital UMKM Binaan | Yayasan Insan Priangan',
    description:
      'Yayasan Insan Priangan menggelar pelatihan kewirausahaan digital bagi 60 pelaku UMKM binaan agar mampu memasarkan produknya secara daring.',
    image: heroImage.id,
  },
  heroImage: heroImage.id,
  content: buildContent(
    heading('Dari Warung ke Etalase Daring'),
    paragraph(
      'Bandung — Sebanyak 60 pelaku usaha mikro binaan Yayasan Insan Priangan mengikuti pelatihan kewirausahaan digital selama dua hari di Aula Kampus Akademi Digital Bandung. Materi yang diberikan meliputi fotografi produk dengan ponsel, penulisan deskripsi produk, pengelolaan katalog di marketplace, hingga pencatatan keuangan sederhana.',
    ),
    heading('Pendampingan Lanjutan Tiga Bulan', 'h3'),
    paragraph(
      'Setelah pelatihan, setiap peserta akan mendapat pendampingan intensif selama tiga bulan oleh relawan mahasiswa dan praktisi pemasaran digital. Pendampingan mencakup evaluasi katalog, strategi promosi berbayar hemat biaya, serta penanganan keluhan pembeli.',
    ),
    paragraph(
      'Naskah ini diajukan oleh kontributor dan sedang menunggu verifikasi meja redaksi sebelum dapat tayang di portal berita yayasan.',
    ),
  ),
})

/**
 * Naskah yang dikembalikan editor dengan catatan revisi.
 */
export const createRevisionDraft = ({
  heroImage,
  categories,
  author,
  reviewer,
  reviewedAt,
}: DraftPostArgs): RequiredDataFromCollectionSlug<'posts'> => ({
  slug: 'renovasi-ruang-kelas-stai-sabilu-salam',
  _status: 'draft',
  editorialStatus: 'revision_needed',
  submissionAction: 'draft',
  revisionNotes:
    'Tambahkan data jumlah ruang kelas yang direnovasi dan sumber anggaran. Lengkapi juga kutipan dari pihak kampus, lalu ajukan ulang ke meja redaksi.',
  authors: [author],
  categories,
  reviewedBy: reviewer.id,
  reviewedAt,
  title: 'Renovasi Ruang Kelas Kampus STAI Sabilu Salam Bandung Masuki Tahap Akhir',
  meta: {
    title: 'Renovasi Ruang Kelas STAI Sabilu Salam | Yayasan Insan Priangan',
    description:
      'Renovasi ruang kelas Kampus STAI Sabilu Salam Bandung memasuki tahap akhir untuk mendukung kenyamanan proses belajar mahasiswa.',
    image: heroImage.id,
  },
  heroImage: heroImage.id,
  content: buildContent(
    heading('Meningkatkan Kenyamanan Pembelajaran'),
    paragraph(
      'Bandung — Renovasi sejumlah ruang kelas di Kampus STAI Sabilu Salam Bandung memasuki tahap akhir. Perbaikan mencakup penggantian plafon, pengecatan ulang dinding, penambahan penerangan, serta pemasangan kipas angin di setiap ruang.',
    ),
    paragraph(
      'Pimpinan kampus menyampaikan bahwa proses belajar mengajar tetap berjalan seperti biasa dengan memanfaatkan ruang kelas yang belum direnovasi.',
    ),
  ),
})

/**
 * Draf pribadi penulis yang belum diajukan ke meja redaksi.
 */
export const createPersonalDraft = ({
  heroImage,
  categories,
  author,
}: DraftPostArgs): RequiredDataFromCollectionSlug<'posts'> => ({
  slug: 'rencana-klinik-sehat-insan-priangan',
  _status: 'draft',
  editorialStatus: 'draft',
  submissionAction: 'draft',
  authors: [author],
  categories,
  title: 'Rencana Pembangunan Klinik Sehat Insan Priangan untuk Warga Prasejahtera',
  meta: {
    title: 'Rencana Klinik Sehat Insan Priangan | Yayasan Insan Priangan',
    description:
      'Yayasan Insan Priangan menyiapkan rencana pembangunan klinik sehat bagi warga prasejahtera di sekitar Bandung.',
    image: heroImage.id,
  },
  heroImage: heroImage.id,
  content: buildContent(
    heading('Layanan Kesehatan Terjangkau'),
    paragraph(
      'Yayasan Insan Priangan tengah menyusun rencana pembangunan Klinik Sehat Insan Priangan yang akan melayani pemeriksaan umum, posyandu lansia, dan konsultasi gizi bagi warga prasejahtera.',
    ),
  ),
})
