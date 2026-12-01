import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";
import { STATS } from "@/lib/data/mock-data";
import { formatRupiah } from "@/lib/data/mock-data";

export const metadata = {
  title: "Tentang Prototipe",
  description: "Informasi tentang prototipe POTENSIA, sumber data, status data contoh, dan alat AI yang digunakan.",
};

export default function TentangPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="bg-potensia-green-dark text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-green-300 text-sm mb-3">
              <Link href="/" className="hover:text-white">Beranda</Link>
              <i className="bi bi-chevron-right text-xs" aria-hidden="true"></i>
              <span>Tentang Prototipe</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl mb-2 flex items-center gap-3">
              <i className="bi bi-info-circle-fill text-potensia-gold" aria-hidden="true"></i>
              Tentang POTENSIA
            </h1>
            <p className="text-green-200 max-w-xl text-sm">
              Transparansi penuh tentang prototipe ini — sumber data, status contoh,
              teknologi, dan alat AI yang digunakan.
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

          {/* Identitas proyek */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl text-gray-900 mb-5 flex items-center gap-2">
              <i className="bi bi-award-fill text-potensia-gold" aria-hidden="true"></i>
              Identitas Proyek
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Nama Produk",       nilai: "POTENSIA" },
                { label: "Slogan",             nilai: "Satu Data, Satu Aplikasi, Sejuta Peluang Investasi" },
                { label: "Kategori Lomba",     nilai: "Lomba Inovasi Teknologi 2026" },
                { label: "Penyelenggara",      nilai: "DPMPTSP Kabupaten Jayapura" },
                { label: "Tema",               nilai: "Pendataan Profil Potensi dan Peluang Investasi Berbasis AI" },
                { label: "Versi Prototipe",    nilai: "v0.1.0 (Demo)" },
                { label: "Tanggal Dibuat",     nilai: "Desember 2026" },
                { label: "Status",             nilai: "Prototipe – belum untuk produksi" },
              ].map(({ label, nilai }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span className="text-xs text-gray-400">{label}</span>
                  <span className="text-sm font-medium text-gray-900">{nilai}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Status data contoh */}
          <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <h2 className="font-display font-bold text-xl text-amber-900 mb-4 flex items-center gap-2">
              <i className="bi bi-exclamation-triangle-fill text-amber-500" aria-hidden="true"></i>
              Status Data Contoh
            </h2>
            <div className="bg-white rounded-xl border border-amber-100 p-4 mb-4">
              <p className="text-sm text-amber-800 font-semibold mb-2">
                Penting: Semua data dalam aplikasi ini bersifat ilustratif.
              </p>
              <ul className="text-sm text-amber-700 space-y-1.5">
                {[
                  "Data potensi investasi (25 entri) dibuat khusus untuk keperluan demo prototipe.",
                  "Koordinat lokasi bersifat ilustratif — tidak mencerminkan lokasi nyata yang tepat.",
                  "Estimasi nilai investasi adalah perkiraan kasar untuk tujuan demonstrasi.",
                  "Foto menggunakan gambar bebas lisensi dari Unsplash (bukan foto lokasi asli).",
                  "Nama kampung dan kontak (jabatan/instansi) adalah representasi umum.",
                  "Data tidak boleh digunakan sebagai acuan investasi nyata.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <i className="bi bi-info-circle-fill text-amber-400 flex-shrink-0 mt-0.5" aria-hidden="true"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Potensi Contoh",     nilai: `${STATS.total_potensi} entri` },
                { label: "Distrik Tercakup",   nilai: `${STATS.per_distrik.length} distrik` },
                { label: "Total Nilai (Ilust.)",nilai: formatRupiah(STATS.total_nilai) },
                { label: "Sektor",              nilai: "7 sektor" },
              ].map(({ label, nilai }) => (
                <div key={label} className="bg-white rounded-xl p-3 border border-amber-100 text-center">
                  <div className="font-bold text-amber-800 text-lg">{nilai}</div>
                  <div className="text-xs text-amber-600 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Tech stack */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl text-gray-900 mb-5 flex items-center gap-2">
              <i className="bi bi-code-slash text-potensia-green-600" aria-hidden="true"></i>
              Teknologi yang Digunakan
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { kategori: "Framework",       ikon: "bi-layers",          stack: "Next.js 15 (App Router) + TypeScript" },
                { kategori: "Database & Auth", ikon: "bi-database-fill",   stack: "Supabase (PostgreSQL + RLS + Storage)" },
                { kategori: "UI Publik",       ikon: "bi-palette-fill",    stack: "Tailwind CSS + PageUI (komponen dimodifikasi)" },
                { kategori: "UI Admin",        ikon: "bi-grid-1x2-fill",   stack: "Bootstrap 5 + AdminLTE 4 (komponen dimodifikasi)" },
                { kategori: "Ikon",            ikon: "bi-stars",           stack: "Bootstrap Icons 1.11 (seluruh antarmuka)" },
                { kategori: "Peta GIS",        ikon: "bi-map-fill",        stack: "Leaflet.js + OpenStreetMap (dynamic import, SSR false)" },
                { kategori: "Grafik",          ikon: "bi-bar-chart-fill",  stack: "Chart.js + react-chartjs-2" },
                { kategori: "AI Mode Demo",    ikon: "bi-cpu-fill",        stack: "Simulasi berbasis rule (tanpa API key)" },
                { kategori: "AI Mode Live",    ikon: "bi-cloud-fill",      stack: "OpenAI GPT-4o-mini via Route Handler" },
                { kategori: "Deploy",          ikon: "bi-rocket-fill",     stack: "Vercel (Next.js Edge Runtime)" },
                { kategori: "PDF Export",      ikon: "bi-filetype-pdf",    stack: "Playwright (npm run export:pdf)" },
                { kategori: "Font",            ikon: "bi-type",            stack: "Plus Jakarta Sans + Inter (Google Fonts)" },
              ].map(({ kategori, ikon, stack }) => (
                <div key={kategori} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="w-8 h-8 bg-potensia-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className={`bi ${ikon} text-potensia-green-600 text-sm`} aria-hidden="true"></i>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">{kategori}</div>
                    <div className="text-sm font-semibold text-gray-800">{stack}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Alat AI */}
          <section className="bg-gradient-to-r from-potensia-green-50 to-blue-50 rounded-2xl border border-potensia-green-100 p-6">
            <h2 className="font-display font-bold text-xl text-gray-900 mb-5 flex items-center gap-2">
              <i className="bi bi-robot text-potensia-green-600" aria-hidden="true"></i>
              Alat AI yang Dipakai Membangun Karya Ini
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Prototipe ini dibangun dengan bantuan AI sebagai alat pengembangan (bukan fitur produk).
              Transparansi ini sesuai etika penggunaan AI dalam kompetisi.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { alat: "Kiro (AWS AI IDE)", peran: "Pembuatan kode utama: komponen, halaman, API, konfigurasi" },
                { alat: "ChatGPT / Claude",  peran: "Penyusunan konten demo: deskripsi potensi, ringkasan AI, seed data" },
                { alat: "OpenAI API",        peran: "Fitur AI live (opsional): ringkasan profil & chatbot investor" },
                { alat: "Unsplash API",      peran: "Foto ilustratif bebas lisensi untuk data contoh potensi" },
              ].map(({ alat, peran }) => (
                <div key={alat} className="flex items-start gap-3 p-3 bg-white rounded-xl border border-green-100">
                  <i className="bi bi-cpu-fill text-potensia-green-600 mt-0.5 flex-shrink-0" aria-hidden="true"></i>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">{alat}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{peran}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-white/70 rounded-xl border border-green-100 text-xs text-gray-500">
              <i className="bi bi-shield-check text-green-600 me-1" aria-hidden="true"></i>
              <strong>Etika data:</strong> Tidak ada data pribadi yang digunakan. Kontak berupa jabatan/instansi.
              Koordinat ilustratif. Foto dari sumber bebas lisensi.
            </div>
          </section>

          {/* Sumber referensi */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
              <i className="bi bi-journal-text text-potensia-green-600" aria-hidden="true"></i>
              Sumber Referensi
            </h2>
            <ul className="space-y-2 text-sm text-gray-700">
              {[
                "Panduan Lomba Inovasi Teknologi 2026 – DPMPTSP Kabupaten Jayapura",
                "Figma Reference: https://www.figma.com/design/ZyZlcCJ5YJLdq5rrdl2ViJ/Untitled?node-id=2-31",
                "Referensi wilayah: 19 Distrik Kabupaten Jayapura (data publik BPS Papua)",
                "OpenStreetMap – peta dasar (© OpenStreetMap Contributors)",
                "Unsplash – foto ilustratif bebas lisensi",
                "Bootstrap Icons 1.11 – ikon antarmuka",
                "PageUI – komponen Tailwind CSS halaman publik",
                "AdminLTE 4 – template Bootstrap 5 panel admin",
              ].map((ref, i) => (
                <li key={i} className="flex items-start gap-2">
                  <i className="bi bi-chevron-right text-potensia-green-500 flex-shrink-0 mt-0.5" aria-hidden="true"></i>
                  <span className="leading-relaxed">{ref}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* CTA */}
          <div className="text-center py-6">
            <p className="text-gray-500 text-sm mb-4">Siap menjelajahi prototipe?</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-potensia-green-600 text-white font-semibold rounded-xl hover:bg-potensia-green-700 transition-colors">
                <i className="bi bi-house-fill" aria-hidden="true"></i> Ke Beranda
              </Link>
              <Link href="/alur" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                <i className="bi bi-diagram-3-fill" aria-hidden="true"></i> Lihat Alur Sistem
              </Link>
              <Link href="/design-system" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                <i className="bi bi-palette2" aria-hidden="true"></i> Design System
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
