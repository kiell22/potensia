import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";

export default function TentangPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="bg-potensia-green-dark text-white py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-display font-bold text-3xl sm:text-4xl mb-2">Tentang Prototipe POTENSIA</h1>
            <p className="text-green-200">Transparansi sumber data, status data contoh, dan alat AI yang digunakan.</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          {/* Identitas */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl mb-4">Identitas Karya</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                ["Nama Aplikasi", "POTENSIA"],
                ["Kepanjangan", "Potensi dan Peluang Investasi Berbasis AI"],
                ["Slogan", "Satu Data, Satu Aplikasi, Sejuta Peluang Investasi"],
                ["Tema Lomba", "Pendataan Profil Potensi dan Peluang Investasi Kabupaten Jayapura Berbasis AI"],
                ["Penyelenggara", "DPMPTSP Kabupaten Jayapura"],
                ["Lomba", "Lomba Inovasi Teknologi 2026"],
                ["Status", "Prototipe – bukan sistem produksi"],
                ["Versi", "0.1.0 (Demo)"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-gray-400 uppercase tracking-wider">{k}</dt>
                  <dd className="font-semibold text-gray-900 mt-0.5">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Status data */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h2 className="font-display font-bold text-lg text-amber-800 mb-2">Status Data Contoh</h2>
                <p className="text-amber-700 text-sm leading-relaxed mb-3">
                  Seluruh data yang ditampilkan dalam prototipe ini adalah <strong>data contoh ilustratif</strong> yang dibuat untuk keperluan demonstrasi lomba. Data ini <strong>bukan data resmi</strong> pemerintah Kabupaten Jayapura.
                </p>
                <ul className="space-y-1.5 text-sm text-amber-700">
                  <li className="flex items-start gap-2"><span>•</span> Koordinat GPS bersifat ilustratif, bukan lokasi aktual</li>
                  <li className="flex items-start gap-2"><span>•</span> Nilai investasi adalah estimasi kasar untuk demo</li>
                  <li className="flex items-start gap-2"><span>•</span> Kontak ditulis berupa jabatan/instansi, bukan nama pribadi</li>
                  <li className="flex items-start gap-2"><span>•</span> Foto menggunakan gambar bebas lisensi dari Unsplash</li>
                  <li className="flex items-start gap-2"><span>•</span> Semua kartu data diberi label "Data contoh"</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Sumber data */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl mb-4">Sumber Data</h2>
            <div className="space-y-3">
              {[
                { sumber: "Nama 19 Distrik", asal: "Peraturan Daerah Kabupaten Jayapura (referensi publik)" },
                { sumber: "7 Sektor Investasi", asal: "Panduan Lomba Inovasi Teknologi 2026 DPMPTSP" },
                { sumber: "Data Potensi (25+ entri)", asal: "Dibuat sendiri sebagai data contoh ilustratif" },
                { sumber: "Foto Potensi", asal: "Unsplash (bebas lisensi, CC0)" },
                { sumber: "Peta Dasar", asal: "OpenStreetMap (© kontributor OSM, ODbL)" },
                { sumber: "Koordinat", asal: "Ilustratif – bukan koordinat aktual" },
              ].map(({ sumber, asal }) => (
                <div key={sumber} className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0">
                  <span className="w-2 h-2 rounded-full bg-potensia-green-400 mt-1.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm text-gray-900">{sumber}</div>
                    <div className="text-xs text-gray-500">{asal}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alat AI */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl mb-4">🤖 Alat AI yang Digunakan</h2>
            <p className="text-sm text-gray-600 mb-4">
              Prototipe ini dibangun dengan bantuan AI dan mengimplementasikan tiga fitur AI:
            </p>
            <div className="space-y-4">
              {[
                {
                  nama: "Amazon Q Developer",
                  peran: "Alat bantu pengembangan – membantu menulis kode, arsitektur, dan dokumentasi prototipe ini",
                  mode: "Alat bangun",
                  warna: "bg-orange-50 border-orange-200",
                },
                {
                  nama: "Ringkasan Profil Otomatis (Fitur 1)",
                  peran: "Menyusun ringkasan profil potensi dan menyarankan sektor dari catatan lapangan petugas",
                  mode: "Simulasi (default) / OpenAI GPT-4o (via .env)",
                  warna: "bg-green-50 border-green-200",
                },
                {
                  nama: "Chatbot Investor (Fitur 2)",
                  peran: "Menjawab pertanyaan investor dalam bahasa natural dan menampilkan kartu rekomendasi",
                  mode: "Simulasi berbasis query database (default) / OpenAI (via .env)",
                  warna: "bg-blue-50 border-blue-200",
                },
                {
                  nama: "Skor Kelayakan Investasi (Fitur 3)",
                  peran: "Menghitung skor 0–100 dari 4 komponen: infrastruktur, status lahan, nilai investasi, kelengkapan data",
                  mode: "Formula deterministik transparan",
                  warna: "bg-amber-50 border-amber-200",
                },
              ].map(({ nama, peran, mode, warna }) => (
                <div key={nama} className={`${warna} border rounded-xl p-4`}>
                  <div className="font-semibold text-sm text-gray-900 mb-1">{nama}</div>
                  <div className="text-xs text-gray-600 mb-2">{peran}</div>
                  <span className="inline-block bg-white border border-gray-200 text-gray-600 text-[11px] px-2 py-0.5 rounded-full">
                    Mode: {mode}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech stack */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {["Next.js 15 (App Router)", "TypeScript", "Tailwind CSS", "Bootstrap 5 (AdminLTE)", "Supabase (PostgreSQL + Auth + Storage)", "Leaflet + OpenStreetMap", "Chart.js", "React Leaflet", "Vercel (deploy)"].map(t => (
                <span key={t} className="inline-block bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-full font-medium">{t}</span>
              ))}
            </div>
          </div>

          {/* Link navigasi */}
          <div className="flex flex-wrap gap-3">
            <Link href="/alur" className="inline-flex items-center gap-2 px-5 py-2.5 bg-potensia-green-600 text-white font-semibold rounded-xl text-sm hover:bg-potensia-green-700 transition-colors">
              📊 Lihat Alur Sistem
            </Link>
            <Link href="/design-system" className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl text-sm hover:bg-gray-200 transition-colors">
              🎨 Design System
            </Link>
            <Link href="/" className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl text-sm hover:bg-gray-200 transition-colors">
              ← Beranda
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
