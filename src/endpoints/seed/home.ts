import type { RequiredDataFromCollectionSlug } from 'payload'
import type { Media } from '@/payload-types'

type HomeArgs = {
  heroImage: Media
  metaImage: Media
}

export const home: (args: HomeArgs) => RequiredDataFromCollectionSlug<'pages'> = ({
  heroImage,
  metaImage,
}) => {
  return {
    slug: 'home',
    _status: 'published',
    title: 'Beranda',
    meta: {
      title: 'Yayasan Insan Priangan | Menebar Kebaikan, Memberdayakan Ummat',
      description:
        'Lembaga pengelola pendidikan tinggi (Kampus ADB & Kampus STAI Sabilu Salam Bandung), beasiswa mahasiswa, Rumah Baca, dan kepedulian sosial kemanusiaan di Jawa Barat.',
      image: metaImage.id,
    },
    layout: [
      {
        blockType: 'heroBlock',
        layoutStyle: 'background',
        textPosition: 'left',
        textColorTheme: 'light',
        media: heroImage.id,
        links: [
          {
            link: {
              type: 'custom',
              appearance: 'default',
              label: 'Salurkan Donasi',
              url: '/donasi',
            },
          },
          {
            link: {
              type: 'custom',
              appearance: 'outline',
              label: 'Kabar Berita',
              url: '/berita',
            },
          },
        ],
        richText: {
          root: {
            type: 'root',
            format: '',
            indent: 0,
            version: 1,
            direction: 'ltr',
            children: [
              {
                type: 'heading',
                tag: 'h1',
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
                    text: 'Menebar Kebaikan, Memberdayakan Ummat',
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
                    text: 'Yayasan Insan Priangan hadir berkhidmat membangun masa depan generasi bangsa melalui penyelenggaraan pendidikan tinggi (Kampus ADB & Kampus STAI Sabilu Salam Bandung), program beasiswa mahasiswa, aktivasi literasi Rumah Baca, dan kepedulian sosial berkelanjutan di Jawa Barat.',
                    version: 1,
                  },
                ],
              },
            ],
          },
        },
      },
      {
        blockType: 'content',
        columns: [
          {
            size: 'oneThird',
            richText: {
              root: {
                type: 'root',
                format: '',
                indent: 0,
                version: 1,
                direction: 'ltr',
                children: [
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
                        text: 'Pendidikan Tinggi (Kampus ADB & Kampus STAI Sabilu Salam Bandung)',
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
                        text: 'Menyelenggarakan pendidikan tinggi unggul dan terakreditasi melalui Kampus ADB dan Kampus STAI Sabilu Salam Bandung guna mencetak talenta digital dan intelektual berakhlak mulia.',
                        version: 1,
                      },
                    ],
                  },
                ],
              },
            },
          },
          {
            size: 'oneThird',
            richText: {
              root: {
                type: 'root',
                format: '',
                indent: 0,
                version: 1,
                direction: 'ltr',
                children: [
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
                        text: 'Beasiswa & Rumah Baca',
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
                        text: 'Penyaluran Beasiswa Mahasiswa Insan Priangan serta pengembangan Rumah Baca Insan Priangan sebagai ruang literasi, sains, dan keterampilan teknologi bagi generasi muda.',
                        version: 1,
                      },
                    ],
                  },
                ],
              },
            },
          },
          {
            size: 'oneThird',
            richText: {
              root: {
                type: 'root',
                format: '',
                indent: 0,
                version: 1,
                direction: 'ltr',
                children: [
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
                        text: 'Layanan Sosial Berkelanjutan',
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
                        text: 'Tanggap darurat kemanusiaan terpadu (IPF Quick Response), santunan dhuafa, layanan kesehatan, dan program kepedulian sosial berbasis kearifan lokal Priangan.',
                        version: 1,
                      },
                    ],
                  },
                ],
              },
            },
          },
        ],
      },
      {
        blockType: 'cta',
        links: [
          {
            link: {
              type: 'custom',
              appearance: 'default',
              label: 'Salurkan Donasi Sekarang',
              url: '/donasi',
            },
          },
        ],
        richText: {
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
                    text: 'Mari Bergotong-Royong Membangun Pendidikan & Kemanusiaan',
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
                    text: 'Dukungan donasi Anda adalah investasi peradaban untuk mencetak sarjana tangguh, memperluas literasi generasi muda, dan menghadirkan pertolongan nyata bagi sesama.',
                    version: 1,
                  },
                ],
              },
            ],
          },
        },
      },
      {
        blockType: 'archive',
        introContent: {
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
                    text: 'Kabar & Berita Terbaru',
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
                    text: 'Informasi terkini kegiatan akademik perguruan tinggi, aksi kemanusiaan, dan program kerja Yayasan Insan Priangan.',
                    version: 1,
                  },
                ],
              },
            ],
          },
        },
        populateBy: 'collection',
        relationTo: 'posts',
        limit: 3,
      },
    ],
  }
}
