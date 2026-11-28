import { Banner } from '@payloadcms/ui/elements/Banner'
import React from 'react'
import { SeedButton } from './SeedButton'

import './index.scss'

const baseClass = 'before-dashboard'

const BeforeDashboard: React.FC = () => {
  return (
    <div className={baseClass}>
      <Banner className={`${baseClass}__banner`} type="success">
        <h4>Selamat datang di Dashboard Insan Priangan Foundation 👋</h4>
      </Banner>

      <p style={{ marginBottom: '0.75rem' }}>
        Berikut langkah-langkah cepat untuk mulai mengelola konten website:
      </p>

      <ul className={`${baseClass}__instructions`}>
        <li>
          <strong>Membuat Berita Baru</strong>
          <br />
          Klik menu <strong>Berita</strong> di sidebar kiri, lalu klik tombol{' '}
          <strong>&ldquo;Create New&rdquo;</strong>. Isi judul, konten, gambar unggulan, dan
          kategori. Klik <strong>&ldquo;Publish&rdquo;</strong> untuk menerbitkan, atau{' '}
          <strong>&ldquo;Save Draft&rdquo;</strong> untuk menyimpan draf.
        </li>

        <li>
          <strong>Mengedit Halaman (Pages)</strong>
          <br />
          Klik menu <strong>Pages</strong> di sidebar kiri. Pilih halaman yang ingin diedit dari
          daftar (Beranda, Kontak, dll). Ubah konten sesuai kebutuhan, lalu klik{' '}
          <strong>&ldquo;Save&rdquo;</strong> atau <strong>&ldquo;Publish&rdquo;</strong> untuk
          menyimpan perubahan.
        </li>

        <li>
          <strong>Mengelola Donasi</strong>
          <br />
          Gunakan menu <strong>Transaksi Donasi</strong> untuk memverifikasi donasi masuk, dan menu{' '}
          <strong>Form Donasi</strong> untuk mengatur rekening, QRIS, alokasi, serta nominal preset
          pada halaman <strong>/donasi</strong>.
        </li>

        <li>
          <strong>Mengatur Menu Navigasi &amp; Footer</strong>
          <br />
          Gunakan menu <strong>Globals → Header</strong> atau <strong>Footer</strong> di sidebar
          untuk menambah atau mengubah tautan navigasi website.
        </li>

        <li>
          <strong>Upload Media</strong>
          <br />
          Klik menu <strong>Media</strong> untuk mengunggah gambar atau file. File yang sudah
          diunggah bisa digunakan langsung di halaman, berita, dan donasi.
        </li>
      </ul>

      <p style={{ marginTop: '0.75rem', fontSize: '0.875rem', opacity: 0.7 }}>
        💡 Tip: Kunjungi{' '}
        <a href="/" target="_blank" rel="noopener noreferrer">
          halaman website
        </a>{' '}
        untuk melihat tampilan publik setelah menyimpan perubahan.
      </p>
    </div>
  )
}

export default BeforeDashboard
