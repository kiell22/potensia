# POTENSIA
**Pendataan Profil Potensi dan Peluang Investasi Kabupaten Jayapura Berbasis AI**

> Satu Data · Satu Aplikasi · Sejuta Peluang Investasi

Prototipe untuk Lomba Inovasi Teknologi 2026 – DPMPTSP Kabupaten Jayapura.

---

## Tech Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS** – halaman publik
- **Bootstrap 5 + AdminLTE** – dashboard admin
- **Supabase** – PostgreSQL, Auth, Storage, RLS
- **Leaflet + OpenStreetMap** – peta GIS
- **Chart.js** – grafik dashboard
- **Vercel** – deployment

---

## Instalasi

### 1. Clone & install

```bash
git clone <repo-url>
cd aplikasi-potensia
npm install
```

### 2. Konfigurasi environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Supabase (opsional – tanpa ini, aplikasi pakai data mock)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# AI (opsional – tanpa ini, pakai respons tersimulasi)
OPENAI_API_KEY=sk-...
AI_MODE=simulated   # ganti ke "live" untuk OpenAI sungguhan

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> **Catatan:** Aplikasi berjalan penuh tanpa Supabase menggunakan data mock di `src/lib/data/mock-data.ts`.

### 3. Jalankan development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### 4. Build production

```bash
npm run build
npm start
```

---

## Setup Supabase (opsional)

1. Buat proyek baru di [supabase.com](https://supabase.com)
2. Jalankan migrasi schema:
   ```
   supabase/migrations/001_schema.sql
   ```
3. Jalankan seed data contoh:
   ```
   supabase/migrations/002_seed.sql
   ```
4. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di `.env.local`

---

## Ekspor PDF (screenshot semua layar)

```bash
# Install Playwright browsers (sekali saja)
npx playwright install chromium

# Jalankan dev server di terminal lain, lalu:
npm run export:pdf
```

Screenshot tersimpan di `docs/screenshots/`.

---

## Struktur Proyek

```
src/
├── app/
│   ├── (public)/          # Halaman publik (Tailwind CSS)
│   │   ├── page.tsx       # Beranda
│   │   ├── peluang/       # Daftar & detail peluang investasi
│   │   ├── peta/          # Peta GIS Leaflet
│   │   ├── chatbot/       # Chatbot investor AI
│   │   ├── alur/          # Diagram alur sistem
│   │   ├── tentang/       # Tentang prototipe
│   │   ├── design-system/ # Panduan design system
│   │   └── login/         # Halaman login
│   ├── (admin)/admin/     # Dashboard admin (Bootstrap 5)
│   │   ├── page.tsx       # Dashboard ringkasan
│   │   ├── potensi/       # CRUD data potensi
│   │   └── validasi/      # Validasi & publikasi
│   └── api/ai/            # Route Handler AI
├── components/
│   ├── public/            # Navbar, Footer, komponen peta
│   └── admin/             # AdminShell (sidebar + topbar)
└── lib/
    ├── data/mock-data.ts  # 25 data contoh + helper
    ├── auth/demo-auth.ts  # Demo session (localStorage)
    └── supabase/          # Supabase client (server & browser)
supabase/migrations/
├── 001_schema.sql         # Schema lengkap + RLS
└── 002_seed.sql           # 25 data contoh
docs/
└── ALUR_DEMO.md           # Panduan demo 5 menit
```

---

## Akses Demo

| Peran | Cara Masuk |
|-------|-----------|
| Publik / Investor | Langsung buka `/` tanpa login |
| Admin DPMPTSP | `/login` → "Masuk sebagai Admin (demo)" |
| Pendata Lapangan | `/login` → "Masuk sebagai Pendata (demo)" |

---

## Fitur AI

| Fitur | Mode Default | Mode Live |
|-------|-------------|-----------|
| Ringkasan profil otomatis | Simulasi deterministik | OpenAI GPT-4o-mini |
| Chatbot investor | Query database lokal | OpenAI (via `/api/ai`) |
| Skor kelayakan | Formula transparan (4 komponen) | Formula (tidak berubah) |

Aktifkan mode live: set `AI_MODE=live` dan `OPENAI_API_KEY` di `.env.local`.

---

## Deploy ke Vercel

```bash
vercel --prod
```

Set environment variables di Vercel Dashboard sesuai `.env.example`.

---

## Lisensi & Etika Data

- Seluruh data adalah **data contoh ilustratif** untuk keperluan demo lomba
- Koordinat GPS bersifat ilustratif, bukan lokasi aktual
- Foto dari [Unsplash](https://unsplash.com) (lisensi bebas CC0)
- Peta dari [OpenStreetMap](https://openstreetmap.org) (© kontributor OSM, ODbL)
- Tidak ada data pribadi – kontak ditulis berupa jabatan/instansi
