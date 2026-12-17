# Payload Template (Kaming CMS)

Template CMS berbasis **Payload CMS 3** dan **Next.js 16** (App Router) dengan database **MongoDB**, dukungan **2 mode media storage** (Lokal & Cloudflare R2 via `.env`), serta **white-label admin panel** dengan pengaturan logo/icon terpusat.

## Tech Stack

- **Framework**: Next.js 16 (React 19, TypeScript)
- **CMS**: Payload CMS 3 (`@payloadcms/next`, `@payloadcms/richtext-lexical`)
- **Database**: MongoDB (`@payloadcms/db-mongodb`)
- **Media Storage**: Lokal (default) atau Cloudflare R2 (`@payloadcms/storage-s3`)
- **Image Processing**: Sharp
- **Testing**: Vitest (integration) & Playwright (E2E)

---

## Quick Start (Local Development)

### Prasyarat

- Node.js `^18.20.2 || >=20.9.0`
- `pnpm` (`^9 || ^10`)
- Instance MongoDB lokal (atau gunakan Docker via `docker-compose.yml`)

### Langkah Setup

1. **Salin file environment**:
   ```bash
   cp .env.example .env
   ```
2. **Sesuaikan isi `.env`** (minimal `DATABASE_URL` dan `PAYLOAD_SECRET`).
3. **Install dependencies & jalankan development server**:
   ```bash
   pnpm install
   pnpm dev
   ```
4. **Buka di browser**:
   - Frontend: `http://localhost:3000`
   - Admin Panel: `http://localhost:3000/admin` (buat akun admin pertama saat akses awal)

---

## Konfigurasi Environment Variables (`.env`)

```env
DATABASE_URL=mongodb://127.0.0.1/your-database-name
PAYLOAD_SECRET=YOUR_SECRET_HERE

# Media Storage Mode: local | cloudflare
MEDIA_STORAGE=local

# Cloudflare R2 (digunakan jika MEDIA_STORAGE=cloudflare)
R2_BUCKET=your-r2-bucket-name
R2_ACCESS_KEY_ID=your-r2-access-key-id
R2_SECRET_ACCESS_KEY=your-r2-secret-access-key
R2_ENDPOINT=https://your-account-id.r2.cloudflarestorage.com
R2_PUBLIC_URL=https://pub-xxxx.r2.dev
R2_REGION=auto
```

### Mode Media Storage (`MEDIA_STORAGE`)

Penyimpanan koleksi `Media` dapat diganti langsung lewat `.env`:

1. **Mode Lokal (`MEDIA_STORAGE=local`)** — *default*
   - File media disimpan secara lokal dan dilayani melalui endpoint `/api/media/file/**`.
   - Tidak memerlukan konfigurasi Cloudflare R2.

2. **Mode Cloudflare R2 (`MEDIA_STORAGE=cloudflare` atau `r2`)**
   - Mengaktifkan plugin `@payloadcms/storage-s3` yang diarahkan ke Cloudflare R2 (`forcePathStyle: true`, default `R2_REGION=auto`).
   - Jika `R2_PUBLIC_URL` diisi, URL file langsung diarahkan ke public URL R2 dan hostname-nya otomatis didaftarkan ke `images.remotePatterns` di `next.config.ts`.
   - Jika `R2_PUBLIC_URL` dikosongkan, file tetap disajikan melalui proxy endpoint Payload (`/api/media/file/**`).

---

## Pengaturan Logo & Icon Admin (White-Label)

Admin panel sudah dikustomisasi menggunakan Global **Settings** (`src/globals/config.ts`):

- Menggunakan **1 Logo** (`logo`) dan **1 Icon** (`icon`) tanpa pemisahan light mode / dark mode.
- Komponen berada di `src/graphics/Logo/index.tsx` dan `src/graphics/Icon/index.tsx`.
- Jika `logo` atau `icon` belum diatur di CMS (URL belum tersedia), sistem otomatis menggunakan fallback **`/logo-kaming.png`** dari folder `public/logo-kaming.png`.

---

## Struktur Proyek & Collections

Penempatan koleksi mengikuti aturan di `AGENTS.md`:

```text
src/
├── collections/
│   ├── Blogs.ts                   # Fitur Utama: Artikel blog
│   ├── Media.ts                   # Fitur Utama: Upload media
│   ├── Pages.ts                   # Fitur Utama: Halaman dinamis (block-based)
│   ├── Users.ts                   # Fitur Utama: Autentikasi user admin
│   └── components/
│       ├── BannerLayanan.ts       # Block: Banner layanan
│       ├── FAQAccordion.ts        # Block: Daftar FAQ accordion
│       ├── FeaturesGrid.ts        # Block: Grid fitur
│       ├── HeroBento.ts           # Block: Hero utama (bento)
│       ├── HeroSekunder.ts        # Block: Hero sekunder
│       ├── RecentBlogs.ts         # Block: Daftar blog terbaru
│       ├── RichContent.ts         # Block: Konten rich text
│       └── global/
│           ├── FooterGlobal.ts    # Komponen Global: Footer
│           └── NavbarLiquid.ts    # Komponen Global: Navbar
├── globals/
│   └── config.ts                  # Global Settings (logo & icon)
├── graphics/
│   ├── Icon/index.tsx             # Komponen Icon admin panel
│   └── Logo/index.tsx             # Komponen Logo admin panel
├── components/
│   ├── RenderBlocks.tsx           # Renderer block halaman
│   ├── blocks/                    # Komponen UI tiap block
│   ├── layout/                    # Komponen UI Navbar & Footer
│   └── ui/                        # Komponen UI reusable
└── app/
    ├── (frontend)/                # Route frontend (/, /[slug], /blog/[slug])
    └── (payload)/                 # Route admin panel & API Payload
```

### Live Preview

`Pages` sudah dikonfigurasi dengan **Live Preview** menuju `http://localhost:3000` di `src/payload.config.ts`.

---

## Scripts Tersedia

| Perintah | Deskripsi |
| --- | --- |
| `pnpm dev` | Menjalankan server development Next.js + Payload |
| `pnpm devsafe` | Menghapus `.next` lalu menjalankan `next dev` |
| `pnpm build` | Build aplikasi untuk production |
| `pnpm start` | Menjalankan hasil build production |
| `pnpm generate:types` | Generate ulang `src/payload-types.ts` dari konfigurasi Payload |
| `pnpm generate:importmap` | Generate ulang import map admin panel Payload |
| `pnpm lint` | Menjalankan ESLint |
| `pnpm test` | Menjalankan seluruh test (integration + E2E) |
| `pnpm test:int` | Menjalankan integration test (Vitest) |
| `pnpm test:e2e` | Menjalankan E2E test (Playwright) |

---

## Docker (Opsional)

Jika ingin menjalankan aplikasi beserta MongoDB menggunakan Docker:

1. Salin `.env.example` ke `.env`, lalu sesuaikan `DATABASE_URL` agar menggunakan hostname `mongo`:
   ```env
   DATABASE_URL=mongodb://mongo/your-database-name
   ```
2. Jalankan container:
   ```bash
   docker-compose up
   ```
   (Tambahkan `-d` untuk berjalan di background.)
3. Buka `http://localhost:3000` dan `http://localhost:3000/admin`.
