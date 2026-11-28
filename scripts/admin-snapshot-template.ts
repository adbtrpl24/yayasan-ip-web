/**
 * Template HTML Statis untuk Visual Preview Dashboard Admin Payload CMS.
 * Dihasilkan saat proses `pnpm build:static` untuk path `/admin`.
 */
export function generateAdminSnapshotHtml(): string {
  const generatedAt = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin Dashboard — Yayasan Insan Priangan (Static Preview)</title>
  <link rel="icon" type="image/svg+xml" href="/ipficon.svg">
  <style>
    :root {
      --bg: #0f172a;
      --card-bg: #1e293b;
      --card-border: #334155;
      --sidebar-bg: #090d16;
      --text: #f8fafc;
      --text-muted: #94a3b8;
      --primary: #10b981;
      --primary-hover: #059669;
      --primary-soft: rgba(16, 185, 129, 0.15);
      --accent: #3b82f6;
      --accent-soft: rgba(59, 130, 246, 0.15);
      --warning: #f59e0b;
      --warning-soft: rgba(245, 158, 11, 0.12);
      --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: var(--font-family);
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.5;
      display: flex;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* ── SIDEBAR ── */
    aside {
      width: 270px;
      background-color: var(--sidebar-bg);
      border-right: 1px solid var(--card-border);
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
      position: sticky;
      top: 0;
      height: 100vh;
      overflow-y: auto;
    }

    .sidebar-header {
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 12px;
      border-bottom: 1px solid var(--card-border);
    }

    .brand-logo {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      background: #ffffff;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    }

    .brand-logo img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .brand-title {
      font-size: 15px;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: -0.01em;
    }

    .brand-subtitle {
      font-size: 11px;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .sidebar-nav {
      padding: 16px 12px;
      flex: 1;
    }

    .nav-group-title {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #64748b;
      padding: 12px 12px 6px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 9px 12px;
      color: #cbd5e1;
      text-decoration: none;
      font-size: 13.5px;
      font-weight: 500;
      border-radius: 8px;
      margin-bottom: 2px;
      transition: all 0.15s ease;
    }

    .nav-item:hover, .nav-item.active {
      background-color: rgba(255, 255, 255, 0.06);
      color: #ffffff;
    }

    .nav-item.active {
      background-color: var(--primary-soft);
      color: var(--primary);
      font-weight: 600;
    }

    .nav-item-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .nav-badge {
      font-size: 11px;
      padding: 2px 7px;
      border-radius: 12px;
      background-color: rgba(255, 255, 255, 0.08);
      color: var(--text-muted);
      font-weight: 600;
    }

    .sidebar-footer {
      padding: 16px 20px;
      border-top: 1px solid var(--card-border);
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .user-avatar {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--accent));
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 700;
      color: #ffffff;
    }

    .user-info {
      font-size: 12.5px;
      line-height: 1.3;
    }

    .user-name {
      font-weight: 600;
      color: #ffffff;
    }

    .user-role {
      font-size: 11px;
      color: var(--text-muted);
    }

    /* ── MAIN CONTENT ── */
    main {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    header {
      height: 64px;
      background-color: rgba(15, 23, 42, 0.8);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--card-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 32px;
      position: sticky;
      top: 0;
      z-index: 10;
    }

    .header-breadcrumb {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13.5px;
    }

    .header-breadcrumb span {
      color: var(--text-muted);
    }

    .header-breadcrumb strong {
      color: #ffffff;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 9999px;
      background-color: var(--warning-soft);
      border: 1px solid rgba(245, 158, 11, 0.3);
      color: #fbbf24;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: #fbbf24;
      box-shadow: 0 0 8px #fbbf24;
    }

    .btn-public {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background-color: var(--primary);
      color: #ffffff;
      padding: 7px 15px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      text-decoration: none;
      transition: background 0.15s ease;
    }

    .btn-public:hover {
      background-color: var(--primary-hover);
    }

    .content-area {
      padding: 32px;
      max-width: 1300px;
      width: 100%;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    /* ── NOTICE BANNER ── */
    .notice-card {
      background: linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.9));
      border: 1px solid rgba(245, 158, 11, 0.4);
      border-left: 4px solid #f59e0b;
      padding: 20px 24px;
      border-radius: 12px;
      display: flex;
      gap: 16px;
      align-items: flex-start;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    }

    .notice-icon {
      font-size: 24px;
      flex-shrink: 0;
      line-height: 1;
    }

    .notice-text h3 {
      font-size: 15px;
      font-weight: 700;
      color: #fbbf24;
      margin-bottom: 6px;
    }

    .notice-text p {
      font-size: 13px;
      color: #cbd5e1;
      line-height: 1.6;
      margin-bottom: 8px;
    }

    .notice-text code {
      background-color: rgba(0, 0, 0, 0.3);
      padding: 2px 6px;
      border-radius: 4px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      color: #a5f3fc;
      font-size: 12px;
    }

    /* ── METRIC CARDS ── */
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 20px;
    }

    .metric-card {
      background-color: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 12px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
      transition: transform 0.15s ease, border-color 0.15s ease;
    }

    .metric-card:hover {
      transform: translateY(-2px);
      border-color: #475569;
    }

    .metric-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: var(--text-muted);
      font-size: 12.5px;
      font-weight: 600;
    }

    .metric-icon-box {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
    }

    .metric-value {
      font-size: 26px;
      font-weight: 800;
      color: #ffffff;
      letter-spacing: -0.02em;
    }

    .metric-footer {
      font-size: 12px;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    /* ── COLLECTIONS GRID ── */
    .section-title {
      font-size: 16px;
      font-weight: 700;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }

    .collections-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 18px;
    }

    .collection-card {
      background-color: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 12px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .collection-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .collection-name {
      font-size: 15px;
      font-weight: 700;
      color: #ffffff;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .collection-count {
      font-size: 11px;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 9999px;
      background-color: rgba(255, 255, 255, 0.08);
      color: #cbd5e1;
    }

    .collection-desc {
      font-size: 12.5px;
      color: var(--text-muted);
      line-height: 1.5;
      flex: 1;
    }

    .collection-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
    }

    .btn-outline {
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      background: transparent;
      border: 1px solid var(--card-border);
      color: #cbd5e1;
      text-decoration: none;
      cursor: not-allowed;
      opacity: 0.7;
    }

    /* ── RECENT ACTIVITY TABLE ── */
    .table-container {
      background-color: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 12px;
      overflow: hidden;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 13px;
    }

    th {
      background-color: rgba(0, 0, 0, 0.2);
      padding: 12px 18px;
      font-size: 11.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #94a3b8;
      border-bottom: 1px solid var(--card-border);
    }

    td {
      padding: 14px 18px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.04);
      color: #cbd5e1;
    }

    tr:last-child td {
      border-bottom: none;
    }

    tr:hover td {
      background-color: rgba(255, 255, 255, 0.02);
    }

    .tag-status {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 9999px;
      font-size: 11px;
      font-weight: 600;
    }

    .tag-verified {
      background-color: var(--primary-soft);
      color: var(--primary);
      border: 1px solid rgba(16, 185, 129, 0.3);
    }

    .tag-published {
      background-color: var(--accent-soft);
      color: var(--accent);
      border: 1px solid rgba(59, 130, 246, 0.3);
    }

    footer {
      margin-top: 20px;
      padding-top: 20px;
      border-top: 1px solid var(--card-border);
      font-size: 12px;
      color: #64748b;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    /* Responsive */
    @media (max-width: 900px) {
      aside {
        display: none;
      }
      .content-area {
        padding: 20px;
      }
      header {
        padding: 0 20px;
      }
    }
  </style>
</head>
<body>

  <!-- SIDEBAR PREVIEW -->
  <aside>
    <div class="sidebar-header">
      <div class="brand-logo">
        <img src="/ipficon.svg" alt="Yayasan Insan Priangan Logo">
      </div>
      <div>
        <div class="brand-title">Insan Priangan</div>
        <div class="brand-subtitle">Payload CMS 3.x</div>
      </div>
    </div>

    <nav class="sidebar-nav">
      <div class="nav-group-title">Konten Web</div>
      <a href="#" class="nav-item active">
        <div class="nav-item-left">
          <span>📄</span>
          <span>Halaman (Pages)</span>
        </div>
        <span class="nav-badge">8</span>
      </a>
      <a href="#" class="nav-item">
        <div class="nav-item-left">
          <span>📰</span>
          <span>Berita & Kabar</span>
        </div>
        <span class="nav-badge">7</span>
      </a>
      <a href="#" class="nav-item">
        <div class="nav-item-left">
          <span>🏷️</span>
          <span>Kategori</span>
        </div>
        <span class="nav-badge">5</span>
      </a>
      <a href="#" class="nav-item">
        <div class="nav-item-left">
          <span>🖼️</span>
          <span>Pustaka Media</span>
        </div>
        <span class="nav-badge">14</span>
      </a>

      <div class="nav-group-title">Filantropi & Program</div>
      <a href="#" class="nav-item">
        <div class="nav-item-left">
          <span>💰</span>
          <span>Donasi (Transaksi)</span>
        </div>
        <span class="nav-badge">128</span>
      </a>
      <a href="#" class="nav-item">
        <div class="nav-item-left">
          <span>🎯</span>
          <span>Program Donasi</span>
        </div>
        <span class="nav-badge">6</span>
      </a>

      <div class="nav-group-title">Sistem & Pengguna</div>
      <a href="#" class="nav-item">
        <div class="nav-item-left">
          <span>👥</span>
          <span>Pengguna (Users)</span>
        </div>
        <span class="nav-badge">4</span>
      </a>
      <a href="#" class="nav-item">
        <div class="nav-item-left">
          <span>🔀</span>
          <span>Pengalihan (Redirects)</span>
        </div>
        <span class="nav-badge">3</span>
      </a>
    </nav>

    <div class="sidebar-footer">
      <div class="user-avatar">AD</div>
      <div class="user-info">
        <div class="user-name">Administrator IPF</div>
        <div class="user-role">Super Admin</div>
      </div>
    </div>
  </aside>

  <!-- MAIN VIEW -->
  <main>
    <header>
      <div class="header-breadcrumb">
        <span>Admin</span>
        <span>/</span>
        <strong>Dashboard CMS</strong>
      </div>
      <div class="header-actions">
        <div class="status-badge">
          <span class="status-dot"></span>
          <span>Static Preview Mode</span>
        </div>
        <a href="/" class="btn-public">
          <span>🌐</span>
          <span>Buka Website Publik</span>
        </a>
      </div>
    </header>

    <div class="content-area">

      <!-- NOTICE STATIC EXPORT -->
      <div class="notice-card">
        <div class="notice-icon">⚠️</div>
        <div class="notice-text">
          <h3>Pratinjau Statis Antarmuka Admin Payload CMS</h3>
          <p>
            Halaman ini merupakan <strong>snapshot visual statis</strong> dari dashboard Payload CMS Yayasan Insan Priangan untuk keperluan preview Jamstack export.
            Di lingkungan hosting statis (GitHub Pages, cPanel public_html, Cloudflare Pages), server Node.js dinamis dan database SQLite tidak aktif secara live.
          </p>
          <p>
            Untuk menjalankan CMS interaktif penuh (login, kelola artikel berita, edit halaman profil, verifikasi transaksi donasi, dan upload media):
          </p>
          <p>
            • Mode Pengembangan Lokal: Jalankan <code>pnpm dev</code> lalu buka <code>http://localhost:3000/admin</code><br>
            • Mode Server Produksi: Jalankan <code>pnpm build && pnpm start</code>
          </p>
        </div>
      </div>

      <!-- METRICS -->
      <div>
        <div class="section-title">
          <span>Ringkasan Data & Akuntabilitas</span>
          <span style="font-size: 12px; font-weight: normal; color: var(--text-muted);">${generatedAt}</span>
        </div>
        <div class="metrics-grid">
          <div class="metric-card">
            <div class="metric-header">
              <span>DANA ABADI & DONASI</span>
              <div class="metric-icon-box" style="background: rgba(16, 185, 129, 0.15); color: #10b981;">💰</div>
            </div>
            <div class="metric-value">Rp 148,5 Jt</div>
            <div class="metric-footer">
              <span style="color: #10b981; font-weight: 700;">+128</span>
              <span>donatur terverifikasi</span>
            </div>
          </div>

          <div class="metric-card">
            <div class="metric-header">
              <span>KABAR & ARTIKEL</span>
              <div class="metric-icon-box" style="background: rgba(59, 130, 246, 0.15); color: #3b82f6;">📰</div>
            </div>
            <div class="metric-value">7 Berita</div>
            <div class="metric-footer">
              <span style="color: #3b82f6; font-weight: 700;">100%</span>
              <span>berstatus published</span>
            </div>
          </div>

          <div class="metric-card">
            <div class="metric-header">
              <span>HALAMAN PROFIL & PORTAL</span>
              <div class="metric-icon-box" style="background: rgba(245, 158, 11, 0.15); color: #f59e0b;">📄</div>
            </div>
            <div class="metric-value">8 Halaman</div>
            <div class="metric-footer">
              <span>Profil, Beranda, Donasi, Kontak</span>
            </div>
          </div>

          <div class="metric-card">
            <div class="metric-header">
              <span>PUSTAKA MEDIA</span>
              <div class="metric-icon-box" style="background: rgba(168, 85, 247, 0.15); color: #a855f7;">🖼️</div>
            </div>
            <div class="metric-value">14 Berkas</div>
            <div class="metric-footer">
              <span>SVG, WebP, &amp; Foto Dokumentasi</span>
            </div>
          </div>
        </div>
      </div>

      <!-- KOLEKSI UTAMA -->
      <div>
        <div class="section-title">
          <span>Koleksi Konten Terdaftar (Payload Collections)</span>
        </div>
        <div class="collections-grid">
          <div class="collection-card">
            <div class="collection-card-header">
              <div class="collection-name">
                <span>📄</span>
                <span>Halaman (Pages)</span>
              </div>
              <span class="collection-count">8 Dokumen</span>
            </div>
            <p class="collection-desc">
              Kelola tata letak modular halaman Beranda, Donasi, Tentang Kami, Sejarah, Filosofi Logo, Visi &amp; Misi, Legalitas, dan Kontak.
            </p>
            <div class="collection-actions">
              <span class="btn-outline">Kelola di Mode Server</span>
            </div>
          </div>

          <div class="collection-card">
            <div class="collection-card-header">
              <div class="collection-name">
                <span>📰</span>
                <span>Kabar &amp; Berita (Posts)</span>
              </div>
              <span class="collection-count">7 Artikel</span>
            </div>
            <p class="collection-desc">
              Publikasi kabar penyaluran beasiswa, kegiatan sosial kemanusiaan, literasi santri, dan laporan transparansi program yayasan.
            </p>
            <div class="collection-actions">
              <span class="btn-outline">Kelola di Mode Server</span>
            </div>
          </div>

          <div class="collection-card">
            <div class="collection-card-header">
              <div class="collection-name">
                <span>💰</span>
                <span>Transaksi Donasi</span>
              </div>
              <span class="collection-count">128 Rekord</span>
            </div>
            <p class="collection-desc">
              Audit dan verifikasi bukti transfer infaq, sedekah, dan wakaf donatur untuk Dana Abadi Pendidikan Priangan.
            </p>
            <div class="collection-actions">
              <span class="btn-outline">Kelola di Mode Server</span>
            </div>
          </div>

          <div class="collection-card">
            <div class="collection-card-header">
              <div class="collection-name">
                <span>🖼️</span>
                <span>Pustaka Media (Media)</span>
              </div>
              <span class="collection-count">14 Berkas</span>
            </div>
            <p class="collection-desc">
              Penyimpanan cloud aset gambar, logo SVG, QRIS pembayaran, dan dokumentasi resolusi tinggi untuk seluruh blok halaman.
            </p>
            <div class="collection-actions">
              <span class="btn-outline">Kelola di Mode Server</span>
            </div>
          </div>
        </div>
      </div>

      <!-- RECENT ACTIVITIES TABLE -->
      <div>
        <div class="section-title">
          <span>Aktivitas &amp; Log Perubahan Terakhir</span>
        </div>
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Item / Dokumen</th>
                <th>Koleksi</th>
                <th>Status</th>
                <th>Keterangan</th>
                <th>Waktu</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="font-weight: 600; color: #ffffff;">Hamba Allah (Donasi Kampus ADB & STAI Sabilu Salam)</td>
                <td>Donasi</td>
                <td><span class="tag-status tag-verified">Verified</span></td>
                <td>Penyaluran Rp 500.000 Beasiswa Dhuafa</td>
                <td>Hari ini</td>
              </tr>
              <tr>
                <td style="font-weight: 600; color: #ffffff;">Legalitas Yayasan & SK Kemenkumham</td>
                <td>Pages</td>
                <td><span class="tag-status tag-published">Published</span></td>
                <td>Pembaruan Info Cards & SK AHU</td>
                <td>Kemarin</td>
              </tr>
              <tr>
                <td style="font-weight: 600; color: #ffffff;">Beasiswa Penuh Mahasiswa Kampus ADB & STAI Sabilu Salam Bandung</td>
                <td>Posts</td>
                <td><span class="tag-status tag-published">Published</span></td>
                <td>Artikel warta program pendidikan</td>
                <td>2 hari lalu</td>
              </tr>
              <tr>
                <td style="font-weight: 600; color: #ffffff;">Visi, Misi &amp; Nilai Dasar Priangan</td>
                <td>Pages</td>
                <td><span class="tag-status tag-published">Published</span></td>
                <td>Tata letak Hero Split &amp; Info Cards</td>
                <td>3 hari lalu</td>
              </tr>
              <tr>
                <td style="font-weight: 600; color: #ffffff;">Aset Logo Vektor IPF (ipficon.svg)</td>
                <td>Media</td>
                <td><span class="tag-status tag-verified">Verified</span></td>
                <td>Resolusi SVG transparan optimal</td>
                <td>Minggu ini</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <footer>
        <div>
          Payload CMS v3.92.0 • Next.js 16.3.3 • Jamstack Static Export
        </div>
        <div>
          Yayasan Insan Priangan Bandung © ${new Date().getFullYear()}
        </div>
      </footer>

    </div>
  </main>

</body>
</html>`
}
