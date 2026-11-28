import fs from 'fs'
import path from 'path'
import { captureRealAdminSnapshot } from './capture-real-admin'
import { generateAdminSnapshotHtml } from './admin-snapshot-template'

const ROOT_DIR = process.cwd()
const OUT_DIR = path.join(ROOT_DIR, 'out')
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')
const NEXT_DIR = path.join(ROOT_DIR, '.next')
const SERVER_APP_DIR = path.join(NEXT_DIR, 'server', 'app')
const STATIC_DIR = path.join(NEXT_DIR, 'static')

function copyDirRecursive(src: string, dest: string) {
  if (!fs.existsSync(src)) return
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true })
  }

  const entries = fs.readdirSync(src, { withFileTypes: true })
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name)
    const destPath = path.join(dest, entry.name)

    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath)
    } else {
      fs.copyFileSync(srcPath, destPath)
    }
  }
}

function getAllFiles(dir: string, baseDir: string = dir): string[] {
  let results: string[] = []
  if (!fs.existsSync(dir)) return results

  const list = fs.readdirSync(dir, { withFileTypes: true })
  for (const item of list) {
    const fullPath = path.join(dir, item.name)
    if (item.isDirectory()) {
      results = results.concat(getAllFiles(fullPath, baseDir))
    } else {
      results.push(path.relative(baseDir, fullPath))
    }
  }
  return results
}

