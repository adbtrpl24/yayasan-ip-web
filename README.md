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
| **Database** | Postgres — Supabase (`@payloadcms/db-postgres`) | Pooler URL di `DATABASE_URL`, migrasi di `src/migrations/` |
| **Storage** | Supabase Storage (`@payloadcms/storage-s3`) | Upload media produksi; lokal tetap `public/media` |
| **Hosting** | Vercel | Build + deploy serverless |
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
├── public/                      # Aset statis + public/media (fallback lokal)
├── src/migrations/              # ⚠️ Migrasi Postgres (di-commit)
├── out/                         # ⚠️ Hasil build:static (gitignored)
├── src/plugins/storage.ts       # Plugin Supabase Storage (aktif bila S3_* terisi)
├── vercel.json                  # Build command Vercel (migrate + build)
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
# Edit .env: DATABASE_URL (Postgres Supabase), PAYLOAD_SECRET, NEXT_PUBLIC_SERVER_URL,
# serta S3_ENDPOINT/S3_BUCKET/S3_ACCESS_KEY_ID/S3_SECRET_ACCESS_KEY bila memakai Supabase Storage

# 3. Install
pnpm install

# 4. Schema (dev memakai drizzle push otomatis; jika ingin eksplisit)
pnpm migrate
```
---

## Environment Variables

| Variabel | Kegunaan |
|---|---|
| `DATABASE_URL` | Connection string Postgres Supabase. Untuk Vercel gunakan **transaction pooler** (port `6543`) dan sertakan `?sslmode=require`. Jangan menambahkan `?pgbouncer=true` (hanya untuk Prisma). |
| `DATABASE_POOL_MAX` | Jumlah koneksi per proses. Default `5`. **Jangan `1`** — Payload butuh koneksi kedua untuk transaksi/migrasi dan akan menggantung. Migrasi otomatis memakai pool 10. |
| `PAYLOAD_SECRET` | Enkripsi JWT / data sensitif. |
| `NEXT_PUBLIC_SERVER_URL` | URL publik tanpa trailing slash. |
| `NEXT_PUBLIC_SUPABASE_URL` | URL project Supabase; dipakai agar `next/image` boleh mengoptimasi media dari Supabase. |
| `S3_ENDPOINT` | `https://<project-ref>.supabase.co/storage/v1/s3` (Dashboard → Storage → S3 Connection). |
| `S3_REGION` | Region yang tertera di panel S3 Supabase. |
| `S3_BUCKET` | Nama bucket (harus ada dan **public**), mis. `media`. |
| `S3_ACCESS_KEY_ID` / `S3_SECRET_ACCESS_KEY` | Kredensial S3 Supabase. |
| `CRON_SECRET`, `PREVIEW_SECRET` | Auth cron & preview. |
| `STATIC_EXPORT` | Di-set oleh `build:static`, mematikan optimasi gambar. |

> [!NOTE]
> Jika seluruh variabel `S3_*` kosong, upload media kembali disimpan ke `public/media` (mode pengembangan). Di Vercel `public/media` **tidak persisten**, jadi `S3_*` wajib diisi untuk produksi.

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
| `pnpm seed` | Seed data demo; hanya jalan bila database masih kosong (fresh start) |
| `pnpm migrate` | Terapkan migrasi Postgres (`src/migrations/`) |
| `pnpm migrate:create <nama>` | Buat migrasi baru setelah mengubah schema |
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

- **Integration** (`pnpm test:int`): Vitest, file `tests/int/**/*.int.spec.ts`, memakai `test.env` dan database dari `DATABASE_URL` (Postgres Supabase). Gunakan project/branch Supabase khusus test agar data produksi tidak tersentuh.
- **E2E** (`pnpm test:e2e`): Playwright, konfigurasi `playwright.config.ts`, otomatis menyalakan dev server bila belum ada.
- `tsc` di Windows sebaiknya dipanggil lewat `./node_modules/.bin/tsc --noEmit` (bukan `npx tsc`).
---

## Deployment (Vercel + Supabase)

1. **Buat project Supabase** → ambil connection string Postgres dari *Project Settings → Database*:
   - Serverless/Vercel: **Transaction pooler** (`...pooler.supabase.com:6543`), tambahkan `?sslmode=require`.
   - Lokal (migrasi & seed): **Direct connection** atau *Session pooler* boleh dipakai.
