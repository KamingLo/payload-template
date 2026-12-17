# Aturan Pengorganisasian Payload Collections

File ini menyimpan instruksi dan aturan struktur folder untuk Payload CMS Collections dalam proyek ini agar selalu diingat dan dipatuhi oleh AI Coding Assistant.

## Aturan Penempatan Koleksi

1. **Fitur Utama CMS (Main Features)**
   - Jika berupa fitur utama CMS (misal: `blogs`, `products`, `pages`, `users`, `media`), simpan file konfigurasinya di root folder collections.
   - Path: `src/collections/<NamaKoleksi>.ts`

2. **Komponen Kecil (Small Components)**
   - Jika berupa komponen kecil pembentuk layout halaman (misal: `HeroBento`, `CategoryBentoGrid`), simpan file konfigurasinya di folder `components`.
   - Path: `src/collections/components/<NamaKoleksi>.ts`

3. **Komponen Global Kecil (Global Small Components)**
   - Jika berupa komponen kecil yang pasti ada di setiap halaman dan bersifat global (misal: `NavbarLiquid`, `FooterGlobal`), simpan file konfigurasinya di folder `components/global`.
   - Path: `src/collections/components/global/<NamaKoleksi>.ts`

## Struktur Folder Collections Saat Ini

```
src/collections/
├── Blogs.ts                   # Fitur Utama (Blogs)
├── Media.ts                   # Fitur Utama (Media Upload)
├── Pages.ts                   # Fitur Utama (Pages)
├── Users.ts                   # Fitur Utama (User Auth)
└── components/
    ├── BannerLayanan.ts       # Komponen Kecil
    ├── FAQAccordion.ts        # Komponen Kecil
    ├── FeaturesGrid.ts        # Komponen Kecil
    ├── HeroBento.ts           # Komponen Kecil
    ├── HeroSekunder.ts        # Komponen Kecil
    ├── RecentBlogs.ts         # Komponen Kecil
    ├── RichContent.ts         # Komponen Kecil
    └── global/
        ├── FooterGlobal.ts    # Komponen Global Kecil
        └── NavbarLiquid.ts    # Komponen Global Kecil
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
