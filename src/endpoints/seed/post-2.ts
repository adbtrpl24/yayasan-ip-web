import { RequiredDataFromCollectionSlug } from 'payload'
import type { PostArgs } from './post-1'

export const post2: (args: PostArgs) => RequiredDataFromCollectionSlug<'posts'> = ({
  heroImage,
  blockImage,
  author,
  categories,
}) => {
  return {
    slug: 'progres-pembangunan-asrama-santri-tahfidz-quran',
    _status: 'published',
    authors: [author],
    categories: categories || [],
    title: 'Progres Pembangunan Asrama Santri Tahfidz Qur\'an Memasuki Tahap Pengecoran',
    meta: {
      title: 'Progres Pembangunan Asrama Santri Tahfidz | Yayasan Insan Priangan',
      description:
        'Laporan perkembangan fisik pembangunan asrama santri penghafal Al-Qur\'an Yayasan Insan Priangan dari dana wakaf produktif.',
      image: heroImage.id,
    },
    heroImage: heroImage.id,
    content: {
      root: {
        type: 'root',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        children: [
          {
            type: 'heading',
            tag: 'h2',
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
                text: "Membangun Fasilitas Belajar dan Istirahat yang Layak bagi Para Penghafal Al-Qur'an",
                version: 1,
              },
            ],
          },
          {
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
                text: "Dengan memanjatkan puji syukur ke hadirat Allah SWT, pembangunan fisik Asrama Santri Tahfidz Yayasan Insan Priangan kini telah mencapai tahap pengecoran dak lantai kedua. Pekerjaan konstruksi terus dipercepat sesuai jadwal agar fasilitas ini dapat segera ditempati oleh para santri pada awal tahun ajaran baru mendatang.",
                version: 1,
              },
            ],
          },
          {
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
                text: "Pembangunan asrama ini sepenuhnya dibiayai dari dana wakaf produktif yang terkumpul melalui program Wakaf Pembangunan Fasilitas Santri Yayasan Insan Priangan. Hingga saat ini, lebih dari 320 wakif dari seluruh penjuru Indonesia telah berkontribusi dengan total dana yang terkumpul melampaui target awal. Ini menjadi bukti nyata betapa besar kepercayaan dan antusiasme masyarakat terhadap program pendidikan yang dikelola yayasan.",
                version: 1,
              },
            ],
          },
          {
            type: 'heading',
            tag: 'h3',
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
                text: 'Detail Fasilitas yang Akan Tersedia',
                version: 1,
              },
            ],
          },
          {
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
                text: "Asrama berlantai tiga ini dirancang dengan mempertimbangkan kenyamanan dan produktivitas santri secara menyeluruh. Lantai pertama akan difungsikan sebagai ruang bersama, aula serbaguna, dan dapur komunal. Lantai kedua dan ketiga akan menjadi kamar tidur santri yang dilengkapi ventilasi alami yang baik, lemari pakaian individual, dan sistem pencahayaan hemat energi.",
                version: 1,
              },
            ],
          },
          {
            type: 'block',
            fields: {
              blockName: 'Dokumentasi Konstruksi Asrama',
              blockType: 'mediaBlock',
              media: blockImage.id,
            },
            format: '',
            version: 2,
          },
          {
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
                text: "Selain kamar tidur, asrama ini juga akan dilengkapi dengan ruang halaqah Al-Qur'an berkapasitas 30 santri, perpustakaan mini dengan koleksi kitab dan buku Islam pilihan, ruang konsultasi dengan ustaz pembimbing, serta fasilitas sanitasi modern yang higienis. Desain keseluruhan bangunan mengadopsi konsep arsitektur hijau dengan pemanfaatan cahaya matahari alami secara maksimal.",
                version: 1,
              },
            ],
          },
          {
            type: 'heading',
            tag: 'h3',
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
                text: 'Target Penyelesaian dan Kapasitas Santri',
                version: 1,
              },
            ],
          },
          {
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
                text: "Berdasarkan proyeksi tim konstruksi, keseluruhan bangunan asrama ditargetkan rampung dalam waktu empat bulan ke depan, dilanjutkan dengan proses finishing interior selama dua bulan. Asrama ini direncanakan mampu menampung hingga 80 santri tahfidz secara bersamaan. Prioritas penerimaan akan diberikan kepada santri yatim dan dhuafa berprestasi yang berasal dari keluarga kurang mampu di wilayah Jawa Barat.",
                version: 1,
              },
            ],
          },
          {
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
                text: "Program tahfidz yang akan diselenggarakan di asrama ini didesain secara komprehensif: santri tidak hanya menghafal Al-Qur'an, tetapi juga mendapatkan pembinaan akhlak, bimbingan belajar akademis formal, pelatihan keterampilan hidup, serta pendampingan karir untuk masa depan. Yayasan berkomitmen menjadikan setiap lulusan program ini sebagai insan kamil yang siap berkontribusi untuk agama, bangsa, dan masyarakat.",
                version: 1,
              },
            ],
          },
          {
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
                text: "Setiap rupiah wakaf yang Anda salurkan menjadi investasi jariyah abadi yang pahalanya terus mengalir bahkan setelah kita kembali kepada Allah SWT. Kami mengundang seluruh kaum muslimin untuk turut serta menorehkan nama dalam barisan para wakif yang ikut membangun generasi penghafal Al-Qur'an terbaik untuk peradaban Islam.",
                version: 1,
              },
            ],
          },
        ],
      },
    },
    relatedPosts: [],
  }
}