2. **Buat bucket Storage** bernama `media` dan set **public** (atau nama lain, sesuaikan `S3_BUCKET`).
   Salin kredensial dari *Storage → S3 Connection* ke `S3_ENDPOINT`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`.
3. **Import repo ke Vercel**, lalu isi Environment Variables (Production + Preview): `DATABASE_URL`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `S3_*`, `CRON_SECRET`, `PREVIEW_SECRET`.
4. Vercel memakai `vercel.json` → build command `pnpm migrate && pnpm build`, jadi skema Postgres dibuat/diperbarui otomatis sebelum build.
5. Deploy pertama pada database kosong: jalankan `pnpm seed` dari lokal (opsional, untuk data demo) atau buat user superadmin lewat `/admin`.

### Migrasi & schema

- Dev: adapter tetap menjalankan drizzle push otomatis (`NODE_ENV !== production`).
- Produksi: **tidak ada push**. Setelah mengubah field/collection/block jalankan
  `pnpm migrate:create <nama>`, commit folder `src/migrations/`, lalu deploy.
- `NODE_ENV=production` + migrasi: jalankan `pnpm migrate` (sudah otomatis di build Vercel).

### Batasan Vercel

- Upload lewat `/admin` melewati serverless function: **maksimal ~4,5 MB per file**. Untuk file besar, unggah lebih kecil atau gunakan `clientUploads` pada plugin S3.
- Filesystem tidak persisten: wajib `S3_*`; `public/media` hanya untuk lokal.
- `/search` butuh koneksi database aktif (tersedia di deployment Vercel, tidak di ekspor statis).
- `pnpm build:static` tetap bisa dijalankan **dari lokal** (membutuhkan `DATABASE_URL` Supabase aktif); snapshot admin di dalamnya menjalankan `next start` sementara sehingga tidak dijalankan di Vercel.

### Static export (opsional, hosting murah)

`pnpm build:static` masih tersedia untuk GitHub Pages/cPanel/Cloudflare Pages. Pada mode ini media dilayani langsung dari Supabase Storage (URL absolut), sehingga tidak perlu folder `public/media`.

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
| `Postgres error: relation "..." does not exist` | Skema belum dimigrasi. Jalankan `pnpm migrate` (produksi) atau `pnpm dev` sekali (dev push). |
| Konten lama masih tampil setelah seed | Cache `unstable_cache`; jalankan `rm -rf .next && pnpm build` |
| `pnpm test:int` gagal konek | `DATABASE_URL` tidak valid atau pool penuh; pakai project Supabase khusus test. |
| `pnpm lint` crash `Converting circular structure to JSON` | Isu pemuatan `eslint.config.mjs` (`FlatCompat` + `eslint-config-next`); belum diperbaiki, bukan akibat perubahan kode fitur |
| `npx tsc` → `MODULE_NOT_FOUND` di Windows | Gunakan `./node_modules/.bin/tsc --noEmit` |
| `tsconfig.tsbuildinfo` berubah setelah typecheck | Artefak build; jangan commit |
| Port 3999 bentrok saat `build:static` | Hentikan proses lain, atau biarkan skrip memakai server 3000 yang aktif |
| `pnpm migrate` menggantung setelah `Reading migration files` | Pool koneksi terlalu kecil (`DATABASE_POOL_MAX=1`): migrator butuh koneksi kedua. Default kini 5 dan `pnpm migrate` memakai 10. Tidak ada error, tidak ada SQL yang sampai ke Postgres. |
| Media 404 / tidak muncul | Pastikan `S3_*` terisi, bucket public, dan URL media memakai domain Supabase. Di lokal file ada di `public/media/`. |

---

## Panduan AI Agent

Aturan lengkap ada di [`AGENTS.md`](AGENTS.md). Ringkasan wajib:

1. Baca `README.md` + `TODO.md` sebelum tugas non-trivial.
2. Jangan edit file generated/binary: `src/payload-types.ts`, `src/app/(payload)/admin/importMap.js`, `src/migrations/*.json`, `out/`, `pnpm-lock.yaml`.
3. Perubahan schema/block → `pnpm generate:types`; komponen admin baru → `pnpm generate:importmap`.
4. Adapter adalah Postgres Supabase. Dev push schema otomatis; produksi memakai migrasi `src/migrations/` (`pnpm migrate:create` setelah ubah schema).
5. `/berita` kanonik; semua link memakai `/berita` dan `/berita/page/[n]`.
6. `/donasi` adalah satu halaman; transaksi publik masuk ke `donation-transactions` status `pending`.
7. Jaga static export tetap berfungsi (`STATIC_EXPORT=true`).
8. Gunakan pnpm; jangan tambah dependensi tanpa justifikasi.
9. Jangan menambah field khusus per halaman ke koleksi `Pages` — gunakan block global.
10. Checklist selesai: `generate:types` (bila perlu), `pnpm build` exit 0, `pnpm test:int` bila logika berubah, `pnpm build:static` bila menyentuh routing/donasi/ekspor statis.

---

