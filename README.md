# Website Yayasan Insan Priangan

> Panduan teknis lengkap untuk **pengembang manusia** maupun **AI coding agent** yang 

## Daftar Isi

- [Stack Teknologi](#stack-teknologi)
- [Status Proyek & Perbedaan dari Template Asal](#status-proyek--perbedaan-dari-template-asal)
- [Arsitektur & Struktur Direktori](#arsitektur--struktur-direktori)
- [Alur Bisnis (Workflows)](#alur-bisnis-workflows)
- [Sistem Hak Akses (RBAC)](#sistem-hak-akses-rbac)
- [Collections & Globals](#collections--globals)
- [Layout Blocks](#layout-blocks)
- [Halaman Donasi (`/donasi`)](#halaman-donasi-donasi)
- [Navigasi & Header](#navigasi--header)
- [Setup & Development](#setup--development)
- [Environment Variables](#environment-variables)
- [Perintah Penting](#perintah-penting)
- [Testing](#testing)
- [Ekspor Web Statis & Snapshot Admin](#ekspor-web-statis--snapshot-admin)
- [Deployment](#deployment)
- [Panduan Edit Konten (Non-Teknis)](#panduan-edit-konten-non-teknis)
- [Troubleshooting & Known Issues](#troubleshooting--known-issues)
- [Panduan AI Agent](#panduan-ai-agent)
- [Referensi Dokumentasi](#referensi-dokumentasi)

---

## Stack Teknologi

| Teknologi | Versi | Keterangan |
|---|---|---|
| **Next.js** | 16.3.3 | App Router, RSC, SSR + SSG |
| **Payload CMS** | 3.92.0 | Headless CMS + Admin Panel |
| **React** | 19.2.6 | — |
| **Database** | SQLite (`@payloadcms/db-sqlite`) | File `insanprianganweb.db` |
| **TypeScript** | 5.7.x | Strict mode, alias `@/*` → `src/*` |
| **Tailwind CSS** | 4.x | Plugin `@tailwindcss/postcss`, bukan v3 |
| **UI** | shadcn/ui, Radix UI, Lucide | Komponen di `src/components/ui/` |
| **Package Manager** | pnpm `^9 \|\| ^10 \|\| ^11` | **Jangan** pakai npm/yarn |
| **Node.js** | `^22.23.4 \|\| >=24.22.1` | Versi wajib |

---

## Status Proyek & Perbedaan dari Template Asal

> [!IMPORTANT]
> Proyek ini **bukan lagi** template Payload standar. Jangan mengacu ke dokumentasi template upstream; baca README ini dan `TODO-archive.md`.

Modifikasi utama dibanding template asal:

1. **Pages satu panel** — tidak ada tab Hero/Content kaku; hero adalah block di dalam `layout`.
2. **`/berita` kanonik** — `/posts*` di-301 ke `/berita*` lewat `redirects.ts`.
3. **`HeroBlock` multi-layout** — full background, split 2 kolom, dan center.
4. **Blog & paginasi** — 6 artikel/halaman di `/berita/page/[n]`, kompilasi statis via `generateStaticParams`.
5. **Portal donasi satu pintu** — `/donasi` saja; `/donasi/[slug]` redirect ke `/donasi`.
6. **Block global reusable** — termasuk `CardInfoBlock` dan `FAQBlock`, tersedia di semua halaman.
7. **RBAC 4 peran** dengan workflow approval kontributor → admin konten.
8. **Ekspor statis** `pnpm build:static` → folder `out/`, termasuk **snapshot admin 1:1** (real view Payload) untuk demo/hosting murah.

---

## Arsitektur & Struktur Direktori

```text
insanprianganweb/
├── src/
│   ├── access/                  # Helper RBAC (checkRole, isSuperAdmin, canUpdatePost, dll.)
│   ├── app/
│   │   ├── (frontend)/          # Website publik
│   │   │   ├── [slug]/          # Halaman CMS (termasuk 5 halaman profil)
│   │   │   ├── berita/          # /berita, /berita/page/[n], /berita/[slug]
│   │   │   ├── donasi/          # /donasi (portal) + /donasi/[slug] (redirect)
│   │   │   ├── search/          # Pencarian (server-side, butuh backend)
│   │   │   ├── api/submit-donation/  # Route POST transaksi donasi
│   │   │   └── (sitemaps)/      # Sitemap XML dinamis
│   │   └── (payload)/           # Routing internal Payload (/admin, /api)
│   ├── blocks/
│   │   ├── index.ts             # ⭐ Registry pageBlocks
│   │   ├── RenderBlocks.tsx     # ⭐ Map blockType → komponen
│   │   ├── Archive/             # Arsip berita
│   │   ├── Banner/              # Inline block Lexical
│   │   ├── CallToAction/        # CTA + linkGroup
│   │   ├── CardInfo/            # Kartu info (card/number/badge)
│   │   ├── Code/                # Inline block Lexical
│   │   ├── Content/             # Rich text multi-kolom
│   │   ├── FAQ/                 # ⭐ Accordion FAQ (global)
│   │   ├── Hero/                # ⭐ Hero multi-layout
│   │   └── MediaBlock/          # Media full-width
│   ├── collections/
│   │   ├── Categories/          # Kategori berita (nested docs)
│   │   ├── FormDonation/        # ⭐ Setting Form Donasi (slug: form-donation)
│   │   ├── DonationTransactions/# ⭐ Transaksi donasi masuk
│   │   ├── Media/               # Upload media & bukti transfer
│   │   ├── Pages/               # Halaman CMS + komponen admin (BeritaNotice)
│   │   ├── Posts/               # Artikel berita
│   │   └── Users/               # Pengguna + roles
│   ├── components/
│   │   ├── Donations/           # DonationPortalForm + DonationTransactionList + barrel
│   │   ├── ui/                  # Primitif shadcn/ui
│   │   └── ...                  # Card, Media, RichText, Link, dll.
│   ├── endpoints/seed/
│   │   ├── index.ts             # Orkestrator seed utama
│   │   ├── runSeed.ts           # Entry `pnpm seed`
│   │   ├── seedDonations.ts     # Setting donasi, halaman /donasi, transaksi
│   │   ├── seedMorePosts.ts     # Artikel terbit 4–7
│   │   ├── seedEditorialDrafts.ts # 3 naskah draf (submitted / revision_needed / draft)
│   │   ├── seedProfilePages.ts
│   │   └── seedRolesUsers.ts    # 4 akun demo
│   ├── Footer/                  # Global footer
│   ├── Header/                  # Global header + Nav/MobileNav
│   ├── heros/                   # Hero legacy (RenderHero) untuk kompatibilitas
│   ├── search/                  # Komponen pencarian
│   ├── utilities/               # donationUtils, generateMeta, generatePreviewPath, dll.
│   ├── payload.config.ts        # ⭐ Konfigurasi Payload
│   └── payload-types.ts         # ⚠️ AUTO-GENERATED
├── scripts/
│   ├── export-static.ts         # Ekspor out/ (HTML, media, sitemap, .nojekyll)
│   ├── capture-real-admin.ts    # Snapshot admin 1:1 via REST auto-discovery
│   ├── admin-snapshot-template.ts # Fallback dashboard statis
│   └── preview-static.ts        # Server preview `out/` (pnpm start:static)
├── tests/
│   ├── int/api.int.spec.ts      # Vitest integration
│   └── e2e/                     # Playwright
├── docs/                        # Wawancara, revisi klien, info organisasi
├── public/                      # Aset statis + public/media
├── out/                         # ⚠️ Hasil build:static (gitignored)
├── insanprianganweb.db          # ⚠️ Database SQLite (gitignored)
├── redirects.ts                 # Redirect /posts* → /berita*
├── next.config.ts               # images unoptimized saat STATIC_EXPORT
├── AGENTS.md                    # Aturan wajib untuk AI agent
└── README.md
```

---

## Sistem Hak Akses (RBAC)

| Peran  | Kewenangan |
|---|---|
| Super Admin | Semua, termasuk mengelola `roles` staf |
| Admin Konten | Pages, Media, Categories, Header/Footer, publish berita |
| Admin Donasi | Setting form donasi, verifikasi `DonationTransactions` |
| Kontributor | Buat/edit draf miliknya sendiri; tidak bisa publish |
| Publik | Baca konten published, submit transaksi donasi |

### Matriks koleksi

| Koleksi | superadmin | admin_konten | admin_donasi | kontributor | Publik |
|---|:---:|:---:|:---:|:---:|:---:|
| `users` | ✅ Full | ❌ | ❌ | ❌ | ❌ |
| `pages` | ✅ Full | ✅ Full | ❌ | ❌ | 📖 Published |
| `posts` | ✅ Full | ✅ Full (publish) | ❌ | ✏️ Draf sendiri | 📖 Published |
| `donation-transactions` | ✅ Full | ❌ | ✅ Verifikasi | ❌ | ➕ Create, 📖 Read (PII disembunyikan) |
| `form-donation` (setting) | ✅ Full | ❌ | ✅ Full | ❌ | 📖 Read |
| `media` | ✅ Full | ✅ Full | ✅ Full | ✅ Upload | 📖 Read |
| `categories` | ✅ Full | ✅ Full | ❌ | ❌ | 📖 Read |
| `header` / `footer` | ✅ Full | ✅ Full | ❌ | ❌ | 📖 Read |

Field `phone`, `email`, dan `proofOfTransfer` pada `donation-transactions` memiliki field-level access: hanya `admin_donasi`/superadmin yang bisa membacanya, meski koleksi dapat dibaca publik.

### Akun demo (hasil `pnpm seed`)

> [!CAUTION]
> Ganti seluruh password demo sebelum produksi.

Helper akses ada di `src/access/`: `checkRole`, `isSuperAdmin`, `isAdminKonten`, `isAdminDonasi`, `isStaff`, `isSelfOrSuperAdmin`, `canCreatePost`, `canReadPost`, `canUpdatePost`, `canReadPostVersions`.

---

## Layout Blocks

Registry: [`src/blocks/index.ts`](src/blocks/index.ts)

```ts
export const pageBlocks = [
  HeroBlock,
  CallToAction,
  Content,
  MediaBlock,
  Archive,
  CardInfoBlock,
  FAQBlock,
]
```

| Block | Slug | Kegunaan |
|---|---|---|
| `HeroBlock` | `heroBlock` | Hero full background / split / center |
| `CallToAction` | `cta` | Ajakan bertindak + `linkGroup` |
| `Content` | `content` | Rich text multi-kolom |
| `MediaBlock` | `mediaBlock` | Media full-width |
| `Archive` | `archive` | Arsip berita otomatis |
| `CardInfoBlock` | `cardInfo` | Kartu info (ikon, nomor/badge, warna, kolom) |
| `FAQBlock` | `faq` | Accordion pertanyaan & jawaban |
| `Banner`, `Code` | — | **Inline** block Lexical, bukan page block |

Jangan menambahkan field khusus per halaman ke koleksi `Pages`.

---

## Setup & Development

### Prasyarat

- Node.js `^22.23.4 || >=24.22.1`
- pnpm `^9 || ^10 || ^11`
- Git

### Langkah setup

```bash
# 1. Clone
git clone <url-repo> insanprianganweb
cd insanprianganweb

# 2. Environment
cp .env.example .env
# Edit .env: DATABASE_URL=file:./insanprianganweb.db, PAYLOAD_SECRET, NEXT_PUBLIC_SERVER_URL

# 3. Install
pnpm install
```
---

## Environment Variables

> [!NOTE]
> `.env.example` masih memuat contoh URL MongoDB/Postgres dari template upstream. Yang dipakai proyek ini adalah **SQLite**. Jangan mengganti adapter tanpa instruksi eksplisit.

---

## Perintah Penting

| Perintah | Fungsi |
|---|---|
| `pnpm dev` | Development server (web + admin) |
| `pnpm build` | Build produksi full-stack (wajib exit 0) |
| `pnpm start` | Jalankan hasil build |
| `pnpm build:static` | Build `STATIC_EXPORT=true` + ekspor `out/` + snapshot admin |
| `pnpm start:static` | Preview folder `out/` lewat `scripts/preview-static.ts` |
| `pnpm dev:prod` | `rm -rf .next` + build + start (uji produksi lokal) |
| `pnpm generate:types` | Regenerasi `src/payload-types.ts` (wajib setelah ubah schema/block) |
| `pnpm generate:importmap` | Regenerasi import map admin (setelah tambah/ubah komponen admin) |
| `pnpm seed` | Seed data demo; hanya jalan bila file `.db` sudah dihapus (fresh start) |
| `pnpm test:int` | Vitest integration test |
| `pnpm test:e2e` | Playwright (menjalankan `pnpm dev` bila perlu) |
| `pnpm test` | int + e2e |
| `pnpm lint` / `pnpm lint:fix` | ESLint (lihat Known Issues) |
| `pnpm payload <cmd>` | CLI Payload |
| `pnpm reinstall` | Hapus `node_modules` + lockfile lalu install ulang |
| `pnpm ii` | Install tanpa workspace |

Tidak ada `pnpm format`; gunakan Prettier via `npx prettier` (`.prettierrc.json`).

---

## Testing

- **Integration** (`pnpm test:int`): Vitest, file `tests/int/**/*.int.spec.ts`, memakai `test.env` dan database lokal. Pastikan tidak ada proses `next start`/`next dev` yang memegang lock SQLite saat menjalankan test.
- **E2E** (`pnpm test:e2e`): Playwright, konfigurasi `playwright.config.ts`, otomatis menyalakan dev server bila belum ada.
- `tsc` di Windows sebaiknya dipanggil lewat `./node_modules/.bin/tsc --noEmit` (bukan `npx tsc`).
---

## Deployment

Butuh Node.js dan **disk persisten** untuk `insanprianganweb.db` serta `public/media`. Jalankan satu instance (SQLite tidak cocok untuk multi-instance/serverless):

```bash
pnpm install
pnpm build
pnpm start
```

> [!WARNING]
> `Dockerfile` dan `docker-compose.yml` di repo masih berasal dari template upstream (MongoDB + yarn, `output: standalone` belum diaktifkan). **Jangan** dipakai apa adanya. Untuk Vercel/serverless, adapter database harus diganti (mis. Postgres) — hal ini **di luar keputusan proyek** dan hanya boleh dilakukan atas instruksi eksplisit.

### Sitemap

- Dinamis (full-stack): `/sitemap.xml`, `/pages-sitemap.xml`, `/posts-sitemap.xml`.
- Statis: `out/sitemap.xml` dibuat ulang oleh `export-static.ts`.

---

## Panduan Edit Konten (Non-Teknis)

### Login

`http://localhost:3000/admin` (lokal) atau domain admin (full-stack).

### Mengedit halaman `/donasi`

1. Login sebagai **Admin Konten** atau **Super Admin**.
2. Buka **Pages** → dokumen **Program Donasi**.
3. Ubah judul, hero, konten, FAQ (block `FAQ`), atau CTA lewat tombol **Add Block**.
4. Untuk mengubah rekening, QRIS, alokasi, nominal preset, atau nomor WhatsApp: buka menu **Donasi → Setting Form Donasi** (role `admin_donasi`/superadmin).
5. **Publish** untuk memperbarui halaman.

Jika seluruh block dihapus, halaman tetap tampil dengan judul "Program Donasi" + form.

### Menulis berita

1. **Kontributor**: Posts → Create New → isi → **Save Draft**.
2. **Admin Konten**: review → **Publish**. Artikel langsung tayang di `/berita`.

### Verifikasi donasi

1. Login **Admin Donasi**.
2. Buka **Donasi** (`donation-transactions`), pilih baris `Pending`.
3. Cocokkan nominal & bukti transfer dengan mutasi rekening.
4. Ubah status → `verified` → **Save**.

### Header & Footer

Globals → **Header** / **Footer**: menu, kontak, WhatsApp, maps, sosial media, legalitas.

---

## Troubleshooting & Known Issues

| Gejala | Penyebab & solusi |
|---|---|
| `SQLITE_ERROR: no such table: ...` | Schema drift. Boot `pnpm dev` sekali (push schema), lalu `rm -rf .next && pnpm build` |
| Konten lama masih tampil setelah seed | Cache `unstable_cache`; jalankan `rm -rf .next && pnpm build` |
| `pnpm test:int` gagal karena database lock | Matikan `next dev`/`start`/preview lain yang memakai file DB |
| `pnpm lint` crash `Converting circular structure to JSON` | Isu pemuatan `eslint.config.mjs` (`FlatCompat` + `eslint-config-next`); belum diperbaiki, bukan akibat perubahan kode fitur |
| `npx tsc` → `MODULE_NOT_FOUND` di Windows | Gunakan `./node_modules/.bin/tsc --noEmit` |
| `tsconfig.tsbuildinfo` berubah setelah typecheck | Artefak build; jangan commit |
| Port 3999 bentrok saat `build:static` | Hentikan proses lain, atau biarkan skrip memakai server 3000 yang aktif |
| Media 404 di `out/` | Pastikan file ada di `public/media/`; URL di-rewrite oleh `export-static.ts` |

---

## Panduan AI Agent

Aturan lengkap ada di [`AGENTS.md`](AGENTS.md). Ringkasan wajib:

1. Baca `README.md` + `TODO.md` sebelum tugas non-trivial.
2. Jangan edit file generated/binary: `src/payload-types.ts`, `src/app/(payload)/admin/importMap.js`, `insanprianganweb.db`, `out/`, `pnpm-lock.yaml`.
3. Perubahan schema/block → `pnpm generate:types`; komponen admin baru → `pnpm generate:importmap`.
4. Tidak ada folder migrasi; adapter push schema saat boot.
5. `/berita` kanonik; semua link memakai `/berita` dan `/berita/page/[n]`.
6. `/donasi` adalah satu halaman; transaksi publik masuk ke `donation-transactions` status `pending`.
7. Jaga static export tetap berfungsi (`STATIC_EXPORT=true`).
8. Gunakan pnpm; jangan tambah dependensi tanpa justifikasi.
9. Jangan menambah field khusus per halaman ke koleksi `Pages` — gunakan block global.
10. Checklist selesai: `generate:types` (bila perlu), `pnpm build` exit 0, `pnpm test:int` bila logika berubah, `pnpm build:static` bila menyentuh routing/donasi/ekspor statis.

---

