# Alur Demo POTENSIA – 5 Menit
**Lomba Inovasi Teknologi 2026 · DPMPTSP Kabupaten Jayapura**

---

## Urutan Demo (±5 menit)

### 1. Beranda Publik (30 detik)
- Buka `http://localhost:3000`
- Tunjukkan hero section: slogan, statistik (15+ potensi, total nilai investasi, 19 distrik, 7 sektor)
- Scroll ke bagian **7 Sektor Strategis** dan **Potensi Unggulan**
- Tunjukkan bagian **Fitur AI** dengan panel Input → Proses → Hasil

### 2. Pendata Input Data (60 detik)
- Klik **Masuk Petugas** di navbar → halaman `/login`
- Klik **"Masuk sebagai Pendata (demo)"**
- Masuk ke `/admin/potensi/tambah`
- **Langkah 1 – Data Lapangan:**
  - Isi Nama: "Kebun Pisang Kepok Ebungfauw"
  - Pilih Sektor: Pertanian/Perkebunan
  - Pilih Distrik: Ebungfauw
  - Isi Deskripsi singkat
  - Centang beberapa infrastruktur
  - Klik **"Lanjut: Tinjau & Kirim"**
- **Langkah 2 – Tinjau & Kirim:**
  - Tunjukkan panel AI sedang memproses (loading 1,2 detik)
  - Tunjukkan **Ringkasan AI** yang dihasilkan otomatis
  - Tunjukkan **Skor Kelayakan** dengan rincian 4 komponen
  - Klik **"Ajukan ke Admin"**
  - Tunjukkan halaman sukses

### 3. Admin Validasi & Publikasi (45 detik)
- Klik logout → `/login` → **"Masuk sebagai Admin (demo)"**
- Buka `/admin/validasi`
- Tunjukkan antrian data yang menunggu validasi
- Klik **"Validasi"** pada salah satu data
- Klik **"Publikasikan"** pada data yang sudah tervalidasi
- Tunjukkan toast notifikasi sukses
- Buka `/admin` (Dashboard) → tunjukkan grafik donat sektor dan grafik batang distrik

### 4. Investor Mencari di Peta (45 detik)
- Buka `/peta` (klik "Peta Potensi" di navbar)
- Tunjukkan peta OpenStreetMap dengan penanda berwarna per sektor
- Klik filter sektor **Pariwisata** → penanda tersaring
- Klik salah satu penanda → popup ringkas (nama, sektor, nilai investasi)
- Klik **"Lihat Detail →"** di popup

### 5. Chatbot AI (45 detik)
- Buka `/chatbot`
- Tunjukkan panel **Input → Proses → Hasil** di header
- Ketik: `"peluang perkebunan di Waibu di bawah Rp 3 miliar"`
- Tunjukkan loading (animasi titik-titik)
- Tunjukkan **kartu rekomendasi** yang muncul dengan foto, sektor, skor, nilai
- Klik salah satu contoh pertanyaan cepat di bawah
- Klik **"Detail →"** pada kartu rekomendasi

### 6. Detail Potensi & Perbandingan (30 detik)
- Di halaman `/peluang`, centang tombol "+" pada 2–3 kartu
- Klik **"Bandingkan X Peluang"**
- Tunjukkan tabel perbandingan: sektor, distrik, luas, nilai, skor, infrastruktur
- Kembali ke detail satu potensi → tunjukkan **Skor Kelayakan** dengan rincian per komponen

### 7. Halaman Alur & Tentang (15 detik)
- Buka `/alur` → tunjukkan diagram SVG 3 jalur (Pendata → Admin → Investor)
- Buka `/tentang` → tunjukkan status data contoh dan daftar alat AI

---

## Poin Kunci untuk Juri

| Aspek | Bukti |
|-------|-------|
| Alur end-to-end | Pendata input → AI ringkasan → Admin validasi → Publik lihat |
| Fitur AI (3 fitur) | Ringkasan otomatis, Chatbot investor, Skor kelayakan |
| GIS | Peta Leaflet + OpenStreetMap, penanda per sektor, filter, popup |
| Data realistis | 25 potensi dari 13+ distrik, 7 sektor, semua berlabel "Data contoh" |
| Responsif | Form petugas mobile-first 390px, navbar hamburger |
| Aksesibilitas | WCAG AA, label form, alt text, focus ring |

---

## URL Penting

| Halaman | URL |
|---------|-----|
| Beranda | `/` |
| Peluang Investasi | `/peluang` |
| Peta GIS | `/peta` |
| Chatbot AI | `/chatbot` |
| Login Demo | `/login` |
| Dashboard Admin | `/admin` |
| Tambah Potensi | `/admin/potensi/tambah` |
| Validasi | `/admin/validasi` |
| Alur Sistem | `/alur` |
| Tentang | `/tentang` |
| Design System | `/design-system` |