async function runStaticExport() {
  console.log('🚀 Memulai proses ekspor web statis (Jamstack Export)...')

  // 1. Bersihkan & siapkan folder out/
  if (fs.existsSync(OUT_DIR)) {
    console.log('🧹 Membersihkan folder out/ lama...')
    fs.rmSync(OUT_DIR, { recursive: true, force: true })
  }
  fs.mkdirSync(OUT_DIR, { recursive: true })

  // 2. Salin seluruh isi folder public/ (media gambar, logo, favicon, sitemap, robots)
  if (fs.existsSync(PUBLIC_DIR)) {
    console.log('📦 Menyalin aset publik (public/ -> out/)...')
    copyDirRecursive(PUBLIC_DIR, OUT_DIR)
  }

  // 3. Salin bundle client Next.js (_next/static)
  const destNextStatic = path.join(OUT_DIR, '_next', 'static')
  if (fs.existsSync(STATIC_DIR)) {
    console.log('📦 Menyalin bundle skrip client (.next/static -> out/_next/static)...')
    copyDirRecursive(STATIC_DIR, destNextStatic)
  } else {
    console.warn('⚠️ Folder .next/static tidak ditemukan! Pastikan telah menjalankan build terlebih dahulu.')
  }

  // 4. Salin halaman HTML terkompilasi dari .next/server/app
  if (fs.existsSync(SERVER_APP_DIR)) {
    console.log('📄 Mengompilasi dan menata struktur file HTML statis...')
    const allFiles = getAllFiles(SERVER_APP_DIR)
    const htmlFiles = allFiles.filter(
      (f) =>
        f.endsWith('.html') &&
        !f.includes('_global-error') &&
        !f.startsWith('admin') &&
        !f.startsWith('api'),
    )

    /**
     * Rewrite semua referensi URL media dari Payload CMS API endpoint ke path statis.
     *
     * Payload menyimpan URL media sebagai:
     *   /api/media/file/<filename>?<timestamp>       (relative)
     *   http://localhost:3000/api/media/file/<filename>?<timestamp> (absolute dev)
     *
     * Di folder out/, media sudah disalin ke /media/<filename> (dari public/media/).
     * Jadi kita rewrite menjadi /media/<filename> (tanpa query string timestamp).
     */
    function rewriteMediaUrls(html: string): string {
      // 1. Rewrite absolute dev URLs: http://localhost:3000/api/media/file/<file>?xxx → /media/<file>
      html = html.replace(
        /https?:\/\/[^"'\s]+\/api\/media\/file\/([^"'?\s]+)(?:\?[^"'\s]*)?/g,
        '/media/$1',
      )
      // 2. Rewrite relative API URLs: /api/media/file/<file>?xxx → /media/<file>
      html = html.replace(/\/api\/media\/file\/([^"'?\s\\]+)(?:\?[^"'\s\\]*)?/g, '/media/$1')
      // 3. Rewrite JSON-encoded variants (URL-encoded in __NEXT_DATA__ or inline JSON):
      //    \/api\/media\/file\/<file>  →  \/media\/<file>
      html = html.replace(
        /\\\/api\\\/media\\\/file\\\/([^"'?\s\\]+?)(?:\\?[^"'\s\\]*)?(?=\\[/"'])/g,
        '\\/media\\/$1',
      )
      return html
    }

    let pageCount = 0
    let totalRewritten = 0

    for (const relPath of htmlFiles) {
      const srcFile = path.join(SERVER_APP_DIR, relPath)
      const normPath = relPath.replace(/\\/g, '/')

      // Baca, rewrite URL media, lalu tulis ke out/
      let html = fs.readFileSync(srcFile, 'utf-8')
      const before = html
      html = rewriteMediaUrls(html)
      if (html !== before) totalRewritten++

      // Tangani halaman 404
      if (normPath === '_not-found.html') {
        fs.writeFileSync(path.join(OUT_DIR, '404.html'), html, 'utf-8')
        fs.writeFileSync(path.join(OUT_DIR, '_not-found.html'), html, 'utf-8')
        pageCount++
        continue
      }

      const destFile = path.join(OUT_DIR, normPath)
      const destDir = path.dirname(destFile)
      if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true })
      }

      // Tulis file HTML utama dengan URL yang sudah di-rewrite
      fs.writeFileSync(destFile, html, 'utf-8')
      pageCount++

      // Gandakan sebagai [folder]/index.html untuk Pretty URLs universal (Apache, Nginx, cPanel, GitHub Pages)
      if (normPath !== 'index.html' && normPath.endsWith('.html')) {
        const routeName = normPath.slice(0, -5) // buang '.html'
        const prettyDir = path.join(OUT_DIR, routeName)
        if (!fs.existsSync(prettyDir)) {
          fs.mkdirSync(prettyDir, { recursive: true })
        }
        fs.writeFileSync(path.join(prettyDir, 'index.html'), html, 'utf-8')
      }
    }

    console.log(`✅ Berhasil mengekspor ${pageCount} file HTML statis ke folder out/!`)
    console.log(`🔗 URL media di-rewrite pada ${totalRewritten} halaman (/api/media/file/ → /media/).`)

    // 5. Buat sitemap.xml statis mandiri yang memuat seluruh URL publik terkompilasi
    const domain = process.env.NEXT_PUBLIC_SERVER_URL || 'https://insanpriangan.org'
    const today = new Date().toISOString().split('T')[0]
    const urls: string[] = ['']

    for (const relPath of htmlFiles) {
      const norm = relPath.replace(/\\/g, '/')
      if (norm === '_not-found.html' || norm === 'posts.html') continue
      if (norm === 'index.html') continue
      if (norm.endsWith('.html')) {
        urls.push('/' + norm.slice(0, -5))
      }
    }

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${domain}${u}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u === '' || u === '/donasi' ? 'daily' : 'weekly'}</changefreq>
    <priority>${u === '' ? '1.0' : u === '/donasi' ? '0.9' : '0.8'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`

    fs.writeFileSync(path.join(OUT_DIR, 'sitemap.xml'), sitemapXml, 'utf-8')
    console.log(`📄 Menghasilkan sitemap.xml statis mandiri (${urls.length} URL publik).`)
  } else {
    console.error('❌ Folder .next/server/app tidak ditemukan. Jalankan build terlebih dahulu.')
    process.exit(1)
  }

  // 6. Buat snapshot real 1:1 view untuk halaman Admin (/admin/index.html & /admin/login/index.html)
  const captured = await captureRealAdminSnapshot()
  if (!captured) {
    console.log('ℹ️ Menggunakan fallback snapshot visual preview untuk dashboard admin...')
    const adminDir = path.join(OUT_DIR, 'admin')
    if (!fs.existsSync(adminDir)) {
      fs.mkdirSync(adminDir, { recursive: true })
    }
    const adminHtml = generateAdminSnapshotHtml()
    fs.writeFileSync(path.join(adminDir, 'index.html'), adminHtml, 'utf-8')
    fs.writeFileSync(path.join(OUT_DIR, 'admin.html'), adminHtml, 'utf-8')
  }

  // 7. Tambahkan file .nojekyll (mencegah GitHub Pages mengabaikan folder _next)
  fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '', 'utf-8')
  console.log('📄 Menambahkan .nojekyll untuk kompatibilitas GitHub Pages.')

  console.log('\n======================================================')
  console.log('🎉 EKSPOR WEB STATIS SELESAI DENGAN SUKSES!')
  console.log('📁 Seluruh file web statis tersedia di folder: out/')
  console.log('💡 Cara menguji hasil secara lokal tanpa server:')
  console.log('   pnpm start:static  (atau: npx serve out)')
  console.log('🌐 Cara upload mandiri ke hosting:')
  console.log('   1. cPanel: Upload isi folder out/ ke public_html/')
  console.log('   2. GitHub Pages: Push isi out/ ke branch gh-pages')
  console.log('   3. Cloudflare Pages: Drag & drop folder out/ ke dashboard')
  console.log('======================================================\n')
}

runStaticExport().catch((err) => {
  console.error('❌ Terjadi kesalahan saat ekspor statis:', err)
  process.exit(1)
})
