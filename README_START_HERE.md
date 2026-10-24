# Aulia's academy ♡ — Antigravity Project Starter

**Tanggal dasar:** 24 Oktober 2026. **Status:** spesifikasi dan prototype; **belum production**.

## Tujuan
Bangun PWA pribadi (iPhone 16 iOS 26.6, Android, desktop) dengan 13 fitur akademik, antarmuka pink pastel minimalis, target pengeluaran rutin **Rp0**, tanpa App Store dan tanpa mengaktifkan paket berbayar.

## Final architecture (target)
- Frontend: React + Vite + TypeScript + Tailwind CSS + React Router, shadcn/ui (sesuaikan kompatibilitas).
- Hosting/API/scheduler: Cloudflare Workers Free + Static Assets + Hono + Cron Triggers.
- Database: Cloudflare D1 Free + Drizzle ORM.
- Authentication: server-side sessions + opsi Google OAuth. **Pilihan auth final gated by Workers Free CPU and Google OAuth**; lihat keputusan terbuka.
- File: Google Drive pribadi (tautan lebih dulu; Drive Picker & OAuth `drive.file` saat memenuhi syarat).
- AI: Gemini API **hanya Free Tier yang benar-benar aktif**, default `gemini-3.5-flash-lite`, optional model free lain setelah diverifikasi di AI Studio; API key di Worker secret.
- Reminder: Web Push (VAPID), Push API, Service Worker; Cloudflare Cron.
- PWA: Workbox/vite-plugin-pwa (jangan registrasi 2 Service Worker bersaing).
- Git: GitHub private repo, branches, pull requests atau review checkpoints.

## Masukan yang sudah ada
- `prototype/Aulias_Academy_Interactive_Prototype.html` — prototype standalone.
- `prototype/aulias_academy_prototype/` — source static prototype (index.html, app.js, styles.css, manifest, sw.js, gambar).

**Prototype belum production**: auth demo, data localStorage/IndexedDB, AI simulasi, no real Push/sync. Jangan menganggap fitur sudah backend-connected.

## Urutan saat membuka Antigravity
1. Ekstrak ZIP ini dalam folder kerja kosong. Buka folder di Antigravity.
2. Baca seluruh `docs/`, terutama `PRD.md`, `ARCHITECTURE.md`, `SECURITY_ZERO_COST.md`, `IMPLEMENTATION_PLAN.md`.
3. Tempel seluruh isi `ANTIGRAVITY_MASTER_PROMPT.md` ke agent.
4. Izinkan agent melakukan audit prototype, scaffolding, dan pengujian **local** saja. Review perubahan di Git.
5. Sebelum mengizinkan OAuth, menyimpan secrets, deployment, atau memulai project cloud, periksa biaya, konfigurasi dan minta persetujuan eksplisit.

## Dokumen & kepemilikan keputusan
- `docs/PRD.md` — kebutuhan, 13 fitur, kriteria penerimaan.
- `docs/ARCHITECTURE.md` — teknis, API, PWA, notifikasi, integrasi.
- `docs/DATA_MODEL.md` — skema basis data.
- `docs/DESIGN_SYSTEM.md` — UI pink pastel.
- `docs/SECURITY_ZERO_COST.md` — keamanan, privasi, biaya Rp0.
- `docs/IMPLEMENTATION_PLAN.md` — milestone dan gates.
- `docs/QA_RELEASE.md` — test plan & release checklist.
- `docs/SOURCES_AND_OPEN_DECISIONS.md` — sumber dokumentasi resmi & keputusan yang belum bisa dipastikan.

## Batas kejujuran
Sampai semua pengujian nyata lulus, label semua koneksi sebagai `DEMO`, `LOCAL`, `PENDING SETUP`, atau `LIVE` berdasarkan bukti. Jangan tampilkan pesan 'connected' jika belum benar-benar terhubung.
