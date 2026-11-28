# AGENTS.md

Technical operating guide for AI coding agents in this repository. Read it before changing code. Business rules live in `README.md` and `TODO-archive.md`; this file is the short, enforceable version.

## 1. What this project is

Official website of **Yayasan Insan Priangan** (foundation overseeing ADB and STAI Sabilu Salam Bandung). Built on the Payload CMS website template but heavily customized:

- Indonesian content, public news portal at `/berita`
- One-stop donation portal at `/donasi`
- 4-role RBAC with an editorial approval workflow
- `STATIC_EXPORT` mode for cheap self-hosting, including a 1:1 admin snapshot

Public site: Next.js App Router under `src/app/(frontend)/`. Admin: Payload at `src/app/(payload)/admin` → URL `/admin`.

## 2. Documentation map

| File | Purpose |
|---|---|
| `README.md` | Full project guide (Indonesian): architecture, collections, RBAC, donation portal, static export, deployment |
| `TODO.md` | Active work orders + mandatory checklist (reset after each phase; history in archive) |
| `TODO-new.md` | Scratchpad backlog, not yet formalized — do not delete entries without confirmation |
| `TODO-archive.md` | Completed phases (1–7) with technical history |
| `docs/` | Stakeholder interviews, client revision list, organization info |
| `.claude/skills/payload/SKILL.md` | Payload CMS reference for this repo |

## 3. Stack (exact)

| Component | Version / note |
|---|---|
| Next.js | 16.3.3, App Router, React 19.2.6 |
| Payload CMS | 3.92.0, `@payloadcms/db-postgres` |
| Database | Supabase Postgres (`DATABASE_URL`), migrations in `src/migrations/` |
| Storage | Supabase Storage via `@payloadcms/storage-s3` (local fallback `public/media`) |
| Hosting | Vercel (`vercel.json` build command: `pnpm migrate && pnpm build`) |
| Styling | Tailwind CSS **v4** (`@tailwindcss/postcss`), shadcn/ui, Radix, Lucide |
| TypeScript | 5.7 strict, alias `@/*` → `src/*` |
| Package manager | pnpm only (`^9 \|\| ^10 \|\| ^11`) |
| Node | `^22.23.4 \|\| >=24.22.1` |

> Next.js 16.3 predates many conventions. Read `node_modules/next/dist/docs/` before writing Next.js code.

## 4. Repository layout

```text
src/
├── access/                 # RBAC helpers
├── app/
│   ├── (frontend)/         # Public routes: /, /[slug], /berita, /donasi, /search, api/submit-donation, sitemaps
│   └── (payload)/          # Payload internal routing — avoid changes
├── blocks/
│   ├── index.ts            # pageBlocks registry
│   ├── RenderBlocks.tsx    # blockType → component map
│   └── <Name>/{config.ts,Component.tsx}
├── collections/
│   ├── Pages/              # index.ts + hooks/ + components/BeritaNotice.tsx
│   ├── Posts/              # index.ts + hooks/
│   ├── FormDonation/       # singular: form settings (slug: form-donation)
│   ├── DonationTransactions/
│   ├── Categories.ts
│   ├── Media.ts
│   └── Users/
├── components/
│   ├── Donations/          # DonationPortalForm + DonationTransactionList + barrel
│   └── ui/                 # shadcn primitives
├── endpoints/seed/         # seed orchestrator + per-domain seeders
├── Header/, Footer/        # globals (config.ts + hooks/)
├── heros/                  # legacy SimpleHero + PostHero
├── utilities/              # donationUtils, generateMeta, generatePreviewPath, ui (cn)
├── migrations/             # Postgres migrations (committed)
├── plugins/storage.ts      # Supabase Storage S3 plugin (enabled when S3_* set)
└── payload.config.ts
scripts/
├── export-static.ts        # STATIC_EXPORT output pipeline → out/
├── capture-real-admin.ts   # admin snapshot via REST auto-discovery
├── admin-snapshot-template.ts
└── preview-static.ts       # pnpm start:static
tests/{int,e2e}/
redirects.ts                # /posts* → /berita*
next.config.ts              # images.unoptimized when STATIC_EXPORT
```

## 5. Commands

```bash
pnpm dev                  # web + admin on :3000
pnpm build                # production build (must exit 0)
pnpm start                # serve production build
pnpm build:static         # STATIC_EXPORT build + scripts/export-static.ts → out/
pnpm start:static         # static preview server for out/ (PORT env, default 3000)
pnpm dev:prod             # rm -rf .next + build + start
pnpm migrate              # apply Postgres migrations (src/migrations/)
pnpm migrate:create <n>   # create a migration after a schema change
pnpm generate:types       # regenerate src/payload-types.ts
pnpm generate:importmap   # regenerate admin importMap.js
pnpm seed                 # demo data on a FRESH db (delete .db first)
pnpm test:int             # Vitest, tests/int/**/*.int.spec.ts
pnpm test:e2e             # Playwright (starts pnpm dev if needed)
pnpm lint / lint:fix      # ESLint (currently broken at config load — see §12)
pnpm payload <cmd>        # Payload CLI
```

