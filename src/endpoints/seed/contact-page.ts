import { RequiredDataFromCollectionSlug } from 'payload'

export const contact: () => RequiredDataFromCollectionSlug<'pages'> = () => {
  return {
    slug: 'contact',
    _status: 'published',
    title: 'Kontak Kami',
    meta: {
      title: 'Kontak Kami | Yayasan Insan Priangan',
      description:
        'Informasi alamat kantor sekretariat, nomor WhatsApp layanan donasi, email resmi, dan rekening Yayasan Insan Priangan.',
    },
    layout: [
      {
        blockType: 'heroBlock',
        layoutStyle: 'center',
        textPosition: 'center',
        textColorTheme: 'dark',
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
                    text: 'Hubungi Yayasan Insan Priangan',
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
                    text: 'Silakan hubungi kami untuk informasi program kebaikan, konfirmasi transfer donasi, kemitraan wakaf, atau silaturahmi langsung ke kantor sekretariat.',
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
                        text: 'Kantor Sekretariat',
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
                        text: 'Jl. Raya Priangan No. 123, Jawa Barat, Indonesia',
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
                        text: 'Jam Layanan: Senin - Jumat (08.00 - 16.00 WIB)',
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
                        text: 'Kontak & WhatsApp',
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
                        text: 'WhatsApp CS: +62 812-3456-7890',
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
                        text: 'Email: info@insanpriangan.org',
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
                        text: 'Rekening Donasi Resmi',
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
                        text: 'Bank Syariah Indonesia (BSI): 7123-456-789\na.n. Yayasan Insan Priangan',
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
    ],
  }
}
