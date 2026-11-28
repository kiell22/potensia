import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";

export default function DesignSystemPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="bg-potensia-green-dark text-white py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-display font-bold text-3xl sm:text-4xl mb-2">Design System POTENSIA</h1>
            <p className="text-green-200">Panduan warna, tipografi, dan komponen yang digunakan secara konsisten.</p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          {/* Warna */}
          <section>
            <h2 className="font-display font-bold text-xl mb-4">Palet Warna</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { nama: "Green Dark", hex: "#0f3d25", kelas: "bg-potensia-green-dark" },
                { nama: "Green Primary", hex: "#1a5c38", kelas: "bg-potensia-green-600" },
                { nama: "Green Light", hex: "#2d7a50", kelas: "bg-potensia-green-light" },
                { nama: "Green 50", hex: "#f0f9f4", kelas: "bg-potensia-green-50" },
                { nama: "Gold", hex: "#c9a227", kelas: "bg-potensia-gold" },
                { nama: "Gold Light", hex: "#e0b93b", kelas: "bg-potensia-gold-light" },
                { nama: "Blue", hex: "#1a4a7a", kelas: "bg-potensia-blue" },
                { nama: "Gray 900", hex: "#111827", kelas: "bg-gray-900" },
              ].map(({ nama, hex, kelas }) => (
                <div key={nama} className="rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                  <div className={`${kelas} h-16`} style={{ backgroundColor: hex }} />
                  <div className="p-3 bg-white">
                    <div className="font-semibold text-xs text-gray-900">{nama}</div>
                    <div className="text-xs text-gray-500 font-mono">{hex}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Tipografi */}
          <section>
            <h2 className="font-display font-bold text-xl mb-4">Tipografi</h2>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
              <div>
                <div className="text-xs text-gray-400 mb-1">Display / Heading — Plus Jakarta Sans</div>
                <div className="font-display font-extrabold text-4xl text-gray-900">POTENSIA</div>
                <div className="font-display font-bold text-2xl text-gray-900">Peluang Investasi Papua</div>
                <div className="font-display font-semibold text-lg text-gray-900">Distrik Sentani, Kabupaten Jayapura</div>
              </div>
              <div>
                <div className="text-xs text-gray-400 mb-1">Body — Inter</div>
                <div className="text-base text-gray-700 leading-relaxed">Platform pendataan dan promosi potensi investasi 19 distrik Kabupaten Jayapura berbasis AI. Dari kebun kakao di Sentani hingga wisata bahari Depapre.</div>
                <div className="text-sm text-gray-600 mt-2">Teks kecil — minimal 14px untuk aksesibilitas WCAG AA</div>
              </div>
            </div>
          </section>

          {/* Badge sektor */}
          <section>
            <h2 className="font-display font-bold text-xl mb-4">Badge Sektor</h2>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex flex-wrap gap-2">
                {[
                  { nama: "Pertanian/Perkebunan", warna: "#2d7a50", ikon: "🌱" },
                  { nama: "Perikanan", warna: "#1a4a7a", ikon: "🐟" },
                  { nama: "Peternakan", warna: "#8b4513", ikon: "🐄" },
                  { nama: "Pariwisata", warna: "#c9a227", ikon: "⛰️" },
                  { nama: "Perdagangan/Industri", warna: "#6b21a8", ikon: "🏭" },
                  { nama: "UMKM", warna: "#ea580c", ikon: "🛍️" },
                  { nama: "SDA", warna: "#374151", ikon: "💎" },
                ].map(s => (
                  <span key={s.nama} className="badge-sektor text-white" style={{ backgroundColor: s.warna }}>
                    {s.ikon} {s.nama}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Status badges */}
          <section>
            <h2 className="font-display font-bold text-xl mb-4">Status Alur</h2>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex flex-wrap gap-3">
                {[
                  { label: "Draft", bg: "#6b7280" },
                  { label: "Diajukan", bg: "#d97706" },
                  { label: "Tervalidasi", bg: "#0284c7" },
                  { label: "Dipublikasikan", bg: "#16a34a" },
                ].map(({ label, bg }) => (
                  <span key={label} className="inline-block px-3 py-1 rounded-full text-white text-xs font-semibold" style={{ backgroundColor: bg }}>
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Skor kelayakan */}
          <section>
            <h2 className="font-display font-bold text-xl mb-4">Skor Kelayakan</h2>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
              {[
                { label: "Tinggi (≥80)", nilai: 85, warna: "#16a34a" },
                { label: "Sedang (65–79)", nilai: 72, warna: "#d97706" },
                { label: "Rendah (<65)", nilai: 55, warna: "#dc2626" },
              ].map(({ label, nilai, warna }) => (
                <div key={label}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">{label}</span>
                    <span className="font-bold" style={{ color: warna }}>{nilai}/100</span>
                  </div>
                  <div className="skor-bar">
                    <div className="skor-fill" style={{ width: `${nilai}%`, backgroundColor: warna }} />
                  </div>
                </div>
              ))}
              <p className="text-xs text-gray-500 mt-2">
                Formula: Infrastruktur (30%) + Status Lahan (25%) + Nilai Investasi (25%) + Kelengkapan Data (20%)
              </p>
            </div>
          </section>

          {/* Aksesibilitas */}
          <section>
            <h2 className="font-display font-bold text-xl mb-4">Aksesibilitas</h2>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Kontras Warna", nilai: "WCAG AA (≥4.5:1 untuk teks normal)" },
                  { label: "Ukuran Teks Minimum", nilai: "14px (body), 11px (label kecil)" },
                  { label: "Focus Ring", nilai: "2px solid #c9a227 (gold) pada semua elemen interaktif" },
                  { label: "Label Form", nilai: "Semua input memiliki label eksplisit atau aria-label" },
                  { label: "Alt Text", nilai: "Semua gambar memiliki atribut alt" },
                  { label: "Bahasa", nilai: "lang=\"id\" pada elemen html" },
                ].map(({ label, nilai }) => (
                  <div key={label} className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">✓</span>
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{label}</div>
                      <div className="text-xs text-gray-500">{nilai}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
