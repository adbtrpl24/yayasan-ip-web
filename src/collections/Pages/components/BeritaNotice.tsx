'use client'
import React from 'react'

export const BeritaNotice: React.FC = () => {
  return (
    <div
      style={{
        padding: '1.25rem 1.5rem',
        borderRadius: '0.5rem',
        border: '1px solid var(--theme-elevation-200, #e5e7eb)',
        backgroundColor: 'var(--theme-elevation-50, #f9fafb)',
        marginBottom: '1.5rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
        <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>
          📢 Pengaturan Khusus Halaman Berita (/berita)
        </h4>
      </div>
      <p
        style={{
          margin: '0 0 0.75rem 0',
          fontSize: '0.875rem',
          color: 'var(--theme-elevation-600, #4b5563)',
          lineHeight: 1.5,
        }}
      >
        Halaman ini secara otomatis menyajikan seluruh kumpulan berita dari koleksi Berita. Anda dapat mengkustomisasi tampilan halaman ini dengan leluasa:
      </p>
      <div
        style={{
          borderLeft: '3px solid var(--theme-primary-500, #2563eb)',
          paddingLeft: '0.75rem',
          margin: '0.75rem 0',
          fontSize: '0.85rem',
          color: 'var(--theme-elevation-700, #374151)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.35rem',
        }}
      >
        <div>
          • <strong>Judul Halaman:</strong> Digunakan sebagai judul utama / fallback jika tidak memakai Hero Banner.
        </div>
        <div>
          • <strong>Tata Letak (Blocks):</strong> Tambahkan <em>Hero Banner</em> untuk menampilkan foto penuh atau pengantar redaksi di atas arsip berita. Anda juga dapat menambahkan blok lain (CTA, Banner, dll).
        </div>
        <div>
          • <strong>Tab SEO:</strong> Kelola judul pencarian (Meta Title), Meta Description, dan foto pratinjau sosial khusus halaman /berita.
        </div>
        <div>
          • <strong>Kumpulan Berita:</strong> Dikelola langsung melalui menu <strong>Berita</strong> di sidebar admin (URL: <code>/berita/[slug]</code>).
        </div>
      </div>
    </div>
  )
}
