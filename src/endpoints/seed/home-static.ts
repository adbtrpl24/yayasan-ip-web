import type { RequiredDataFromCollectionSlug } from 'payload'

// Digunakan ketika database belum memiliki halaman sama sekali (belum di-seed)
export const homeStatic: RequiredDataFromCollectionSlug<'pages'> = {
  slug: 'home',
  _status: 'published',
  title: 'Beranda',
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
                  text: 'Yayasan Insan Priangan',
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
                  text: 'Selamat datang di website resmi Yayasan Insan Priangan. Database baru belum diinisialisasi konten utamanya.',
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
                  text: 'Silakan jalankan perintah ',
                  version: 1,
                },
                {
                  type: 'text',
                  detail: 0,
                  format: 1, // bold
                  mode: 'normal',
                  style: '',
                  text: 'pnpm run seed',
                  version: 1,
                },
                {
                  type: 'text',
                  detail: 0,
                  format: 0,
                  mode: 'normal',
                  style: '',
                  text: ' di terminal Anda atau buka ',
                  version: 1,
                },
                {
                  type: 'link',
                  children: [
                    {
                      type: 'text',
                      detail: 0,
                      format: 0,
                      mode: 'normal',
                      style: '',
                      text: 'Admin Dashboard',
                      version: 1,
                    },
                  ],
                  direction: 'ltr',
                  fields: {
                    linkType: 'custom',
                    newTab: false,
                    url: '/admin',
                  },
                  format: '',
                  indent: 0,
                  version: 2,
                },
                {
                  type: 'text',
                  detail: 0,
                  format: 0,
                  mode: 'normal',
                  style: '',
                  text: ' untuk mengatur dan membuat konten baru.',
                  version: 1,
                },
              ],
            },
          ],
        },
      },
    },
  ],
}
