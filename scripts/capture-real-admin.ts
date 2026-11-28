import { spawn, type ChildProcess } from 'child_process'
import fs from 'fs'
import path from 'path'

const ROOT_DIR = process.cwd()
const OUT_DIR = path.join(ROOT_DIR, 'out')
const NEXT_BIN = path.join(ROOT_DIR, 'node_modules', 'next', 'dist', 'bin', 'next')

/** Kredensial superadmin seed (dapat dioverride lewat environment variable). */
const ADMIN_EMAIL = process.env.STATIC_ADMIN_EMAIL || 'superadmin@insanpriangan.org'
const ADMIN_PASSWORD = process.env.STATIC_ADMIN_PASSWORD || 'Password123!'

/** Slug koleksi sesuai `src/payload.config.ts`. */
const COLLECTIONS = [
  'pages',
  'posts',
  'categories',
  'form-donation',
  'donation-transactions',
  'users',
  'media',
] as const

/** Slug globals sesuai `src/payload.config.ts`. */
const GLOBALS = ['header', 'footer'] as const

type CapturedRoute = {
  route: string
  label: string
}

const STATUS_PILL = `
      <div id="static-preview-pill" style="position:fixed;bottom:16px;right:16px;z-index:99999;background:rgba(15,23,42,0.92);color:#f8fafc;padding:8px 14px;border-radius:20px;font-size:12px;font-family:-apple-system,BlinkMacSystemFont,sans-serif;font-weight:600;box-shadow:0 4px 14px rgba(0,0,0,0.35);border:1px solid rgba(255,255,255,0.18);display:flex;align-items:center;gap:8px;backdrop-filter:blur(10px);">
        <span style="width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 8px #10b981;"></span>
        <span>Payload CMS 3.x — Real View 1:1 (Mode Statis)</span>
      </div>
    `

/**
 * Memeriksa apakah port lokal sedang melayani Payload CMS
 */
async function checkServer(port: number): Promise<boolean> {
  try {
    const res = await fetch(`http://localhost:${port}/admin/login`, {
      signal: AbortSignal.timeout(1500),
    })
    return res.status === 200 || res.status === 307 || res.status === 308
  } catch {
    return false
  }
}

/**
 * Menjalankan instance Next.js sementara di port khusus lalu menunggu sampai siap.
 */
async function startTemporaryServer(port: number): Promise<ChildProcess | null> {
  console.log(`🚀 Menjalankan instance server Next.js sementara di port ${port}...`)

  const child = spawn(process.execPath, [NEXT_BIN, 'start', '-p', String(port)], {
    cwd: ROOT_DIR,
    env: { ...process.env, NODE_OPTIONS: '--no-deprecation' },
    stdio: 'pipe',
  })

  child.stderr?.on('data', (chunk: Buffer) => {
    const text = chunk.toString().trim()
    if (text) console.warn(`   [next] ${text}`)
  })

  for (let i = 0; i < 60; i++) {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    if (child.exitCode !== null) {
      console.warn('⚠️ Server sementara berhenti sebelum siap.')
      return null
    }
    if (await checkServer(port)) {
      return child
    }
  }

  console.warn('⚠️ Server sementara tidak merespons dalam 60 detik.')
  child.kill('SIGTERM')
  return null
}

async function stopTemporaryServer(child: ChildProcess): Promise<void> {
  if (child.exitCode !== null) return

  console.log('🛑 Mematikan server sementara...')
  child.kill('SIGTERM')

  await new Promise<void>((resolve) => {
    const timeout = setTimeout(() => {
      child.kill('SIGKILL')
      resolve()
    }, 5000)

    child.once('exit', () => {
      clearTimeout(timeout)
      resolve()
    })
  })
}

/**
 * Autentikasi superadmin via REST API dan kembalikan header cookie sesi.
 */
async function login(baseUrl: string): Promise<string> {
  console.log('🔑 Melakukan autentikasi otomatis sebagai superadmin...')

  const res = await fetch(`${baseUrl}/api/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  })

  if (!res.ok) {
    throw new Error(`Login gagal (HTTP ${res.status}). Pastikan database sudah di-seed.`)
  }

  const setCookies =
    typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : []

  if (setCookies.length > 0) {
    return setCookies.map((cookie) => cookie.split(';')[0]).join('; ')
  }

  // Fallback untuk runtime yang belum mendukung getSetCookie()
  return (res.headers.get('set-cookie') || '')
    .split(',')
    .map((c) => c.split(';')[0])
    .join('; ')
}

/**
 * Auto-discovery seluruh ID dokumen pada sebuah koleksi via REST API.
 * Termasuk draft agar dokumen kontributor ikut terekam.
 */
async function discoverDocumentIds(
  baseUrl: string,
  cookie: string,
  collection: string,
): Promise<Array<string | number>> {
  const ids = new Set<string | number>()

  for (const includeDrafts of [false, true]) {
    const query = `?limit=500&depth=0${includeDrafts ? '&draft=true' : ''}`
    try {
      const res = await fetch(`${baseUrl}/api/${collection}${query}`, {
        headers: { Cookie: cookie },
        signal: AbortSignal.timeout(30000),
      })

      if (!res.ok) continue

      const json = (await res.json()) as { docs?: Array<{ id?: string | number }> }
      for (const doc of json.docs ?? []) {
        if (doc?.id !== undefined && doc?.id !== null) ids.add(doc.id)
      }
    } catch (err) {
      console.warn(`   ⚠️ Gagal membaca /api/${collection}${query}:`, err)
    }
  }

  return Array.from(ids)
}

/**
 * Menyusun seluruh target rute admin yang akan di-capture.
 */
async function buildCapturePlan(baseUrl: string, cookie: string): Promise<CapturedRoute[]> {
  const routes: CapturedRoute[] = []

  // Dashboard & login
  routes.push({ route: '/admin', label: 'Dashboard' })
  routes.push({ route: '/admin/login', label: 'Login' })

  for (const collection of COLLECTIONS) {
    routes.push({
      route: `/admin/collections/${collection}`,
      label: `List ${collection}`,
    })
    routes.push({
      route: `/admin/collections/${collection}/create`,
      label: `Create ${collection}`,
    })

    const ids = await discoverDocumentIds(baseUrl, cookie, collection)
    console.log(`   🔎 ${collection}: ${ids.length} dokumen ditemukan`)

    for (const id of ids) {
      routes.push({
        route: `/admin/collections/${collection}/${encodeURIComponent(String(id))}`,
        label: `${collection} #${id}`,
      })
    }
  }

  for (const globalSlug of GLOBALS) {
    routes.push({
      route: `/admin/globals/${globalSlug}`,
      label: `Global ${globalSlug}`,
    })
  }

  return routes
}

