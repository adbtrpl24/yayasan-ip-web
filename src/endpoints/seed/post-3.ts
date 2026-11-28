import { RequiredDataFromCollectionSlug } from 'payload'
import type { PostArgs } from './post-1'

export const post3: (args: PostArgs) => RequiredDataFromCollectionSlug<'posts'> = ({
  heroImage,
  blockImage,
  author,
  categories,
}) => {
  return {
    slug: 'titik-air-bersih-dan-mck-sehat-mulai-beroperasi',
    _status: 'published',
    authors: [author],
    categories: categories || [],
    title: 'Alhamdulillah! Titik Air Bersih dan MCK Sehat Mulai Beroperasi untuk Warga',
    meta: {
      title: 'Titik Air Bersih dan MCK Mulai Beroperasi | Yayasan Insan Priangan',
      description:
        'Fasilitas sumur artesis dan MCK sehat hasil program wakaf air bersih Yayasan Insan Priangan kini telah diresmikan dan mengalirkan berkah untuk ratusan KK.',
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
                text: 'Mengalirkan Kehidupan, Menuntaskan Krisis Air Bersih di Pelosok',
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
                text: 'Setelah melewati proses pengeboran sedalam 65 meter dan pemasangan sistem filtrasi serta instalasi toren air berkapasitas 2.000 liter, sumur air bersih komunal Yayasan Insan Priangan akhirnya resmi dibuka untuk warga. Suasana haru dan suka cita tampak jelas saat air bersih pertama kali mengalir deras dari kran-kran yang terpasang, disambut tepuk tangan dan takbir dari ratusan warga yang hadir.',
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
                text: 'Sejak bertahun-tahun, warga di kawasan ini terpaksa mengandalkan air sungai yang tercemar atau membeli air bersih dari tangki keliling dengan harga yang tidak terjangkau. Terutama pada musim kemarau, perempuan dan anak-anak harus berjalan kaki lebih dari dua kilometer sambil memikul jeriken untuk mendapatkan air. Kondisi inilah yang mendorong Yayasan Insan Priangan menginisiasi program Wakaf Air Bersih sebagai solusi permanen.',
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
                text: 'Proses Panjang dari Survei hingga Pengeboran',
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
                text: 'Tim relawan Yayasan Insan Priangan bersama tenaga ahli hidrogeologi melakukan survei lapangan selama tiga bulan untuk menentukan titik pengeboran yang paling optimal. Setelah menemukan lapisan akuifer yang baik pada kedalaman 65 meter, proses pengeboran dilakukan selama 12 hari menggunakan mesin bor rotary. Hasilnya, debit air yang diperoleh mencapai 1,5 liter per detik — cukup untuk memenuhi kebutuhan lebih dari 400 kepala keluarga.',
                version: 1,
              },
            ],
          },
          {
            type: 'block',
            fields: {
              blockName: 'Dokumentasi Peresmian Fasilitas Air Bersih',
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
                text: 'Selain sumur artesis utama, yayasan juga membangun fasilitas MCK (Mandi Cuci Kakus) sehat berkapasitas 8 bilik yang terpisah antara laki-laki dan perempuan. MCK ini dilengkapi dengan sistem septic tank biofilter ramah lingkungan, sistem pengolahan limbah sederhana, dan lampu penerangan dari panel surya kecil agar dapat beroperasi selama 24 jam.',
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
                text: 'Dampak Nyata bagi Kesehatan dan Ekonomi Warga',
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
                text: 'Ketua RT 05 Desa Sukamaju, Bapak Asep Kusnadi, mengungkapkan betapa besar dampak program ini bagi warganya. "Kami sudah lama mengidam-idamkan air bersih yang mudah diakses. Dulu, anak-anak sering sakit perut karena minum air sungai. Sekarang insyaAllah mereka bisa lebih sehat. Terima kasih kepada seluruh donatur dan Yayasan Insan Priangan," ujarnya penuh haru.',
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
                text: 'Puskesmas kecamatan setempat memproyeksikan angka penyakit diare dan infeksi saluran pernapasan pada anak balita akan turun signifikan dalam enam bulan ke depan. Selain berdampak pada kesehatan, kehadiran air bersih juga menghemat pengeluaran warga: rata-rata setiap keluarga sebelumnya menghabiskan Rp150.000–Rp250.000 per bulan hanya untuk membeli air bersih dari tangki keliling.',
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
                text: 'Kini warga dan jamaah musholla tidak lagi harus berjalan jauh memikul jeriken saat musim kemarau tiba. Seluruh pemeliharaan pompa dan instalasi akan didampingi secara berkala oleh tim relawan Yayasan Insan Priangan. Kelompok pengelola air warga (KPA) juga telah dibentuk dan dilatih untuk memastikan keberlanjutan operasional fasilitas ini secara mandiri. Program ini adalah bukti nyata bahwa wakaf, jika dikelola dengan baik dan amanah, mampu mengubah kehidupan masyarakat secara nyata dan berkelanjutan.',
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
