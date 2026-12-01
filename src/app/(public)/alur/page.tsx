import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";

export const metadata = {
  title: "Alur Sistem",
  description: "Diagram alur sistem pendataan potensi investasi POTENSIA dari input data hingga publikasi.",
};

export default function AlurPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Header */}
        <div className="bg-potensia-green-dark text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-green-300 text-sm mb-3">
              <Link href="/" className="hover:text-white">Beranda</Link>
              <i className="bi bi-chevron-right text-xs" aria-hidden="true"></i>
              <span>Alur Sistem</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl mb-2 flex items-center gap-3">
              <i className="bi bi-diagram-3-fill text-potensia-gold" aria-hidden="true"></i>
              Alur Sistem POTENSIA
            </h1>
            <p className="text-green-200 max-w-xl text-sm">
              Diagram lengkap alur kerja sistem dari pendataan lapangan, validasi admin,
              hingga pemanfaatan data oleh investor — dua peran, satu platform.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          {/* ===== DIAGRAM SVG ALUR ===== */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-10 overflow-x-auto">
            <h2 className="font-display font-bold text-xl text-gray-900 mb-6 flex items-center gap-2">
              <i className="bi bi-diagram-2-fill text-potensia-green-600" aria-hidden="true"></i>
              Diagram Alur End-to-End
            </h2>
            <div className="min-w-[700px]">
              <AlurDiagram />
            </div>
          </div>

          {/* ===== DUA JALUR DETAIL ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            {/* Jalur Petugas */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="bg-potensia-green-600 px-5 py-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <i className="bi bi-person-workspace text-white text-lg" aria-hidden="true"></i>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base">Jalur Pendata Lapangan</h3>
                  <p className="text-green-100 text-xs">Petugas distrik / kampung</p>
                </div>
              </div>
              <div className="p-5">
                <AlurSteps steps={[
                  { no: 1, label: "Login sebagai Pendata", ikon: "bi-box-arrow-in-right", href: "/login",
                    desc: "Masuk menggunakan akun yang diberikan Admin DPMPTSP." },
                  { no: 2, label: "Buka Form Tambah Potensi", ikon: "bi-plus-circle", href: "/admin/potensi/tambah",
                    desc: "Isi Langkah 1: data lapangan — nama, sektor, distrik, koordinat, foto, infrastruktur." },
                  { no: 3, label: "AI Proses Otomatis", ikon: "bi-cpu-fill", href: "/admin/potensi/tambah",
                    desc: "AI menyusun ringkasan profil, menyarankan sektor, dan menghitung skor kelayakan." },
                  { no: 4, label: "Tinjau & Kirim", ikon: "bi-send-fill", href: "/admin/potensi/tambah",
                    desc: "Langkah 2: petugas meninjau ringkasan AI + skor, lalu kirim untuk divalidasi." },
                  { no: 5, label: "Pantau Status Data", ikon: "bi-clock-history", href: "/admin/potensi",
                    desc: "Pantau status data: draft → diajukan → tervalidasi → dipublikasikan." },
                ]} warna="#1a5c38" />
              </div>
            </div>

            {/* Jalur Admin */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 flex items-center gap-3" style={{ background: "#1a4a7a" }}>
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <i className="bi bi-person-badge-fill text-white text-lg" aria-hidden="true"></i>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base">Jalur Admin DPMPTSP</h3>
                  <p className="text-blue-100 text-xs">Administrator pusat data investasi</p>
                </div>
              </div>
              <div className="p-5">
                <AlurSteps steps={[
                  { no: 1, label: "Login sebagai Admin", ikon: "bi-shield-lock-fill", href: "/login",
                    desc: "Akses penuh ke semua fitur manajemen data dan pengguna." },
                  { no: 2, label: "Pantau Dashboard", ikon: "bi-speedometer2", href: "/admin",
                    desc: "Lihat statistik: total potensi, nilai investasi, sebaran sektor dan distrik." },
                  { no: 3, label: "Validasi Data Masuk", ikon: "bi-check2-square", href: "/admin/validasi",
                    desc: "Tinjau data yang diajukan pendata, tambahkan catatan, ubah status." },
                  { no: 4, label: "Publikasikan Potensi", ikon: "bi-globe2", href: "/admin/validasi",
                    desc: "Data tervalidasi dipublikasikan — langsung muncul di halaman publik dan peta." },
                  { no: 5, label: "Kelola Pengguna", ikon: "bi-people-fill", href: "/admin/users",
                    desc: "Tambah/nonaktifkan akun pendata sesuai penugasan lapangan." },
                ]} warna="#1a4a7a" />
              </div>
            </div>
          </div>

          {/* Jalur Investor */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-10">
            <div className="px-5 py-4 flex items-center gap-3" style={{ background: "#c9a227" }}>
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <i className="bi bi-briefcase-fill text-white text-lg" aria-hidden="true"></i>
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-base">Jalur Calon Investor (Publik)</h3>
                <p className="text-yellow-100 text-xs">Tanpa login — akses bebas 24 jam</p>
              </div>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {[
                  { no: 1, label: "Buka Beranda",           ikon: "bi-house-fill",        href: "/",             desc: "Lihat ringkasan potensi unggulan dan statistik investasi." },
                  { no: 2, label: "Jelajahi Peluang",        ikon: "bi-search",            href: "/peluang",      desc: "Filter berdasarkan sektor, distrik, nilai, atau kata kunci bebas." },
                  { no: 3, label: "Lihat Peta GIS",          ikon: "bi-map-fill",          href: "/peta",         desc: "Peta interaktif dengan penanda berwarna per sektor, popup ringkasan." },
                  { no: 4, label: "Bandingkan Peluang",      ikon: "bi-bar-chart-steps",   href: "/peluang/bandingkan", desc: "Bandingkan 2–3 potensi berdampingan secara visual." },
                  { no: 5, label: "Tanya Chatbot AI",        ikon: "bi-chat-dots-fill",    href: "/chatbot",      desc: "Tanya dalam bahasa natural, dapatkan kartu rekomendasi." },
                ].map(({ no, label, ikon, href, desc }) => (
                  <Link key={no} href={href}
                    className="group flex flex-col items-center text-center p-4 rounded-xl border border-gray-100 hover:border-amber-200 hover:bg-amber-50 transition-all">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 group-hover:bg-amber-100 flex items-center justify-center mb-2 transition-colors">
                      <i className={`bi ${ikon} text-potensia-gold text-lg`} aria-hidden="true"></i>
                    </div>
                    <span className="font-semibold text-xs text-gray-800 mb-1">{no}. {label}</span>
                    <span className="text-xs text-gray-500 leading-relaxed">{desc}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Fitur AI */}
          <div className="bg-gradient-to-r from-potensia-green-50 to-blue-50 rounded-2xl border border-potensia-green-100 p-6">
            <h2 className="font-display font-bold text-xl text-gray-900 mb-5 flex items-center gap-2">
              <i className="bi bi-cpu-fill text-potensia-green-600" aria-hidden="true"></i>
              Alur Tiga Fitur AI
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  no: "AI-1", judul: "Ringkasan & Klasifikasi",
                  warna: "#1a5c38", bg: "bg-green-50", border: "border-green-100",
                  alur: [
                    { tipe: "Input",  teks: "Catatan lapangan petugas + foto potensi" },
                    { tipe: "Proses", teks: "NLP klasifikasi sektor + pembuatan ringkasan profil" },
                    { tipe: "Hasil",  teks: "Ringkasan 2–3 kalimat + saran sektor investasi" },
                  ],
                  href: "/admin/potensi/tambah",
                },
                {
                  no: "AI-2", judul: "Chatbot Investor",
                  warna: "#1a4a7a", bg: "bg-blue-50", border: "border-blue-100",
                  alur: [
                    { tipe: "Input",  teks: "Pertanyaan bebas investor (sektor, distrik, nilai)" },
                    { tipe: "Proses", teks: "Query database + filter + ranking relevansi + skor" },
                    { tipe: "Hasil",  teks: "Kartu rekomendasi potensi dengan ringkasan & tautan" },
                  ],
                  href: "/chatbot",
                },
                {
                  no: "AI-3", judul: "Skor Kelayakan",
                  warna: "#b45309", bg: "bg-amber-50", border: "border-amber-100",
                  alur: [
                    { tipe: "Input",  teks: "Data lapangan: infrastruktur, lahan, nilai, kelengkapan" },
                    { tipe: "Proses", teks: "Formula tertimbang: Infra(30)+Lahan(25)+Nilai(25)+Data(20)" },
                    { tipe: "Hasil",  teks: "Skor 0–100 + rincian per komponen yang transparan" },
                  ],
                  href: "/peluang",
                },
              ].map(({ no, judul, warna, bg, border, alur, href }) => (
                <div key={no} className={`${bg} border ${border} rounded-xl p-4`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-bold text-xs px-2 py-0.5 rounded text-white" style={{ background: warna }}>{no}</span>
                    <span className="font-semibold text-sm" style={{ color: warna }}>{judul}</span>
                  </div>
                  <div className="space-y-2">
                    {alur.map(({ tipe, teks }) => {
                      const colors: Record<string, string> = {
                        Input: "bg-gray-200 text-gray-700",
                        Proses: "bg-blue-100 text-blue-700",
                        Hasil: "bg-green-100 text-green-700",
                      };
                      return (
                        <div key={tipe} className="flex items-start gap-2 text-xs">
                          <span className={`${colors[tipe]} font-semibold px-1.5 py-0.5 rounded whitespace-nowrap flex-shrink-0`}>{tipe}</span>
                          <span className="text-gray-600 leading-relaxed">{teks}</span>
                        </div>
                      );
                    })}
                  </div>
                  <Link href={href}
                    className="inline-flex items-center gap-1 mt-3 text-xs font-semibold hover:underline"
                    style={{ color: warna }}>
                    Coba fitur ini <i className="bi bi-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function AlurSteps({ steps, warna }: {
  steps: { no: number; label: string; ikon: string; href: string; desc: string }[];
  warna: string;
}) {
  return (
    <div className="space-y-3">
      {steps.map(({ no, label, ikon, href, desc }) => (
        <Link key={no} href={href} className="flex items-start gap-3 group no-underline">
          <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
            style={{ background: warna }}>
            {no}
          </div>
          <div className="flex-1 pb-3 border-b border-gray-100 last:border-0">
            <div className="flex items-center gap-2 mb-0.5">
              <i className={`bi ${ikon} text-sm`} style={{ color: warna }} aria-hidden="true"></i>
              <span className="font-semibold text-sm text-gray-900 group-hover:underline">{label}</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed mb-0">{desc}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

function AlurDiagram() {
  return (
    <svg viewBox="0 0 760 340" className="w-full h-auto" role="img"
      aria-label="Diagram alur sistem POTENSIA: Pendata input data, Admin validasi, Investor cari peluang">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
        </marker>
        <marker id="arrow-green" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#1a5c38" />
        </marker>
        <marker id="arrow-gold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#c9a227" />
        </marker>
      </defs>

      {/* ---- Jalur Pendata (atas) ---- */}
      <text x="10" y="22" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="700" fill="#1a5c38">PENDATA LAPANGAN</text>

      {/* Login */}
      <rect x="10" y="30" width="110" height="44" rx="8" fill="#f0f9f4" stroke="#1a5c38" strokeWidth="1.5"/>
      <text x="65" y="49" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1a5c38">Login</text>
      <text x="65" y="63" textAnchor="middle" fontSize="9" fill="#6b7280">Akun Pendata</text>

      {/* Form 2 langkah */}
      <rect x="145" y="30" width="130" height="44" rx="8" fill="#f0f9f4" stroke="#1a5c38" strokeWidth="1.5"/>
      <text x="210" y="46" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1a5c38">Form 2 Langkah</text>
      <text x="210" y="59" textAnchor="middle" fontSize="9" fill="#6b7280">Data lapangan + foto</text>
      <text x="210" y="70" textAnchor="middle" fontSize="9" fill="#6b7280">koordinat GPS</text>

      {/* AI Proses */}
      <rect x="300" y="30" width="120" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="4,2"/>
      <text x="360" y="46" textAnchor="middle" fontSize="10" fontWeight="600" fill="#16a34a">AI Proses</text>
      <text x="360" y="59" textAnchor="middle" fontSize="9" fill="#6b7280">Ringkasan profil</text>
      <text x="360" y="70" textAnchor="middle" fontSize="9" fill="#6b7280">+ Skor kelayakan</text>

      {/* Kirim */}
      <rect x="445" y="30" width="100" height="44" rx="8" fill="#f0f9f4" stroke="#1a5c38" strokeWidth="1.5"/>
      <text x="495" y="49" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1a5c38">Kirim</text>
      <text x="495" y="63" textAnchor="middle" fontSize="9" fill="#6b7280">Status: diajukan</text>

      {/* Panah pendata */}
      <line x1="120" y1="52" x2="142" y2="52" stroke="#1a5c38" strokeWidth="1.5" markerEnd="url(#arrow-green)"/>
      <line x1="275" y1="52" x2="297" y2="52" stroke="#1a5c38" strokeWidth="1.5" markerEnd="url(#arrow-green)"/>
      <line x1="420" y1="52" x2="442" y2="52" stroke="#1a5c38" strokeWidth="1.5" markerEnd="url(#arrow-green)"/>

      {/* ---- Jalur Admin (tengah) ---- */}
      <text x="10" y="118" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="700" fill="#1a4a7a">ADMIN DPMPTSP</text>

      {/* Dashboard */}
      <rect x="10" y="126" width="110" height="44" rx="8" fill="#eff6ff" stroke="#1a4a7a" strokeWidth="1.5"/>
      <text x="65" y="145" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1a4a7a">Dashboard</text>
      <text x="65" y="159" textAnchor="middle" fontSize="9" fill="#6b7280">Statistik + grafik</text>

      {/* Validasi */}
      <rect x="145" y="126" width="130" height="44" rx="8" fill="#eff6ff" stroke="#1a4a7a" strokeWidth="1.5"/>
      <text x="210" y="142" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1a4a7a">Validasi Data</text>
      <text x="210" y="156" textAnchor="middle" fontSize="9" fill="#6b7280">Tinjau ringkasan AI</text>
      <text x="210" y="167" textAnchor="middle" fontSize="9" fill="#6b7280">+ catatan validator</text>

      {/* Publikasi */}
      <rect x="300" y="126" width="120" height="44" rx="8" fill="#eff6ff" stroke="#1a4a7a" strokeWidth="1.5"/>
      <text x="360" y="145" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1a4a7a">Publikasikan</text>
      <text x="360" y="159" textAnchor="middle" fontSize="9" fill="#6b7280">Status: dipublikasikan</text>

      {/* Kelola user */}
      <rect x="445" y="126" width="100" height="44" rx="8" fill="#eff6ff" stroke="#1a4a7a" strokeWidth="1.5"/>
      <text x="495" y="145" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1a4a7a">Kelola User</text>
      <text x="495" y="159" textAnchor="middle" fontSize="9" fill="#6b7280">Pendata + Admin</text>

      {/* Panah admin */}
      <line x1="120" y1="148" x2="142" y2="148" stroke="#1a4a7a" strokeWidth="1.5" markerEnd="url(#arrow)"/>
      <line x1="275" y1="148" x2="297" y2="148" stroke="#1a4a7a" strokeWidth="1.5" markerEnd="url(#arrow)"/>
      <line x1="420" y1="148" x2="442" y2="148" stroke="#1a4a7a" strokeWidth="1.5" markerEnd="url(#arrow)"/>

      {/* ---- Database sentral ---- */}
      <ellipse cx="620" cy="148" rx="90" ry="30" fill="#f0f9f4" stroke="#1a5c38" strokeWidth="2"/>
      <ellipse cx="620" cy="140" rx="90" ry="30" fill="#dcfce7" stroke="#1a5c38" strokeWidth="2"/>
      <text x="620" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1a5c38">DATABASE</text>
      <text x="620" y="150" textAnchor="middle" fontSize="9" fill="#6b7280">Supabase PostgreSQL</text>
      <text x="620" y="162" textAnchor="middle" fontSize="9" fill="#6b7280">25+ Potensi · 7 Sektor</text>

      {/* Panah ke database */}
      <line x1="548" y1="52" x2="600" y2="120" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,2" markerEnd="url(#arrow)"/>
      <line x1="548" y1="148" x2="527" y2="148" stroke="#1a4a7a" strokeWidth="1.5" markerEnd="url(#arrow)"/>
      <line x1="548" y1="148" x2="600" y2="148" stroke="#1a4a7a" strokeWidth="2" markerEnd="url(#arrow)"/>

      {/* ---- Jalur Investor (bawah) ---- */}
      <text x="10" y="218" fontFamily="Plus Jakarta Sans" fontSize="11" fontWeight="700" fill="#b45309">CALON INVESTOR (PUBLIK)</text>

      {/* Beranda */}
      <rect x="10" y="226" width="100" height="44" rx="8" fill="#fffbeb" stroke="#c9a227" strokeWidth="1.5"/>
      <text x="60" y="245" textAnchor="middle" fontSize="10" fontWeight="600" fill="#b45309">Beranda</text>
      <text x="60" y="259" textAnchor="middle" fontSize="9" fill="#6b7280">Statistik umum</text>

      {/* Daftar peluang */}
      <rect x="130" y="226" width="110" height="44" rx="8" fill="#fffbeb" stroke="#c9a227" strokeWidth="1.5"/>
      <text x="185" y="245" textAnchor="middle" fontSize="10" fontWeight="600" fill="#b45309">Daftar Peluang</text>
      <text x="185" y="259" textAnchor="middle" fontSize="9" fill="#6b7280">Filter + pencarian</text>

      {/* Peta GIS */}
      <rect x="260" y="226" width="100" height="44" rx="8" fill="#fffbeb" stroke="#c9a227" strokeWidth="1.5"/>
      <text x="310" y="245" textAnchor="middle" fontSize="10" fontWeight="600" fill="#b45309">Peta GIS</text>
      <text x="310" y="259" textAnchor="middle" fontSize="9" fill="#6b7280">Leaflet · OSM</text>

      {/* Detail + bandingkan */}
      <rect x="380" y="226" width="120" height="44" rx="8" fill="#fffbeb" stroke="#c9a227" strokeWidth="1.5"/>
      <text x="440" y="245" textAnchor="middle" fontSize="10" fontWeight="600" fill="#b45309">Detail & Bandingkan</text>
      <text x="440" y="259" textAnchor="middle" fontSize="9" fill="#6b7280">Skor · foto · lokasi</text>

      {/* Chatbot */}
      <rect x="520" y="226" width="110" height="44" rx="8" fill="#fffbeb" stroke="#c9a227" strokeWidth="1.5"/>
      <text x="575" y="245" textAnchor="middle" fontSize="10" fontWeight="600" fill="#b45309">Chatbot AI</text>
      <text x="575" y="259" textAnchor="middle" fontSize="9" fill="#6b7280">Rekomendasi otomatis</text>

      {/* Panah investor */}
      <line x1="110" y1="248" x2="127" y2="248" stroke="#c9a227" strokeWidth="1.5" markerEnd="url(#arrow-gold)"/>
      <line x1="240" y1="248" x2="257" y2="248" stroke="#c9a227" strokeWidth="1.5" markerEnd="url(#arrow-gold)"/>
      <line x1="360" y1="248" x2="377" y2="248" stroke="#c9a227" strokeWidth="1.5" markerEnd="url(#arrow-gold)"/>
      <line x1="500" y1="248" x2="517" y2="248" stroke="#c9a227" strokeWidth="1.5" markerEnd="url(#arrow-gold)"/>

      {/* Panah dari database ke investor */}
      <line x1="620" y1="172" x2="620" y2="295" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,2"/>
      <line x1="620" y1="295" x2="633" y2="295" stroke="#64748b" strokeWidth="1.5"/>
      <line x1="575" y1="295" x2="575" y2="273" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow)"/>

      {/* Legend */}
      <rect x="10" y="310" width="740" height="26" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1"/>
      <circle cx="30" cy="323" r="5" fill="#1a5c38"/>
      <text x="40" y="327" fontSize="9" fill="#6b7280">Alur Pendata</text>
      <circle cx="120" cy="323" r="5" fill="#1a4a7a"/>
      <text x="130" y="327" fontSize="9" fill="#6b7280">Alur Admin</text>
      <circle cx="210" cy="323" r="5" fill="#c9a227"/>
      <text x="220" y="327" fontSize="9" fill="#6b7280">Alur Investor</text>
      <rect x="300" y="318" width="20" height="4" rx="2" fill="#16a34a" opacity="0.5"/>
      <text x="325" y="327" fontSize="9" fill="#6b7280">AI (Tersimulasi)</text>
      <line x1="400" y1="323" x2="420" y2="323" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,2"/>
      <text x="425" y="327" fontSize="9" fill="#6b7280">Data flow ke/dari DB</text>
    </svg>
  );
}
