# POTENSIA

**Satu Data, Satu Aplikasi, Sejuta Peluang Investasi**

Prototipe platform pendataan dan promosi potensi investasi 19 distrik Kabupaten Jayapura berbasis AI.
Dibuat untuk **Lomba Inovasi Teknologi 2026 — DPMPTSP Kabupaten Jayapura**.

> ⚠️ Semua data dalam aplikasi ini bersifat ilustratif/contoh. Tidak mencerminkan data resmi pemerintah.

---

## Fitur Utama

| Fitur | Keterangan |
|---|---|
| Beranda publik | Statistik, potensi unggulan, fitur AI |
| Daftar peluang | Filter sektor, distrik, nilai; sort skor |
| Detail peluang | Foto, peta lokasi, skor kelayakan rinci |
| Bandingkan | Perbandingan 2–3 potensi berdampingan |
| Peta GIS | Leaflet + OpenStreetMap, filter sektor/distrik |
| Chatbot AI | Tanya natural language → kartu rekomendasi |
| Form pendataan | 2 langkah (data lapangan → tinjau AI + kirim) |
| Dashboard admin | Grafik Chart.js, statistik, tabel terbaru |
| Validasi | Alur draft→diajukan→tervalidasi→dipublikasikan |
| Manajemen user | Tambah/nonaktifkan akun pendata |
| Alur sistem | Diagram SVG 3 jalur (pendata/admin/investor) |
| Design system | Warna, tipografi, komponen, aksesibilitas |

---

## Prasyarat

- Node.js ≥ 18
- npm ≥ 9
- (Opsional) Akun Supabase untuk database sungguhan
- (Opsional) OpenAI API key untuk AI live

---

## Instalasi Cepat

```bash
# 1. Clone atau buka folder proyek
cd aplikasi-potensia

# 2. Install dependencies
npm install

# 3. Salin konfigurasi environment
copy .env.example .env.local

# 4. Edit .env.local — isi Supabase URL/key jika tersedia
#    Tanpa Supabase, aplikasi tetap berjalan menggunakan data mock

# 5. Jalankan dev server
npm run dev
```

Buka http://localhost:3000

---

## Konfigurasi Environment

Salin `.env.example` ke `.env.local` dan isi nilai berikut:

```env
# Supabase (opsional untuk demo — tanpa ini, data mock digunakan)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# AI Mode: "simulated" (default) atau "live"
AI_MODE=simulated

# OpenAI (hanya diperlukan jika AI_MODE=live)
OPENAI_API_KEY=sk-...

# URL aplikasi
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Mode AI

| Mode | Deskripsi |
|---|---|
| `simulated` (default) | Respons berbasis rule/mock, stabil untuk demo, tidak perlu API key |
| `live` | Memanggil OpenAI GPT-4o-mini, memerlukan `OPENAI_API_KEY` |

---

## Setup Supabase (Opsional)

Jika ingin menggunakan database sungguhan:

```bash
# 1. Buat proyek baru di https://supabase.com
# 2. Jalankan migrasi schema
#    Buka Supabase SQL Editor → paste isi supabase/migrations/001_schema.sql → Run
# 3. Jalankan seed data
#    Buka Supabase SQL Editor → paste isi supabase/migrations/002_seed.sql → Run
# 4. Isi .env.local dengan URL dan key dari Settings > API
```

---

## Akses Demo (Tanpa Registrasi)

Buka `/login` dan klik salah satu tombol:

- **Masuk sebagai Admin (Demo)** — akses penuh: dashboard, validasi, publikasi, manajemen user
- **Masuk sebagai Pendata (Demo)** — tambah data, pantau status

Halaman publik (`/`, `/peluang`, `/peta`, `/chatbot`) tidak memerlukan login.

---

## Ekspor PDF

Pastikan Playwright sudah terinstall:

```bash
# Install playwright
npm install @playwright/test
npx playwright install chromium

# Jalankan dev server terlebih dahulu di terminal lain
npm run dev

# Ekspor semua layar ke PDF
npm run export:pdf
```

PDF akan tersimpan di `docs/screenshots/potensia-export.pdf`.

---

## Struktur Proyek

```
aplikasi-potensia/
├── src/
│   ├── app/
│   │   ├── (public)/          # Halaman publik (Tailwind)
│   │   │   ├── page.tsx       # Beranda
│   │   │   ├── peluang/       # Daftar + detail + bandingkan
│   │   │   ├── peta/          # Peta GIS
│   │   │   ├── chatbot/       # Chatbot AI
│   │   │   ├── login/         # Login petugas
│   │   │   ├── alur/          # Diagram alur sistem
│   │   │   ├── tentang/       # Tentang prototipe
│   │   │   └── design-system/ # Design system
│   │   ├── (admin)/admin/     # Panel admin (Bootstrap)
│   │   │   ├── page.tsx       # Dashboard
│   │   │   ├── potensi/       # Daftar + tambah + detail
│   │   │   ├── validasi/      # Validasi data
│   │   │   └── users/         # Manajemen pengguna
│   │   └── api/ai/            # Route Handler AI
│   │       ├── chatbot/       # Chatbot investor
│   │       ├── ringkasan/     # Ringkasan profil
│   │       └── skor/          # Skor kelayakan
│   ├── components/
│   │   ├── public/            # Navbar, Footer, Peta, Chatbot
│   │   └── admin/             # AdminShell, Dashboard, Form, dll.
│   └── lib/
│       ├── data/mock-data.ts  # Data contoh 15+ potensi
│       ├── auth/demo-auth.ts  # Auth demo localStorage
│       └── supabase/          # Client + Server Supabase
├── supabase/migrations/       # SQL schema + seed
├── scripts/export-pdf.spec.ts # Playwright PDF export
├── docs/ALUR_DEMO.md          # Panduan demo 5 menit
└── .env.example               # Template environment
```

---

## Skrip NPM

| Skrip | Fungsi |
|---|---|
| `npm run dev` | Dev server (localhost:3000) |
| `npm run build` | Build produksi |
| `npm run start` | Jalankan build produksi |
| `npm run lint` | ESLint |
| `npm run export:pdf` | Ekspor semua layar ke PDF |

---

## Deploy ke Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Tambahkan environment variables di dashboard Vercel:
Settings → Environment Variables → tambahkan semua dari `.env.local`.

---

## Lisensi & Atribusi

- Prototipe untuk keperluan lomba — bukan untuk produksi
- Foto: [Unsplash](https://unsplash.com) (bebas lisensi)
- Peta: © [OpenStreetMap](https://www.openstreetmap.org/copyright) Contributors
- Ikon: [Bootstrap Icons](https://icons.getbootstrap.com) MIT License
- Font: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) + [Inter](https://fonts.google.com/specimen/Inter) (OFL)