There is **no** `pnpm format` script (old docs mention it). Use `npx prettier` with `.prettierrc.json`.

## 6. Environment variables

| Variable | Use |
|---|---|
| `DATABASE_URL` | Supabase Postgres; on Vercel the transaction pooler URL (port 6543) with `?sslmode=require` (no `?pgbouncer=true`) |
| `DATABASE_POOL_MAX` | Pool size per process; default `5`. **Never 1** — Payload needs a second connection for transactions/migrations and hangs instead of erroring. Migrations run with a pool of 10. |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (allowed for `next/image`) |
| `S3_ENDPOINT` / `S3_REGION` / `S3_BUCKET` / `S3_ACCESS_KEY_ID` / `S3_SECRET_ACCESS_KEY` | Supabase Storage S3 credentials; when empty, uploads fall back to `public/media` (dev only) |
| `PAYLOAD_SECRET` | JWT/encryption secret (required) |
| `NEXT_PUBLIC_SERVER_URL` | Public base URL (no trailing slash) |
| `CRON_SECRET` | Scheduled publish / cron auth |
| `PREVIEW_SECRET` | Draft preview validation |
| `STATIC_EXPORT` | Set by `build:static`; disables image optimization |
| `STATIC_ADMIN_EMAIL` / `STATIC_ADMIN_PASSWORD` | Credentials used by the admin snapshot capture |
| `PORT` | Server/preview port |

`.env.example` documents the Supabase Postgres + Storage variables actually used. Any Mongo URL or `file:` SQLite URL is stale.

## 7. Critical rules

1. **Never edit generated/binary files**: `src/payload-types.ts`, `src/app/(payload)/admin/importMap.js`, `src/migrations/*.json` and `src/migrations/*.ts` (generated by `pnpm migrate:create`), `out/`, `pnpm-lock.yaml`, `tsconfig.tsbuildinfo`.
2. **Schema or block change → `pnpm generate:types`.** New/changed custom admin component → `pnpm generate:importmap`. Schema change also needs `pnpm migrate:create <name>` with the migrations committed.
3. **Postgres via Supabase.** Dev (`NODE_ENV !== production`) still pushes the schema automatically; production never pushes and relies on `pnpm migrate` (Vercel runs it in the build command). `relation "…" does not exist` means migrations were not applied.
4. **Clear cache after reseeding or global changes**: `rm -rf .next && pnpm build`. Stale `unstable_cache` is a known trap.
5. **`/berita` is canonical**, never `/posts`. `redirects.ts` 301s `/posts*` → `/berita*`. Generate links only to `/berita` and `/berita/page/[n]`.
6. **Donation model**:
   - `/donasi` is the only public donation page; `/donasi/[slug]` redirects to it.
   - Public submissions → `donation-transactions` with `status: 'pending'` via `POST /api/submit-donation`; `admin_donasi` verifies manually.
   - `form-donation` (singular) = form settings (the only donation-config collection; the old `donations` program catalog was removed).
   - `/donasi` menampilkan 12 transaksi `verified` terbaru via `DonationTransactionList` di bawah form.
7. **Static export must keep working.** With `STATIC_EXPORT=true`: images unoptimized, admin snapshot captured, donation form falls back to WhatsApp when the API is unreachable, `/search` is non-functional (needs Payload API). Do not add server-only behavior to public pages without handling this.
8. **Never seed duplicate unique values** (`donasi`, `berita`, five profile slugs, post/donation slugs). `pnpm seed` wipes the database.
9. **No special-case fields per page.** Content composition belongs in global blocks, not in `Pages` fields. The old `donasiNotice`/`donasiPageFields` approach was removed in Fase 7.
10. **`src/app/(payload)/*` is internal Payload routing** — change only when the task requires it.

## 8. Data model

Collection slugs: `pages`, `posts`, `categories`, `users`, `media`, `form-donation`, `donation-transactions`. Globals: `header`, `footer`.

### `pages`
- Route `/{slug}`; system slugs `berita`, `donasi` are locked in `beforeValidate`.
- Fields: `title`, `slug`, `layout` (blocks), `meta` (SEO tab), drafts/publish.
- Layout is required **except** for `berita`/`donasi`.
- Hooks: `revalidatePage` → revalidates page path, old path on slug change, tag `pages-sitemap`.
- Admin UI: `BeritaNotice` (UI field, `berita` only).

