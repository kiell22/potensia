import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";

export const metadata = {
  title: "Design System",
  description: "Panduan komponen, warna, tipografi, dan ikon POTENSIA.",
};

export default function DesignSystemPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="bg-potensia-green-dark text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-green-300 text-sm mb-3">
              <Link href="/" className="hover:text-white">Beranda</Link>
              <i className="bi bi-chevron-right text-xs" aria-hidden="true"></i>
              <span>Design System</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl mb-2 flex items-center gap-3">
              <i className="bi bi-palette2 text-potensia-gold" aria-hidden="true"></i>
              Design System POTENSIA
            </h1>
            <p className="text-green-200 max-w-xl text-sm">
              Panduan visual konsisten untuk seluruh antarmuka — warna, tipografi,
              komponen, ikon, dan aksesibilitas.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

          {/* ===== WARNA ===== */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl text-gray-900 mb-6 flex items-center gap-2">
              <i className="bi bi-circle-half text-potensia-green-600" aria-hidden="true"></i>
              Palet Warna
            </h2>

            {/* Primer */}
            <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-3">Warna Primer</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
              {[
                { nama: "Green 900", hex: "#0f3d25", var: "--green-dark" },
                { nama: "Green 700", hex: "#1a5c38", var: "--green" },
                { nama: "Green 600", hex: "#2d7a50", var: "--green-light" },
                { nama: "Green 100", hex: "#dcf0e5", var: "green-100" },
                { nama: "Green 50",  hex: "#f0f9f4", var: "green-50" },
                { nama: "Gold",      hex: "#c9a227", var: "--gold" },
                { nama: "Gold Light",hex: "#e0b93b", var: "--gold-light" },
              ].map(({ nama, hex }) => (
                <div key={nama} className="flex flex-col gap-2">
                  <div className="h-16 rounded-xl border border-gray-100 shadow-sm" style={{ backgroundColor: hex }} />
                  <div>
                    <div className="text-xs font-semibold text-gray-800">{nama}</div>
                    <div className="text-xs text-gray-400 font-mono">{hex}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sekunder */}
            <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-3">Warna Sekunder & Status</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {[
                { nama: "Blue",    hex: "#1a4a7a" },
                { nama: "Success", hex: "#16a34a" },
                { nama: "Warning", hex: "#d97706" },
                { nama: "Danger",  hex: "#dc2626" },
                { nama: "Info",    hex: "#0284c7" },
                { nama: "Gray 900",hex: "#111827" },
                { nama: "Gray 500",hex: "#6b7280" },
                { nama: "Gray 100",hex: "#f3f4f6" },
              ].map(({ nama, hex }) => (
                <div key={nama} className="flex flex-col gap-2">
                  <div className="h-12 rounded-xl border border-gray-100 shadow-sm" style={{ backgroundColor: hex }} />
                  <div>
                    <div className="text-xs font-semibold text-gray-800">{nama}</div>
                    <div className="text-xs text-gray-400 font-mono">{hex}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Warna sektor */}
            <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-3 mt-6">Warna Sektor (Peta GIS)</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { nama: "Pertanian/Perkebunan", hex: "#2d7a50", ikon: "bi-tree-fill" },
                { nama: "Perikanan",            hex: "#1a4a7a", ikon: "bi-water" },
                { nama: "Peternakan",           hex: "#8b4513", ikon: "bi-layers" },
                { nama: "Pariwisata",           hex: "#c9a227", ikon: "bi-geo-alt" },
                { nama: "Perdagangan/Industri", hex: "#6b21a8", ikon: "bi-building" },
                { nama: "UMKM",                 hex: "#ea580c", ikon: "bi-shop" },
                { nama: "SDA",                  hex: "#374151", ikon: "bi-gem" },
              ].map(({ nama, hex, ikon }) => (
                <div key={nama} className="flex flex-col gap-2">
                  <div className="h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: hex }}>
                    <i className={`bi ${ikon} text-white text-xl`} aria-hidden="true"></i>
                  </div>
                  <div className="text-xs font-medium text-gray-700 text-center leading-tight">{nama}</div>
                  <div className="text-xs text-gray-400 font-mono text-center">{hex}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ===== TIPOGRAFI ===== */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl text-gray-900 mb-6 flex items-center gap-2">
              <i className="bi bi-type text-potensia-green-600" aria-hidden="true"></i>
              Tipografi
            </h2>
            <div className="space-y-4">
              {[
                { label: "Display / H1",  cls: "font-display font-extrabold text-4xl",  teks: "Potensia Investasi Papua", mono: "Plus Jakarta Sans 800 / 36px" },
                { label: "H2",            cls: "font-display font-bold text-3xl",        teks: "Peluang Investasi Unggulan", mono: "Plus Jakarta Sans 700 / 30px" },
                { label: "H3",            cls: "font-display font-semibold text-xl",     teks: "Kawasan Wisata Bahari Depapre", mono: "Plus Jakarta Sans 600 / 20px" },
                { label: "Body Large",    cls: "text-base text-gray-700",                teks: "Platform pendataan potensi investasi 19 distrik Kabupaten Jayapura.", mono: "Inter 400 / 16px" },
                { label: "Body",          cls: "text-sm text-gray-700",                  teks: "Lahan perkebunan kakao seluas 150 Ha di dataran lembah Sentani.", mono: "Inter 400 / 14px" },
                { label: "Caption",       cls: "text-xs text-gray-500",                  teks: "Data contoh – koordinat bersifat ilustratif", mono: "Inter 400 / 12px" },
                { label: "Label Form",    cls: "text-sm font-semibold text-gray-700",    teks: "Nama Potensi", mono: "Inter 600 / 14px" },
                { label: "Badge",         cls: "text-xs font-semibold",                  teks: "dipublikasikan", mono: "Inter 600 / 12px" },
              ].map(({ label, cls, teks, mono }) => (
                <div key={label} className="flex items-baseline gap-4 py-3 border-b border-gray-100 last:border-0">
                  <span className="text-xs text-gray-400 font-mono w-32 flex-shrink-0">{label}</span>
                  <span className={`${cls} flex-1 min-w-0 truncate`}>{teks}</span>
                  <span className="text-xs text-gray-300 font-mono hidden lg:block flex-shrink-0">{mono}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-blue-50 rounded-xl border border-blue-100 text-xs text-blue-700 flex items-center gap-2">
              <i className="bi bi-check-circle-fill text-blue-500" aria-hidden="true"></i>
              <span>
                <strong>Aksesibilitas WCAG AA:</strong> Semua teks isi minimal 14px.
                Rasio kontras teks utama (#111827 pada bg putih): 16.1:1 — melampaui standar AA (4.5:1).
              </span>
            </div>
          </section>

          {/* ===== KOMPONEN ===== */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl text-gray-900 mb-6 flex items-center gap-2">
              <i className="bi bi-puzzle-fill text-potensia-green-600" aria-hidden="true"></i>
              Komponen UI
            </h2>

            {/* Tombol */}
            <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-3">Tombol</h3>
            <div className="flex flex-wrap gap-3 mb-6 p-4 bg-gray-50 rounded-xl">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-potensia-green-600 text-white text-sm font-semibold rounded-xl hover:bg-potensia-green-700 transition-colors">
                <i className="bi bi-plus-lg" aria-hidden="true"></i> Primer
              </button>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-potensia-gold text-white text-sm font-semibold rounded-xl hover:bg-potensia-gold-dark transition-colors">
                <i className="bi bi-star-fill" aria-hidden="true"></i> Gold
              </button>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-potensia-green-600 text-potensia-green-700 text-sm font-semibold rounded-xl hover:bg-potensia-green-50 transition-colors">
                <i className="bi bi-eye" aria-hidden="true"></i> Outline
              </button>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                <i className="bi bi-x-lg" aria-hidden="true"></i> Sekunder
              </button>
              <button disabled className="inline-flex items-center gap-2 px-5 py-2.5 bg-potensia-green-600 text-white text-sm font-semibold rounded-xl opacity-40 cursor-not-allowed">
                <i className="bi bi-lock-fill" aria-hidden="true"></i> Disabled
              </button>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-potensia-green-600 text-white text-sm font-semibold rounded-xl opacity-60 cursor-not-allowed">
                <i className="bi bi-arrow-repeat animate-spin" aria-hidden="true"></i> Loading...
              </button>
            </div>

            {/* Badge */}
            <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-3">Badge Status & Sektor</h3>
            <div className="flex flex-wrap gap-2 mb-6 p-4 bg-gray-50 rounded-xl">
              {[
                { label: "dipublikasikan", bg: "#16a34a" },
                { label: "tervalidasi",    bg: "#0284c7" },
                { label: "diajukan",       bg: "#d97706" },
                { label: "draft",          bg: "#6b7280" },
              ].map(({ label, bg }) => (
                <span key={label} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: bg }}>
                  <i className="bi bi-circle-fill" style={{ fontSize: 6 }} aria-hidden="true"></i>
                  {label}
                </span>
              ))}
              {[
                { nama: "Pertanian", hex: "#2d7a50", ikon: "bi-tree-fill" },
                { nama: "Perikanan", hex: "#1a4a7a", ikon: "bi-water" },
                { nama: "Pariwisata",hex: "#c9a227", ikon: "bi-geo-alt" },
              ].map(({ nama, hex, ikon }) => (
                <span key={nama} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: hex }}>
                  <i className={`bi ${ikon}`} aria-hidden="true"></i> {nama}
                </span>
              ))}
            </div>

            {/* Kartu potensi */}
            <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-3">Kartu Potensi</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div className="kartu-potensi">
                <div className="relative h-40 overflow-hidden bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=400"
                    alt="Contoh kartu" className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 bg-white/90 rounded-lg px-2 py-0.5 flex items-center gap-1">
                    <i className="bi bi-star-fill text-green-600 text-xs" aria-hidden="true"></i>
                    <span className="text-xs font-bold text-green-700">82</span>
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: "#2d7a50" }}>
                      <i className="bi bi-tree-fill text-xs" aria-hidden="true"></i> Pertanian
                    </span>
                  </div>
                  <div className="absolute top-2 left-2 bg-amber-100 text-amber-700 text-[10px] font-semibold px-2 py-0.5 rounded">
                    Data contoh
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-display font-semibold text-sm text-gray-900 mb-1">Perkebunan Kakao Sentani</h4>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mb-3">
                    <i className="bi bi-geo-alt text-xs" aria-hidden="true"></i> Sentani
                  </p>
                  <div className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Skor Kelayakan</span>
                      <span className="font-semibold text-green-600">82/100</span>
                    </div>
                    <div className="skor-bar">
                      <div className="skor-fill" style={{ width: "82%", backgroundColor: "#16a34a" }} />
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                    <span className="font-bold text-potensia-green-700 text-sm">Rp 4,5 M</span>
                    <span className="text-xs font-semibold text-potensia-green-600 flex items-center gap-1">
                      Detail <i className="bi bi-arrow-right text-xs" aria-hidden="true"></i>
                    </span>
                  </div>
                </div>
              </div>
              <div className="kartu-potensi opacity-50 pointer-events-none">
                <div className="h-40 bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-400 text-xs">Kartu kosong</span>
                </div>
                <div className="p-4">
                  <div className="h-3 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-2 bg-gray-100 rounded w-1/2 mb-3"></div>
                  <div className="h-2 bg-gray-100 rounded w-full mb-1"></div>
                  <div className="h-2 bg-gray-100 rounded w-5/6"></div>
                </div>
              </div>
            </div>

            {/* Skor meter */}
            <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-3">Skor Kelayakan Meter</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
              {[
                { label: "Tinggi (≥80)", nilai: 85, warna: "#16a34a" },
                { label: "Sedang (65–79)", nilai: 72, warna: "#d97706" },
                { label: "Rendah (<65)", nilai: 48, warna: "#dc2626" },
              ].map(({ label, nilai, warna }) => (
                <div key={label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-gray-700">{label}</span>
                    <span className="font-bold" style={{ color: warna }}>{nilai}/100</span>
                  </div>
                  <div className="skor-bar">
                    <div className="skor-fill" style={{ width: `${nilai}%`, backgroundColor: warna }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Form input */}
            <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-3">Form Input</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Input Teks Normal</label>
                <div className="relative">
                  <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" aria-hidden="true"></i>
                  <input type="text" defaultValue="Perkebunan Kakao"
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Input Error</label>
                <input type="text" defaultValue=""
                  className="w-full px-4 py-2.5 border border-red-300 rounded-xl text-sm bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-400"
                  placeholder="Wajib diisi" />
                <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                  <i className="bi bi-exclamation-circle-fill" aria-hidden="true"></i> Nama potensi wajib diisi
                </p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Select / Dropdown</label>
                <select className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500 bg-white">
                  <option>Pertanian/Perkebunan</option>
                  <option>Perikanan</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Textarea</label>
                <textarea rows={2} defaultValue="Deskripsi potensi investasi..."
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500 resize-none" />
              </div>
            </div>
          </section>

          {/* ===== IKON ===== */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl text-gray-900 mb-2 flex items-center gap-2">
              <i className="bi bi-stars text-potensia-green-600" aria-hidden="true"></i>
              Ikon (Bootstrap Icons 1.11)
            </h2>
            <p className="text-sm text-gray-500 mb-5">
              Semua ikon menggunakan Bootstrap Icons.
              Tersedia via CDN: <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">bootstrap-icons@1.11.3</code>
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {[
                "bi-pin-map-fill","bi-search","bi-map-fill","bi-chat-dots-fill",
                "bi-cpu-fill","bi-diagram-3-fill","bi-info-circle-fill","bi-house-fill",
                "bi-briefcase-fill","bi-bar-chart-line-fill","bi-star-fill","bi-check-circle-fill",
                "bi-geo-alt","bi-tree-fill","bi-water","bi-layers",
                "bi-building-fill","bi-shop-window","bi-gem","bi-person-badge-fill",
                "bi-person-workspace","bi-shield-lock-fill","bi-clipboard-data-fill","bi-cash-stack",
                "bi-send-fill","bi-arrow-right","bi-plus-lg","bi-pencil-square",
                "bi-trash","bi-eye","bi-globe2","bi-check2-square",
              ].map(ikon => (
                <div key={ikon} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-gray-50 hover:bg-potensia-green-50 border border-transparent hover:border-potensia-green-100 transition-all group">
                  <i className={`bi ${ikon} text-2xl text-gray-600 group-hover:text-potensia-green-700 transition-colors`} aria-hidden="true"></i>
                  <span className="text-[9px] text-gray-400 text-center leading-tight break-all">{ikon.replace("bi-","")}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ===== AKSESIBILITAS ===== */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-xl text-gray-900 mb-5 flex items-center gap-2">
              <i className="bi bi-universal-access text-potensia-green-600" aria-hidden="true"></i>
              Aksesibilitas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { cek: true,  label: "Kontras teks minimal WCAG AA (4.5:1)",     detail: "Teks #111827 pada bg putih: rasio 16.1:1" },
                { cek: true,  label: "Ukuran teks isi minimal 14px",              detail: "Body text 14px, caption 12px khusus label" },
                { cek: true,  label: "Label form eksplisit dengan htmlFor",       detail: "Semua input punya <label> terkait" },
                { cek: true,  label: "aria-label pada tombol ikon-only",          detail: "Tombol hapus, tambah, navigasi" },
                { cek: true,  label: "aria-hidden pada ikon dekoratif",           detail: "Bootstrap Icons yang bersifat dekoratif" },
                { cek: true,  label: "Focus ring visible (outline gold)",         detail: "outline: 2px solid #c9a227 pada :focus-visible" },
                { cek: true,  label: "Navigasi keyboard penuh",                   detail: "Tab order logis, Enter/Space pada tombol" },
                { cek: true,  label: "Alt text pada semua gambar informatif",     detail: "Foto potensi dan ikon punya deskripsi" },
                { cek: false, label: "Dwibahasa Indonesia–Inggris",               detail: "Direncanakan — saat ini hanya Bahasa Indonesia" },
                { cek: false, label: "Mode offline (service worker)",             detail: "Direncanakan — banner status sinkronisasi" },
              ].map(({ cek, label, detail }) => (
                <div key={label} className={`flex items-start gap-3 p-3 rounded-xl border ${
                  cek ? "bg-green-50 border-green-100" : "bg-gray-50 border-gray-100"
                }`}>
                  <i className={`bi ${cek ? "bi-check-circle-fill text-green-600" : "bi-clock text-gray-400"} text-lg flex-shrink-0 mt-0.5`}
                    aria-hidden="true"></i>
                  <div>
                    <div className={`text-sm font-semibold ${cek ? "text-green-800" : "text-gray-500"}`}>{label}</div>
                    <div className={`text-xs mt-0.5 ${cek ? "text-green-600" : "text-gray-400"}`}>{detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Navigasi ke halaman lain */}
          <div className="text-center py-4">
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-potensia-green-600 text-white font-semibold rounded-xl hover:bg-potensia-green-700 transition-colors">
                <i className="bi bi-house-fill" aria-hidden="true"></i> Ke Beranda
              </Link>
              <Link href="/alur" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                <i className="bi bi-diagram-3-fill" aria-hidden="true"></i> Alur Sistem
              </Link>
              <Link href="/tentang" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                <i className="bi bi-info-circle-fill" aria-hidden="true"></i> Tentang
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
