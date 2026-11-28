import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";
import { getPotensiList, SEKTOR } from "@/lib/data/potensi";
import { STATS, formatRupiah } from "@/lib/data/mock-data";

export default async function BerandaPage() {
  const allPotensi = await getPotensiList();
  const unggulan = allPotensi.slice(0, 6);

  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section className="min-h-screen flex items-center relative overflow-hidden pt-16" style={{ backgroundImage: "url('/assets/background.webp')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
          <div className="absolute inset-0 bg-potensia-green-dark/70" />
          <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-10 left-0 w-72 h-72 rounded-full bg-potensia-gold/10 blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 600 300" className="w-[600px] h-auto fill-white">
              <path d="M0,300 L150,80 L250,160 L350,40 L450,120 L550,20 L600,80 L600,300 Z" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 bg-white/10 text-green-200 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-white/20">
                  <span className="w-2 h-2 rounded-full bg-potensia-gold animate-pulse"></span>
                  Lomba Inovasi Teknologi 2026 · DPMPTSP Kab. Jayapura
                </div>
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-4">
                  POTENSIA
                </h1>
                <p className="text-potensia-gold font-semibold text-lg mb-3">
                  Satu Data · Satu Aplikasi · Sejuta Peluang Investasi
                </p>
                <p className="text-green-100 text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
                  Platform pendataan dan promosi potensi investasi 19 distrik
                  Kabupaten Jayapura berbasis AI. Dari kebun kakao di Sentani
                  hingga wisata bahari Depapre — semuanya satu pintu.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/peluang"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-potensia-gold text-white font-bold rounded-xl hover:bg-potensia-gold-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-sm"
                  >
                    Jelajahi Peluang Investasi
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <Link
                    href="/peta"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/30 backdrop-blur-sm text-sm"
                  >
                    <i className="bi bi-map-fill" />
                    Lihat Peta GIS
                  </Link>
                </div>
              </div>

              {/* Statistik hero */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { angka: `${STATS.total_potensi}+`, label: "Potensi Terdata", ikon: "bi-geo-alt-fill", warna: "from-green-500/20 to-green-600/10" },
                  { angka: formatRupiah(STATS.total_nilai), label: "Total Estimasi Nilai", ikon: "bi-currency-dollar", warna: "from-yellow-500/20 to-yellow-600/10" },
                  { angka: "19", label: "Distrik Tercakup", ikon: "bi-map-fill", warna: "from-blue-500/20 to-blue-600/10" },
                  { angka: "7", label: "Sektor Strategis", ikon: "bi-tree-fill", warna: "from-purple-500/20 to-purple-600/10" },
                ].map(({ angka, label, ikon, warna }) => (
                  <div key={label} className={`bg-gradient-to-br ${warna} backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-white`}>
                    <div className="text-3xl mb-2"><i className={`bi ${ikon}`} /></div>
                    <div className="font-display font-bold text-2xl">{angka}</div>
                    <div className="text-green-200 text-xs mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
            <svg viewBox="0 0 1440 80" className="w-full h-16 fill-white">
              <path d="M0,80 C360,20 1080,20 1440,80 L1440,80 L0,80 Z" />
            </svg>
          </div>
        </section>

        {/* SEKTOR */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-potensia-green-600 font-semibold text-sm uppercase tracking-wider">7 Sektor Strategis</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 mt-2">Ragam Peluang Investasi</h2>
              <p className="text-gray-500 mt-3 max-w-xl mx-auto">
                Dari pertanian hingga pariwisata, Kabupaten Jayapura menawarkan diversifikasi investasi di berbagai bidang.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
              {SEKTOR.map((s) => {
                const jumlah = allPotensi.filter(p => p.sektor === s.nama).length;
                return (
                  <Link
                    key={s.id}
                    href={`/peluang?sektor=${encodeURIComponent(s.nama)}`}
                    className="group flex flex-col items-center gap-2 p-4 rounded-2xl bg-gray-50 hover:bg-potensia-green-50 border border-transparent hover:border-potensia-green-200 transition-all"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-sm transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${s.warna}20` }}
                    >
                      <i className={`bi ${s.ikon}`} style={{ color: s.warna }} />
                    </div>
                    <span className="text-xs font-semibold text-gray-700 text-center leading-tight group-hover:text-potensia-green-700">
                      {s.nama}
                    </span>
                    <span className="text-xs text-gray-400">{jumlah} potensi</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* POTENSI UNGGULAN */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-potensia-green-600 font-semibold text-sm uppercase tracking-wider">Pilihan Redaksi</span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 mt-2">Potensi Unggulan</h2>
              </div>
              <Link href="/peluang" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-potensia-green-600 hover:text-potensia-green-800 transition-colors">
                Lihat semua
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {unggulan.map((p) => (
                <Link key={p.id} href={`/peluang/${p.id}`} className="kartu-potensi group">
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img src={p.foto_utama} alt={p.nama} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2.5 py-1 flex items-center gap-1.5 shadow-sm">
                      <svg className="w-3.5 h-3.5 text-potensia-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-xs font-bold text-gray-800">{p.skor_kelayakan}</span>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span className="badge-sektor text-white text-[11px] shadow inline-flex items-center gap-1" style={{ backgroundColor: p.sektor_warna }}>
                        <i className={`bi ${p.sektor_ikon}`} /> {p.sektor}
                      </span>
                    </div>
                    {p.is_contoh && (
                      <div className="absolute top-3 left-3 bg-amber-100 text-amber-700 text-[10px] font-semibold px-2 py-0.5 rounded">
                        Data contoh
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-semibold text-gray-900 text-base leading-snug mb-1 group-hover:text-potensia-green-700 transition-colors line-clamp-2">
                      {p.nama}
                    </h3>
                    <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                      <i className="bi bi-geo-alt-fill text-gray-400" />
                      {p.kampung ? `${p.kampung}, ` : ""}{p.distrik}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 mb-4">{p.ringkasan_ai}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div>
                        <div className="text-xs text-gray-400 mb-0.5">Estimasi Nilai</div>
                        <div className="font-bold text-potensia-green-700 text-sm">{formatRupiah(p.estimasi_nilai_investasi)}</div>
                      </div>
                      <div className="flex items-center gap-1 text-potensia-green-600 font-semibold text-xs">
                        Detail
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link href="/peluang" className="inline-flex items-center gap-2 px-8 py-3 bg-potensia-green-600 text-white font-semibold rounded-xl hover:bg-potensia-green-700 transition-all shadow-sm">
                Lihat Semua {allPotensi.length} Potensi
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* FITUR AI */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="inline-flex items-center gap-2 bg-potensia-green-50 text-potensia-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-potensia-green-100">
                <i className="bi bi-robot" /> Teknologi AI
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900">Didukung Kecerdasan Buatan</h2>
              <p className="text-gray-500 mt-3 max-w-xl mx-auto">
                Tiga fitur AI untuk mempercepat pendataan, meningkatkan kualitas data, dan membantu investor menemukan peluang terbaik.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  ikon: "bi-pencil-square",
                  judul: "Ringkasan Profil Otomatis",
                  deskripsi: "Petugas cukup isi catatan singkat — AI langsung menyusun profil potensi lengkap dan menyarankan sektor yang tepat.",
                  langkah: ["Input: catatan lapangan + foto", "Proses: analisis NLP + klasifikasi", "Hasil: ringkasan dan skor kelayakan"],
                  href: "/admin/potensi/tambah",
                  cta: "Coba di Form Pendataan",
                  warna: "text-potensia-green-700",
                  bg: "bg-potensia-green-50",
                  border: "border-potensia-green-100",
                },
                {
                  ikon: "bi-chat-dots-fill",
                  judul: "Chatbot Investor",
                  deskripsi: "Tanya tentang peluang investasi dalam bahasa natural. AI mencari dari database dan menampilkan kartu rekomendasi.",
                  langkah: ["Input: pertanyaan teks bebas", "Proses: query database + AI", "Hasil: kartu rekomendasi potensi"],
                  href: "/chatbot",
                  cta: "Buka Chatbot",
                  warna: "text-blue-700",
                  bg: "bg-blue-50",
                  border: "border-blue-100",
                },
                {
                  ikon: "bi-bar-chart-fill",
                  judul: "Skor Kelayakan Investasi",
                  deskripsi: "Setiap potensi mendapat skor 0-100 dari empat komponen: infrastruktur, status lahan, nilai investasi, dan kelengkapan data.",
                  langkah: ["Input: data lapangan lengkap", "Proses: formula tertimbang", "Hasil: skor + rincian per komponen"],
                  href: "/peluang",
                  cta: "Lihat Skor Potensi",
                  warna: "text-amber-700",
                  bg: "bg-amber-50",
                  border: "border-amber-100",
                },
              ].map(({ ikon, judul, deskripsi, langkah, href, cta, warna, bg, border }) => (
                <div key={judul} className={`${bg} border ${border} rounded-2xl p-6 flex flex-col`}>
                  <div className="text-4xl mb-4"><i className={`bi ${ikon}`} /></div>
                  <h3 className={`font-display font-bold text-xl mb-2 ${warna}`}>{judul}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">{deskripsi}</p>
                  <div className="space-y-2 mb-6 flex-1">
                    {langkah.map((l, i) => {
                      const labels = ["Input", "Proses", "Hasil"];
                      const colors = ["bg-gray-200 text-gray-700", "bg-blue-100 text-blue-700", "bg-green-100 text-green-700"];
                      return (
                        <div key={i} className="flex items-start gap-2 text-xs">
                          <span className={`${colors[i]} font-semibold px-2 py-0.5 rounded whitespace-nowrap mt-0.5`}>{labels[i]}</span>
                          <span className="text-gray-600 leading-relaxed">{l.replace(/^[^:]+:\s*/, "")}</span>
                        </div>
                      );
                    })}
                  </div>
                  <Link href={href} className={`inline-flex items-center gap-1.5 text-sm font-semibold ${warna} hover:opacity-80 transition-opacity`}>
                    {cta}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 hero-gradient relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" aria-hidden="true">
            <svg viewBox="0 0 1440 320" className="w-full h-full fill-white/20">
              <path d="M0,160L48,165.3C96,171,192,181,288,197.3C384,213,480,235,576,218.7C672,203,768,149,864,138.7C960,128,1056,160,1152,165.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L0,320Z" />
            </svg>
          </div>
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-4">
              Siap Berinvestasi di Tanah Papua?
            </h2>
            <p className="text-green-100 text-lg mb-8">
              Hubungi DPMPTSP Kabupaten Jayapura atau tanya langsung ke chatbot kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/chatbot" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-potensia-green-700 font-bold rounded-xl hover:bg-green-50 transition-all shadow-lg">
                <i className="bi bi-chat-dots-fill" /> Tanya Chatbot AI
              </Link>
              <Link href="/peluang" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-potensia-gold text-white font-bold rounded-xl hover:bg-potensia-gold-dark transition-all shadow-lg">
                <i className="bi bi-map-fill" /> Jelajahi Peta Potensi
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