### `posts`
- Routes `/berita`, `/berita/page/[n]`, `/berita/[slug]`; 6 per page.
- Hooks: `revalidatePost` → post path, `/berita`, tag `posts-sitemap`.
- Access: `canCreatePost`, `canReadPost`, `canUpdatePost`, `canReadPostVersions`.

### `form-donation` (singular settings)
- `typescript.interface: 'DonationSetting'`; one document read by `DonationPortalForm`.
- Tabs: Teks & Kontak (`badge`, `heading`, `description`, `cardStyle`, `whatsappNumber`, `whatsappButtonText`), Rekening & QRIS (`bankAccounts[]`, `qrisImage`, `qrisTitle`, `qrisDescription`), Alokasi (`allocations[]` + custom labels), Preset & Minimum (`presets[]`, `minAmount`, `customNominalPlaceholder`).
- Read public; create/update/delete `isAdminDonasi`.
- **No baseline statistics fields** — they were removed; do not reintroduce hardcoded counters.

### `donation-transactions`
- Public `create` + `read`; update/delete `isAdminDonasi`.
- `phone`, `email`, `proofOfTransfer` have field-level `read: isAdminDonasiField` — keep PII protected.

### `media`, `categories`, `users`
- `media`: uploads, auto-resize, public read.
- `categories`: nested docs plugin.
- `users`: `roles` array (`superadmin`, `admin_konten`, `admin_donasi`, `kontributor`); only superadmin may change roles.

## 9. RBAC

Helpers in `src/access/`: `checkRole`, `isSuperAdmin`, `isAdminKonten`, `isAdminDonasi`, `isStaff`, `isSelfOrSuperAdmin`, `canCreatePost`, `canReadPost`, `canUpdatePost`, `canReadPostVersions`.

- `superadmin`: everything, incl. staff roles.
- `admin_konten`: pages, media, categories, header/footer, publish posts.
- `admin_donasi`: donation settings + transaction verification.
- `kontributor`: create/edit own drafts only; must not publish.
- Public: published content, create donation transaction.

Preserve these rules when touching access functions or hooks. `as any` exists in legacy access code — do not spread it.

## 10. Blocks

`pageBlocks` (`src/blocks/index.ts`): `HeroBlock`, `CallToAction`, `Content`, `MediaBlock`, `Archive`, `CardInfoBlock`, `FAQBlock`.

- Renderer map: `src/blocks/RenderBlocks.tsx` (key = block slug).
- `Banner` and `Code` are Lexical inline blocks, not page blocks.
- Hero content is a block inside `layout`, not a top-level field group.

To add a page block:

1. Create `src/blocks/<Name>/config.ts` exporting a `Block` (`slug`, `interfaceName`, fields).
2. Create `src/blocks/<Name>/Component.tsx` (Server Component unless hooks/events are needed).
3. Register in `pageBlocks` and in `blockComponents`.
4. Run `pnpm generate:types`.

## 11. Seeding

- `pnpm seed` (destructive) seeds: 9 pages, 7 published posts + 3 draft posts (varied `editorialStatus`: submitted / revision_needed / draft), 5 categories, 1 donation setting, 6 donation-transactions, 4 users, 5 media, header/footer. It is the only seed command (no per-domain seed script).
- `pnpm seed` requires a **fresh database**: `runSeed.ts` refuses to run once the `users` collection has any document. Point `DATABASE_URL` at an empty Supabase project (or empty the tables) first. Never seed on top of existing data.
- The `/donasi` page is seeded with `title: 'Program Donasi'` and `heroBlock` + `content` + `faq` + `cta` (`#form-donasi`); it has no special admin field.
- Seed context `{ disableRevalidate: true }` is used to avoid build-time revalidation; `seed/index.ts` revalidates globals at the end.
- Never create duplicate unique slugs.
- **Editing a seeder file never changes the running site.** The public site and `/admin` read from Supabase; seeder files only take effect the next time `pnpm seed` runs on an empty database. When a seed edit "doesn't show up" (e.g. a header nav label), check in this order: (1) the edit is actually saved in `seed/index.ts` — a buffer-only edit leaves the committed file untouched; (2) the old rows are still in the DB — reseeding needs an empty database first, otherwise edit the global/page in `/admin` instead; (3) cached data — globals are wrapped in `unstable_cache` with tags `global_header` / `global_footer`, so changes made outside Payload admin need a dev-server restart or `rm -rf .next` (plus a rebuild) before they render.

## 12. Static export pipeline

`pnpm build:static` = `STATIC_EXPORT=true pnpm build` + `scripts/export-static.ts`:

