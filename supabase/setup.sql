-- ============================================================
-- Setup Supabase untuk insanprianganweb
-- Jalankan di Supabase Dashboard -> SQL Editor (sebagai role postgres).
--
-- PENTING: tabel aplikasi TIDAK dibuat di file ini.
-- Payload membuat seluruh schema lewat migrasi Drizzle:
--   pnpm migrate        (lokal / CI)
--   vercel build        (otomatis, lihat vercel.json)
-- Menulis DDL tabel manual di sini akan membuat schema tidak sinkron
-- dengan snapshot migrasi Payload.
--
-- File ini hanya mengurus hal yang tidak dibuat Payload:
--   1. Storage bucket untuk media
--   2. Security rules (RLS storage + cabut akses `anon`/`authenticated`)
--
-- Urutan pemakaian:
--   1. pnpm migrate          (buat tabel + payload_migrations)
--   2. jalankan file ini     (bucket + aturan keamanan)
--   3. buat S3 access key    (Dashboard -> Storage -> S3 -> New access key)
--
-- Aman dijalankan berulang kali (idempotent).
-- ============================================================

-- ------------------------------------------------------------
-- 1. Storage bucket untuk koleksi `media`
--    Harus public: plugin S3 Payload memakai URL langsung Supabase
--    (disablePayloadAccessControl), jadi gambar dibaca tanpa token.
--    Batas 25 MB mengakomodasi upload dari lokal; di Vercel body
--    request tetap dibatasi ~4,5 MB per file.
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  26214400,
  array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'image/gif',
    'image/svg+xml',
    'application/pdf'
  ]
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- ------------------------------------------------------------
-- 2. RLS pada storage.objects
--    Baca publik untuk bucket media. TIDAK ada policy insert/update/
--    delete untuk anon/authenticated: upload hanya lewat Payload
--    memakai S3 access key (service-level), bukan dari browser.
-- ------------------------------------------------------------
drop policy if exists "media public read" on storage.objects;
create policy "media public read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'media');

-- ------------------------------------------------------------
-- 3. Cabut akses `anon` / `authenticated` ke schema public
--    Supabase memberi grant default ke anon/authenticated untuk setiap
--    tabel baru di schema public. Tabel Payload (termasuk
--    donation_transactions yang menyimpan nomor HP, email, dan bukti
--    transfer) jadi bisa dibaca lewat REST PostgREST dengan anon key
--    bila grant itu dibiarkan. Aplikasi mengakses database sebagai
--    role `postgres` via connection string, jadi grant ini tidak
--    dibutuhkan sama sekali.
-- ------------------------------------------------------------
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
revoke all on all functions in schema public from anon, authenticated;

-- Berlaku juga untuk tabel yang dibuat migrasi berikutnya.
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
alter default privileges in schema public revoke all on functions from anon, authenticated;

-- ------------------------------------------------------------
-- 4. Verifikasi (opsional, lihat hasil di tab Results)
-- ------------------------------------------------------------

-- Bucket siap dipakai?
select id, public, file_size_limit
from storage.buckets
where id = 'media';

-- Tidak boleh ada tabel yang masih bisa dibaca anon/authenticated.
select
  c.relname as tabel,
  has_table_privilege('anon', c.oid, 'select') as bisa_dibaca_anon,
  has_table_privilege('authenticated', c.oid, 'select') as bisa_dibaca_authenticated
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relkind = 'r'
order by c.relname;