/**
 * Menyimpan HTML hasil capture ke struktur folder statis:
 *   /admin/collections/pages -> out/admin/collections/pages/index.html
 */
function writeCapturedHtml(route: string, html: string): string {
  const relativeRoute = route.replace(/^\/+/, '').split('?')[0]
  const targetDir = path.join(OUT_DIR, relativeRoute)
  fs.mkdirSync(targetDir, { recursive: true })

  const targetFile = path.join(targetDir, 'index.html')
  fs.writeFileSync(targetFile, html, 'utf-8')
  return targetFile
}

/**
 * Membuat URL absolut (development) menjadi relatif agar berfungsi saat disajikan statis.
 */
function rewriteBaseUrl(html: string, baseUrl: string): string {
  return html.split(baseUrl).join('')
}

/**
 * Menambahkan badge penjelas non-intrusif di pojok kanan bawah.
 */
function decorateAdminHtml(html: string): string {
  let result = html
  if (result.includes('</body>')) {
    result = result.replace('</body>', `${STATUS_PILL}</body>`)
  }
  return result
}

/**
 * Menangkap (capture) HTML asli 1:1 yang dirender langsung oleh Payload CMS
 * untuk seluruh rute admin: dashboard, list view, create, dokumen individual, dan globals.
 */
export async function captureRealAdminSnapshot(): Promise<boolean> {
  console.log('🔍 Menyiapkan snapshot 1:1 real view dari Payload CMS...')

  let targetPort = 3000
  let temporaryServer: ChildProcess | null = null

  // 1. Cek apakah ada server lokal yang sedang aktif (misal port 3000)
  const is3000Active = await checkServer(3000)

  if (is3000Active) {
    console.log('⚡ Menggunakan server Next.js aktif di http://localhost:3000')
    targetPort = 3000
  } else {
    // 2. Jika tidak ada, jalankan instance sementara di port 3999
    targetPort = 3999
    temporaryServer = await startTemporaryServer(targetPort)

    if (!temporaryServer) {
      return false
    }
  }

  try {
    const baseUrl = `http://localhost:${targetPort}`
    const cookie = await login(baseUrl)

    const plan = await buildCapturePlan(baseUrl, cookie)
    console.log(`📋 Total ${plan.length} rute admin akan direkam secara 1:1.`)

    let capturedCount = 0
    const failedRoutes: string[] = []

    for (const { route, label } of plan) {
      try {
        const res = await fetch(`${baseUrl}${route}`, {
          headers: { Cookie: cookie },
          signal: AbortSignal.timeout(30000),
        })

        const finalPath = new URL(res.url).pathname
        const contentType = res.headers.get('content-type') || ''

        if (!res.ok || !contentType.includes('text/html') || finalPath === '/admin/login') {
          if (route !== '/admin/login') {
            failedRoutes.push(route)
            console.warn(`   ⚠️ Gagal capture ${label} (${route}) — HTTP ${res.status}`)
          }
          continue
        }

        let html = await res.text()
        html = rewriteBaseUrl(html, baseUrl)
        html = decorateAdminHtml(html)
        writeCapturedHtml(route, html)
        capturedCount++
      } catch (err) {
        failedRoutes.push(route)
        console.warn(`   ⚠️ Gagal capture ${label} (${route}):`, err)
      }
    }

    // 3. Duplikat ramah untuk kompatibilitas URL lama (mode statis)
    const adminDashboard = path.join(OUT_DIR, 'admin', 'index.html')
    const adminLogin = path.join(OUT_DIR, 'admin', 'login', 'index.html')
    if (fs.existsSync(adminDashboard)) {
      fs.copyFileSync(adminDashboard, path.join(OUT_DIR, 'admin.html'))
    }
    if (fs.existsSync(adminLogin)) {
      fs.copyFileSync(adminLogin, path.join(OUT_DIR, 'admin-login.html'))
    }

    console.log(
      `✅ Sukses menangkap ${capturedCount}/${plan.length} rute Real View 1:1 Payload CMS!`,
    )
    console.log('   📄 out/admin/index.html (Dashboard Asli 1:1)')
    console.log('   📄 out/admin/login/index.html (Halaman Login Asli 1:1)')
    console.log('   📄 out/admin/collections/... (List, Create, & Dokumen Individual)')
    console.log('   📄 out/admin/globals/... (Header & Footer)')

    if (failedRoutes.length > 0) {
      console.warn(`⚠️ ${failedRoutes.length} rute tidak berhasil direkam:`)
      for (const route of failedRoutes) console.warn(`   - ${route}`)
    }

    return capturedCount > 0
  } catch (err) {
    console.error('❌ Gagal menangkap snapshot real view admin:', err)
    return false
  } finally {
    if (temporaryServer) {
      await stopTemporaryServer(temporaryServer)
    }
  }
}
