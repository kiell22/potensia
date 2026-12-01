# Panduan Demo POTENSIA — 5 Menit

**Lomba Inovasi Teknologi 2026 — DPMPTSP Kabupaten Jayapura**

Urutan demo untuk video walkthrough atau presentasi langsung kepada juri.
Total estimasi waktu: **5–6 menit**.

---

## Persiapan (sebelum demo)

1. Jalankan `npm run dev` — tunggu hingga `localhost:3000` siap
2. Buka browser di http://localhost:3000
3. Siapkan tab terpisah untuk: beranda, peta, chatbot, login admin

---

## Alur Demo (5 Segmen)

### Segmen 1 — Beranda Publik (45 detik)

**URL:** http://localhost:3000

1. Tunjukkan hero section: nama POTENSIA, slogan, 4 statistik (jumlah potensi, total nilai, 19 distrik, 7 sektor)
2. Scroll ke bagian **Ragam Peluang Investasi** — klik salah satu sektor (mis. Pertanian)
3. Tunjukkan **Potensi Unggulan** — 6 kartu dengan foto, badge sektor, skor, estimasi nilai
4. Tunjukkan **Fitur AI** — panel 3 fitur (Input → Proses → Hasil)

**Poin demo:** "Investor langsung melihat gambaran besar investasi tanpa perlu login."

---

### Segmen 2 — Pendata Input Data Lapangan (90 detik)

**URL:** http://localhost:3000/login

1. Klik **"Masuk sebagai Pendata (Demo)"**
2. Sistem redirect ke `/admin` — tunjukkan Dashboard sekilas
3. Klik **"Tambah Potensi"** (tombol hijau di topbar)
4. **Langkah 1 — Data Lapangan:**
   - Isi Nama: `Ladang Jagung Nimboran`
   - Pilih Sektor: `Pertanian/Perkebunan`
   - Pilih Distrik: `Nimboran`
   - Isi Luas: `25`, Satuan: `Ha`
   - Pilih Status Lahan: `Tanah adat · siap kerja sama`
   - Centang infrastruktur: Jalan aspal, Listrik PLN, Sinyal 4G
   - Isi Nilai: `1500000000`
   - Isi Kontak: `Kepala Distrik Nimboran`
   - Isi Catatan AI: `Ladang jagung produktif di kaki gunung Cycloop, panen 2x/tahun`
   - Klik **"Lanjut — Tinjau & Proses AI"**
5. Tunggu loading AI (~1 detik) → masuk **Langkah 2**

**Poin demo:** "Petugas cukup isi data lapangan — AI langsung bekerja otomatis."

---

### Segmen 3 — AI Menyusun Ringkasan + Skor (45 detik)

**URL:** masih di form langkah 2

1. Tunjukkan **Panel Hasil AI**:
   - Ringkasan profil yang disusun AI (2–3 kalimat)
   - Saran sektor yang terklasifikasi
   - Skor kelayakan (mis. 76/100) dengan 4 komponen rinci
2. Tunjukkan alur **Input → Proses → Hasil** di bawah panel
3. Tunjukkan Ringkasan Data di bawahnya (semua field yang diisi)
4. Klik **"Kirim untuk Divalidasi"** → halaman sukses

**Poin demo:** "AI secara transparan menjelaskan bagaimana skor dihitung — investor dan petugas bisa memahaminya."

---

### Segmen 4 — Admin Validasi & Publikasi (60 detik)

**URL:** http://localhost:3000/login → Masuk Admin

1. Dashboard: tunjukkan grafik donat sektor + batang distrik
2. Klik **"Validasi"** di sidebar
3. Pilih salah satu kartu potensi → klik **"Publikasikan"**
4. Modal muncul → tambahkan catatan singkat → Konfirmasi
5. Status berubah → log aksi tampil di bawah
6. Klik **"Pratinjau Publik"** pada salah satu potensi

**Poin demo:** "Admin memiliki kontrol penuh — setiap perubahan status terdokumentasi."

---

### Segmen 5 — Investor Cari Peluang (75 detik)

**Bagian A — Peta GIS** (25 detik)

**URL:** http://localhost:3000/peta

1. Tunjukkan peta dengan penanda berwarna per sektor
2. Filter: pilih sektor **Pariwisata** → penanda menyaring
3. Klik salah satu penanda → popup ringkasan → klik "Lihat Detail"

**Bagian B — Detail & Skor** (20 detik)

1. Tunjukkan halaman detail: foto, ringkasan AI, infrastruktur
2. Scroll ke skor kelayakan → tunjukkan 4 komponen rinci
3. Klik **"Bandingkan dengan Lainnya"**

**Bagian C — Chatbot AI** (30 detik)

**URL:** http://localhost:3000/chatbot

1. Ketik: `peluang pariwisata di bawah 10 miliar`
2. Tunjukkan loading → respons teks + 3 kartu rekomendasi
3. Ketik: `investasi perikanan danau Sentani`
4. Kartu rekomendasi muncul dengan skor dan estimasi nilai

**Poin demo:** "Investor menemukan peluang lewat peta, membandingkan, lalu konfirmasi lewat chatbot — semua tanpa login."

---

## Penutup (15 detik)

1. Kembali ke beranda
2. Tunjukkan navigasi lengkap: Alur Sistem, Design System, Tentang
3. Ucapkan: "POTENSIA mengintegrasikan pendataan lapangan, validasi admin, dan promosi investasi dalam satu platform berbasis AI — Satu Data, Satu Aplikasi, Sejuta Peluang Investasi."

---

## URL Penting

| Halaman | URL |
|---|---|
| Beranda | http://localhost:3000 |
| Peluang Investasi | http://localhost:3000/peluang |
| Peta GIS | http://localhost:3000/peta |
| Chatbot AI | http://localhost:3000/chatbot |
| Bandingkan | http://localhost:3000/peluang/bandingkan |
| Login | http://localhost:3000/login |
| Dashboard Admin | http://localhost:3000/admin |
| Tambah Potensi | http://localhost:3000/admin/potensi/tambah |
| Validasi | http://localhost:3000/admin/validasi |
| Alur Sistem | http://localhost:3000/alur |
| Tentang | http://localhost:3000/tentang |
| Design System | http://localhost:3000/design-system |

---

## Tips

- Demo di resolusi **1280×800** atau lebih lebar agar semua layout terlihat baik
- Untuk demo mobile, gunakan DevTools Chrome → toggle device (390px width)
- Jika koneksi lambat, gunakan mode `AI_MODE=simulated` (default) — respons instan
- Data contoh berlabel "Data contoh" — sampaikan ini di awal demo untuk transparansi
