import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";

export default function AlurPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="bg-potensia-green-dark text-white py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-display font-bold text-3xl sm:text-4xl mb-2">Alur Sistem POTENSIA</h1>
            <p className="text-green-200">Diagram alur dari input data lapangan hingga investor menemukan peluang investasi.</p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Diagram SVG */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8 overflow-x-auto">
            <svg viewBox="0 0 900 520" className="w-full" style={{ minWidth: 600 }} aria-label="Diagram alur sistem POTENSIA">
              {/* Defs */}
              <defs>
                <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill="#64748b" />
                </marker>
                <marker id="arrow-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill="#1a5c38" />
                </marker>
                <marker id="arrow-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill="#1a4a7a" />
                </marker>
              </defs>

              {/* ===== JALUR PENDATA (atas) ===== */}
              <text x="20" y="30" fontSize="12" fontWeight="700" fill="#1a5c38">JALUR PENDATA LAPANGAN</text>

              {/* Kotak 1: Login */}
              <rect x="20" y="45" width="120" height="50" rx="10" fill="#dcf0e5" stroke="#1a5c38" strokeWidth="1.5" />
              <text x="80" y="67" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1a5c38">Login</text>
              <text x="80" y="82" textAnchor="middle" fontSize="10" fill="#374151">Pendata</text>

              {/* Arrow */}
              <line x1="140" y1="70" x2="175" y2="70" stroke="#1a5c38" strokeWidth="1.5" markerEnd="url(#arrow-green)" />

              {/* Kotak 2: Isi Form */}
              <rect x="175" y="45" width="130" height="50" rx="10" fill="#dcf0e5" stroke="#1a5c38" strokeWidth="1.5" />
              <text x="240" y="67" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1a5c38">Isi Form</text>
              <text x="240" y="82" textAnchor="middle" fontSize="10" fill="#374151">Data Lapangan</text>

              {/* Arrow */}
              <line x1="305" y1="70" x2="340" y2="70" stroke="#1a5c38" strokeWidth="1.5" markerEnd="url(#arrow-green)" />

              {/* Kotak 3: AI */}
              <rect x="340" y="45" width="130" height="50" rx="10" fill="#fef9c3" stroke="#c9a227" strokeWidth="1.5" />
              <text x="405" y="62" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400e">🤖 AI</text>
              <text x="405" y="77" textAnchor="middle" fontSize="10" fill="#374151">Ringkasan +</text>
              <text x="405" y="89" textAnchor="middle" fontSize="10" fill="#374151">Skor Kelayakan</text>

              {/* Arrow */}
              <line x1="470" y1="70" x2="505" y2="70" stroke="#1a5c38" strokeWidth="1.5" markerEnd="url(#arrow-green)" />

              {/* Kotak 4: Ajukan */}
              <rect x="505" y="45" width="120" height="50" rx="10" fill="#dcf0e5" stroke="#1a5c38" strokeWidth="1.5" />
              <text x="565" y="67" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1a5c38">Ajukan</text>
              <text x="565" y="82" textAnchor="middle" fontSize="10" fill="#374151">ke Admin</text>

              {/* ===== JALUR ADMIN (tengah) ===== */}
              <text x="20" y="160" fontSize="12" fontWeight="700" fill="#1a4a7a">JALUR ADMIN DPMPTSP</text>

              {/* Arrow dari Ajukan ke Tinjau */}
              <line x1="565" y1="95" x2="565" y2="175" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrow)" />

              {/* Kotak 5: Tinjau */}
              <rect x="505" y="175" width="120" height="50" rx="10" fill="#dbeafe" stroke="#1a4a7a" strokeWidth="1.5" />
              <text x="565" y="197" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1a4a7a">Tinjau</text>
              <text x="565" y="212" textAnchor="middle" fontSize="10" fill="#374151">Data Diajukan</text>

              {/* Arrow */}
              <line x1="505" y1="200" x2="470" y2="200" stroke="#1a4a7a" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

              {/* Kotak 6: Validasi */}
              <rect x="340" y="175" width="130" height="50" rx="10" fill="#dbeafe" stroke="#1a4a7a" strokeWidth="1.5" />
              <text x="405" y="197" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1a4a7a">Validasi</text>
              <text x="405" y="212" textAnchor="middle" fontSize="10" fill="#374151">Koreksi jika perlu</text>

              {/* Arrow */}
              <line x1="340" y1="200" x2="305" y2="200" stroke="#1a4a7a" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

              {/* Kotak 7: Publikasikan */}
              <rect x="175" y="175" width="130" height="50" rx="10" fill="#dbeafe" stroke="#1a4a7a" strokeWidth="1.5" />
              <text x="240" y="197" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1a4a7a">Publikasikan</text>
              <text x="240" y="212" textAnchor="middle" fontSize="10" fill="#374151">Status: Publik</text>

              {/* Arrow ke database */}
              <line x1="240" y1="225" x2="240" y2="270" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrow)" />

              {/* Database */}
              <ellipse cx="240" cy="285" rx="60" ry="18" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
              <rect x="180" y="285" width="120" height="30" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
              <ellipse cx="240" cy="315" rx="60" ry="18" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
              <text x="240" y="302" textAnchor="middle" fontSize="11" fontWeight="600" fill="#374151">Database</text>
              <text x="240" y="316" textAnchor="middle" fontSize="10" fill="#64748b">Supabase</text>

              {/* ===== JALUR INVESTOR (bawah) ===== */}
              <text x="20" y="380" fontSize="12" fontWeight="700" fill="#92400e">JALUR INVESTOR / PUBLIK</text>

              {/* Arrow dari DB ke halaman publik */}
              <line x1="240" y1="333" x2="240" y2="395" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrow)" />

              {/* Kotak 8: Beranda */}
              <rect x="175" y="395" width="130" height="50" rx="10" fill="#fef3c7" stroke="#c9a227" strokeWidth="1.5" />
              <text x="240" y="417" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400e">Beranda /</text>
              <text x="240" y="432" textAnchor="middle" fontSize="10" fill="#374151">Daftar Peluang</text>

              {/* Arrow */}
              <line x1="305" y1="420" x2="340" y2="420" stroke="#c9a227" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* Kotak 9: Peta */}
              <rect x="340" y="395" width="120" height="50" rx="10" fill="#fef3c7" stroke="#c9a227" strokeWidth="1.5" />
              <text x="400" y="417" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400e">Peta GIS</text>
              <text x="400" y="432" textAnchor="middle" fontSize="10" fill="#374151">Filter &amp; Cari</text>

              {/* Arrow */}
              <line x1="460" y1="420" x2="495" y2="420" stroke="#c9a227" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* Kotak 10: Detail */}
              <rect x="495" y="395" width="120" height="50" rx="10" fill="#fef3c7" stroke="#c9a227" strokeWidth="1.5" />
              <text x="555" y="417" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400e">Detail</text>
              <text x="555" y="432" textAnchor="middle" fontSize="10" fill="#374151">Potensi + Skor</text>

              {/* Arrow */}
              <line x1="615" y1="420" x2="650" y2="420" stroke="#c9a227" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* Kotak 11: Chatbot */}
              <rect x="650" y="395" width="120" height="50" rx="10" fill="#fef3c7" stroke="#c9a227" strokeWidth="1.5" />
              <text x="710" y="417" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400e">💬 Chatbot</text>
              <text x="710" y="432" textAnchor="middle" fontSize="10" fill="#374151">Tanya AI</text>

              {/* Garis pemisah jalur */}
              <line x1="20" y1="140" x2="880" y2="140" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="6,4" />
              <line x1="20" y1="360" x2="880" y2="360" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="6,4" />

              {/* Label status */}
              <rect x="625" y="45" width="110" height="50" rx="10" fill="#f0fdf4" stroke="#16a34a" strokeWidth="1.5" />
              <text x="680" y="67" textAnchor="middle" fontSize="11" fontWeight="600" fill="#16a34a">Status Alur</text>
              <text x="680" y="82" textAnchor="middle" fontSize="10" fill="#374151">draft→diajukan</text>
              <text x="680" y="94" textAnchor="middle" fontSize="10" fill="#374151">→validasi→publik</text>
            </svg>
          </div>

          {/* Penjelasan peran */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {[
              {
                warna: "bg-potensia-green-50 border-potensia-green-200",
                judul: "👷 Pendata Lapangan",
                langkah: ["Login ke sistem", "Isi form 2 langkah (Data Lapangan → Tinjau)", "AI menyusun ringkasan & skor otomatis", "Ajukan ke Admin untuk divalidasi"],
              },
              {
                warna: "bg-blue-50 border-blue-200",
                judul: "🛡️ Admin DPMPTSP",
                langkah: ["Terima notifikasi data diajukan", "Tinjau dan koreksi jika perlu", "Validasi data yang sudah benar", "Publikasikan ke halaman publik"],
              },
              {
                warna: "bg-amber-50 border-amber-200",
                judul: "💼 Investor / Publik",
                langkah: ["Akses tanpa login", "Cari di daftar atau peta GIS", "Lihat detail + skor kelayakan", "Tanya chatbot AI untuk rekomendasi"],
              },
            ].map(({ warna, judul, langkah }) => (
              <div key={judul} className={`${warna} border rounded-2xl p-5`}>
                <h3 className="font-display font-bold text-base mb-3">{judul}</h3>
                <ol className="space-y-2">
                  {langkah.map((l, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="w-5 h-5 rounded-full bg-white border flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                      {l}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          {/* Status alur */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-display font-bold text-lg mb-4">Status Alur Data</h2>
            <div className="flex flex-wrap items-center gap-3">
              {[
                { label: "Draft", desc: "Baru dibuat, belum diajukan", warna: "#6b7280" },
                { label: "Diajukan", desc: "Menunggu validasi admin", warna: "#d97706" },
                { label: "Tervalidasi", desc: "Sudah divalidasi, siap publikasi", warna: "#0284c7" },
                { label: "Dipublikasikan", desc: "Tampil di halaman publik", warna: "#16a34a" },
              ].map(({ label, desc, warna }, i, arr) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="flex flex-col items-center">
                    <span className="inline-block px-3 py-1 rounded-full text-white text-xs font-semibold" style={{ backgroundColor: warna }}>{label}</span>
                    <span className="text-xs text-gray-500 mt-1 text-center max-w-[100px]">{desc}</span>
                  </div>
                  {i < arr.length - 1 && <span className="text-gray-300 text-xl mb-4">→</span>}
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
