import type { Category, Media, User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  heroImage: Media
  blockImage: Media
  author: User
  categories?: (number | Category)[]
}

export const post1: (args: PostArgs) => RequiredDataFromCollectionSlug<'posts'> = ({
  heroImage,
  blockImage,
  author,
  categories,
}) => {
  return {
    slug: 'penyaluran-santunan-sembako-yatim-dhuafa',
    _status: 'published',
    authors: [author],
    categories: categories || [],
    title: 'Penyaluran Paket Sembako dan Santunan untuk 150 Santri Yatim di Priangan Timur',
    meta: {
      title: 'Penyaluran Paket Sembako dan Santunan Santri Yatim | Yayasan Insan Priangan',
      description:
        'Yayasan Insan Priangan menyalurkan paket sembako dan santunan tunai kepada 150 santri yatim dan dhuafa dalam rangka mendukung pemenuhan gizi dan pendidikan.',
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
                text: 'Menebar Senyum dan Kebahagiaan untuk Generasi Qur\'ani',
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
                text: 'Alhamdulillah, pada akhir pekan lalu Yayasan Insan Priangan kembali menyalurkan amanah dari para donatur dan muhsinin berupa 150 paket sembako bergizi serta uang saku santunan bagi para santri yatim dan dhuafa di wilayah Priangan Timur. Kegiatan ini disambut dengan penuh keharuan oleh para santri, pengasuh pondok pesantren, dan wali santri yang hadir.',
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
                text: 'Kegiatan ini merupakan bagian dari program rutin Santunan Sosial Kemanusiaan Yayasan Insan Priangan yang diselenggarakan setiap kuartal. Program ini dirancang secara khusus untuk memastikan para santri yang tengah menuntut ilmu dan menghafal Al-Qur\'an dapat tercukupi kebutuhan dasar nutrisinya, sehingga konsentrasi belajar mereka tidak terganggu oleh masalah ekonomi keluarga.',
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
                text: 'Proses Seleksi Penerima Manfaat yang Ketat dan Transparan',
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
                text: 'Proses identifikasi penerima manfaat dilakukan selama tiga pekan sebelumnya melalui koordinasi intensif bersama pengasuh pondok pesantren, ketua RT/RW setempat, dan tenaga kesejahteraan sosial kecamatan. Setiap nama dalam daftar 150 penerima telah diverifikasi secara berlapis untuk memastikan bantuan benar-benar tepat sasaran kepada keluarga yatim dan dhuafa yang paling membutuhkan.',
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
                text: 'Tiap paket sembako yang disalurkan berisi beras 5 kg, minyak goreng 2 liter, gula pasir 1 kg, susu UHT 6 kotak, mi instan bergizi, sarden kaleng, dan aneka kebutuhan pokok lainnya. Nilainya setara dengan kebutuhan nutrisi satu keluarga selama dua minggu. Selain sembako, setiap santri yatim menerima amplop santunan tunai yang langsung diserahkan oleh perwakilan yayasan.',
                version: 1,
              },
            ],
          },
          {
            type: 'block',
            fields: {
              blockName: 'Dokumentasi Penyaluran Sembako',
              blockType: 'mediaBlock',
              media: blockImage.id,
            },
            format: '',
            version: 2,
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
                text: 'Harapan Para Santri dan Respons Pengasuh Pondok',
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
                text: 'Ustaz Hasan Basri, pengasuh Pondok Pesantren Al-Furqon yang menjadi salah satu lokasi distribusi, mengungkapkan rasa syukur yang mendalam. "Alhamdulillah, kehadiran Yayasan Insan Priangan sangat membantu meringankan beban para santri kami, terutama yang berasal dari keluarga kurang mampu. Semoga Allah SWT senantiasa meridhai amal baik para donatur dan pengurus yayasan," ujarnya.',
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
                text: 'Salah seorang santri penerima, Muhammad Farhan (14 tahun), yang telah menghafal 18 juz Al-Qur\'an, mengaku bantuan ini sangat berarti baginya. "Saya bisa lebih fokus menghafal karena tidak memikirkan kebutuhan sehari-hari. Terima kasih kepada para donatur yang sudah peduli," tuturnya dengan mata berkaca-kaca.',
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
                text: 'Komitmen Yayasan untuk Keberlanjutan Program',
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
                text: 'Ketua Bidang Sosial Yayasan Insan Priangan menegaskan bahwa program santunan ini akan terus berlanjut dan bahkan diperluas cakupannya pada tahun depan. Yayasan sedang menyusun skema beasiswa penuh bagi santri penghafal Al-Qur\'an berprestasi, yang mencakup biaya pendidikan, akomodasi, dan tunjangan bulanan hingga mereka menyelesaikan program tahfidz 30 juz.',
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
                text: 'Kami mengucapkan jazakumullah khairan katsiran kepada seluruh donatur yang telah menyisihkan sebagian rezekinya. Semoga setiap bulir beras dan kebaikan yang diberikan dibalas oleh Allah SWT dengan pahala berlipat ganda, keberkahan berlimpah, dan kemudahan dalam setiap urusan dunia dan akhirat. Bagi Anda yang ingin turut serta dalam program berikutnya, silakan kunjungi portal donasi kami.',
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
