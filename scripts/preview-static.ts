import fs from 'fs'
import http from 'http'
import path from 'path'

const ROOT_DIR = process.cwd()
const OUT_DIR = path.join(ROOT_DIR, 'out')
const DEFAULT_PORT = parseInt(process.env.PORT || '3000', 10)

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

function resolveFilePath(reqUrl: string): { filePath: string; exists: boolean; is404: boolean } {
  const urlPath = reqUrl.split('?')[0].split('#')[0]
  let decodedPath: string
  try {
    decodedPath = decodeURIComponent(urlPath)
  } catch {
    decodedPath = urlPath
  }

  // Mencegah directory traversal
  const safePath = path.normalize(decodedPath).replace(/^(\.\.[\/\\])+/, '')
  let targetPath = path.join(OUT_DIR, safePath)

  // 1. Cek jika langsung berupa file
  if (fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
    return { filePath: targetPath, exists: true, is404: false }
  }

  // 2. Jika direktori atau berakhiran '/', cari index.html
  if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
    const indexPath = path.join(targetPath, 'index.html')
    if (fs.existsSync(indexPath)) {
      return { filePath: indexPath, exists: true, is404: false }
    }
  }

  // 3. Clean URLs: coba tambahkan '.html'
  const htmlPath = targetPath + '.html'
  if (fs.existsSync(htmlPath)) {
    return { filePath: htmlPath, exists: true, is404: false }
  }

  // 4. Clean URLs: coba tambahkan '/index.html'
  const folderIndexPath = path.join(targetPath, 'index.html')
  if (fs.existsSync(folderIndexPath)) {
    return { filePath: folderIndexPath, exists: true, is404: false }
  }

  // 5. Fallback ke 404.html jika ada
  const notFoundPath = path.join(OUT_DIR, '404.html')
  if (fs.existsSync(notFoundPath)) {
    return { filePath: notFoundPath, exists: true, is404: true }
  }

  return { filePath: targetPath, exists: false, is404: true }
}

async function startServer(port: number): Promise<void> {
  if (!fs.existsSync(OUT_DIR)) {
    console.error('❌ Folder "out/" belum ditemukan!')
    console.error('Silakan jalankan perintah build statis terlebih dahulu:\n')
    console.error('   pnpm build:static\n')
    process.exit(1)
  }

  const server = http.createServer((req, res) => {
    const { filePath, exists, is404 } = resolveFilePath(req.url || '/')

    if (!exists) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('404 Not Found')
      return
    }

    try {
      const ext = path.extname(filePath).toLowerCase()
      const contentType = MIME_TYPES[ext] || 'application/octet-stream'
      const stat = fs.statSync(filePath)

      res.writeHead(is404 ? 404 : 200, {
        'Content-Type': contentType,
        'Content-Length': stat.size,
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-cache',
      })

      const readStream = fs.createReadStream(filePath)
      readStream.pipe(res)
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('500 Internal Server Error')
    }
  })

  server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`⚠️ Port ${port} sedang digunakan, mencoba port ${port + 1}...`)
      startServer(port + 1)
    } else {
      console.error('❌ Terjadi kesalahan server:', err)
      process.exit(1)
    }
  })

  server.listen(port, () => {
    const baseUrl = `http://localhost:${port}`
    console.log('\n┌────────────────────────────────────────────────────────┐')
    console.log('│   🌐 YAYASAN INSAN PRIANGAN — STATIC PREVIEW SERVER     │')
    console.log('├────────────────────────────────────────────────────────┤')
    console.log(`│   ➜  Website:   ${baseUrl.padEnd(38)} │`)
    console.log(`│   ➜  Admin:     ${(baseUrl + '/admin/').padEnd(38)} │`)
    console.log(`│   ➜  Donasi:    ${(baseUrl + '/donasi').padEnd(38)} │`)
    console.log(`│   ➜  Berita:    ${(baseUrl + '/berita').padEnd(38)} │`)
    console.log(`│   ➜  Folder:    out/                                   │`)
    console.log('├────────────────────────────────────────────────────────┤')
    console.log('│   Tekan Ctrl + C untuk menghentikan server.            │')
    console.log('└────────────────────────────────────────────────────────┘\n')
  })

  process.on('SIGINT', () => {
    console.log('\n🛑 Server pratinjau statis dihentikan.')
    process.exit(0)
  })

  process.on('SIGTERM', () => {
    console.log('\n🛑 Server pratinjau statis dihentikan.')
    process.exit(0)
  })
}

startServer(DEFAULT_PORT)