1. Recreate `out/`.
2. Copy `public/` (incl. `public/media/`; with Supabase Storage enabled, media is served from absolute Supabase URLs and nothing needs to be copied).
3. Copy `.next/static` → `out/_next/static`.
4. Copy prerendered HTML from `.next/server/app`, excluding `admin*`, `api*`, `_global-error`.
5. Rewrite legacy media URLs `/api/media/file/<f>?ts` → `/media/<f>` (no-op for Supabase URLs).
6. Write Pretty URLs (`<route>/index.html`), `404.html`, static `sitemap.xml`, `.nojekyll`.
7. Run `captureRealAdminSnapshot()`:
   - Temporary `next start` on port **3999** (or reuse :3000).
   - Login `/api/users/login` with `STATIC_ADMIN_EMAIL`/`STATIC_ADMIN_PASSWORD`.
   - REST auto-discovery of dashboard, login, list/create/doc pages and globals.
   - Writes `<route>/index.html`, rewrites absolute URLs, adds status pill, graceful shutdown.
   - Latest verified run: **63/63 routes**. Fallback: `admin-snapshot-template.ts`.

Verify with `pnpm start:static` (or `PORT=4173 pnpm start:static`). If routing, donation flow, or export changes, `pnpm build:static` must exit 0 and `out/` must exist.

Limitations: static hosting cannot submit donations (falls back to WhatsApp), cannot run `/search`, and the admin snapshot cannot mutate data.

## 13. Code conventions

- Server Components by default; `'use client'` only for hooks, browser APIs, events.
- Strict TypeScript; avoid new `any`.
- Naming: collections PascalCase, components `Component.tsx` / `Component.client.tsx`, Payload config `config.ts`, utilities camelCase.
- Tailwind utilities first; reuse `src/components/ui/`; no new global CSS or inline styles.
- User-facing copy in Indonesian.
- Money/progress helpers: `src/utilities/donationUtils.ts`.
- Hooks that call `revalidatePath` should be wrapped in try/catch and honor `context.disableRevalidate`.

## 14. Verification (definition of done)

Narrowest relevant set, in this order:

1. `pnpm generate:types` — if schema/block changed.
2. `pnpm generate:importmap` — if custom admin components changed.
3. `./node_modules/.bin/tsc --noEmit` — fast type check (Windows-safe; `npx tsc` can fail with `MODULE_NOT_FOUND`).
4. `pnpm build` — must exit 0.
5. `pnpm test:int` — if logic/access changed.
6. `pnpm lint` — **currently fails before linting** with `TypeError: Converting circular structure to JSON` from `FlatCompat` in `eslint.config.mjs`. Report it as a known limitation, not a regression, unless your task is to fix it.
7. `pnpm build:static` — if public routing, donation, or export changed.
8. `pnpm migrate` — if the schema changed (run against a reachable database; `vercel.json` runs it on deploy).

Also verify generated artifacts for behavior claims (e.g. grep the built HTML) rather than assuming.

## 15. Known traps

| Symptom | Cause / fix |
|---|---|
| `relation "…" does not exist` | Migrations not applied; run `pnpm migrate` (or boot `pnpm dev` in dev) |
| Stale content after seeding | `.next` cache; `rm -rf .next && pnpm build` |
| `pnpm test:int` cannot connect | Invalid `DATABASE_URL` or exhausted Supabase pool; use a dedicated test project/branch |
| `payload migrate` hangs right after `Reading migration files` | Pool too small (`DATABASE_POOL_MAX=1`): the migrator needs a second connection and waits forever with no error. Keep the floor of 5; `pnpm migrate` sets `PAYLOAD_MIGRATING=true` and uses 10. |
| Media 404 in production | `S3_*` unset (fell back to `public/media`, which is ephemeral on Vercel) or bucket not public |
| `tsconfig.tsbuildinfo` modified | Typecheck artifact; revert, do not commit |
| Media 404 in `out/` | File missing from `public/media/`, or export not re-run |
| Port 3999 in use during `build:static` | Stop the other process; capture reuses :3000 when available |
| Emoji lost by string-replace tools | Edit with `node -e`/script when replacing text containing emoji |
| Very long tool commands truncated | Write large files with the file-write tool, not heredocs |

## 16. Work order workflow

- `TODO.md` is reset to a clean template after a phase is archived; completed work lives in `TODO-archive.md`.
- When completing an item: tick its checklist, run the checks in §14, then append the phase summary to `TODO-archive.md` with technical notes and verification results.
- Update `README.md`/`AGENTS.md` when behavior, commands, or architecture change.
- Git: do not commit `out/`, `.next/`, `tsconfig.tsbuildinfo`, local `.env`. **Do** commit `src/migrations/`.
