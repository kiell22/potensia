import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";
import { getPotensiList, getPotensiById } from "@/lib/data/potensi";
import { POTENSI_DATA, formatRupiah } from "@/lib/data/mock-data";
import { notFound } from "next/navigation";
import PetaMiniClient from "@/components/public/PetaMiniClient";

export async function generateStaticParams() {
  return POTENSI_DATA.map(p => ({ id: p.id }));
}

export default async function DetailPeluangPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = await getPotensiById(id);
  if (!p) notFound();

  const skorColor = p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626";
  const allPotensi = await getPotensiList();
  const related = allPotensi.filter(x => x.id !== p.id && x.sektor === p.sektor).slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Breadcrumb */}
        <div className="bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-potensia-green-600">Beranda</Link>
            <span>/</span>
            <Link href="/peluang" className="hover:text-potensia-green-600">Peluang Investasi</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium line-clamp-1">{p.nama}</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Kolom kiri */}
            <div className="lg:col-span-2 space-y-6">
              {/* Galeri foto */}
              <div className="rounded-2xl overflow-hidden bg-gray-100 relative">
                <img src={p.foto_utama} alt={p.nama} className="w-full h-72 sm:h-96 object-cover" />
                {p.is_contoh && (
                  <div className="absolute top-4 left-4 bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full border border-amber-300 flex items-center gap-1">
                    <i className="bi bi-exclamation-triangle-fill" /> Data contoh - bukan data resmi
                  </div>
                )}
              </div>
              {p.semua_foto.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {p.semua_foto.map((foto, i) => (
                    <img key={i} src={foto} alt={`Foto ${i + 1} - ${p.nama}`}
                      className="h-20 w-28 object-cover rounded-xl flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity ring-1 ring-gray-200" />
                  ))}
                </div>
              )}

              {/* Judul & badge */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="badge-sektor text-white inline-flex items-center gap-1" style={{ backgroundColor: p.sektor_warna }}>
                    <i className={`bi ${p.sektor_ikon}`} /> {p.sektor}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <i className="bi bi-geo-alt-fill text-gray-400" />
                    {p.kampung ? `${p.kampung}, ` : ""}{p.distrik}
                  </span>
                </div>
                <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 mb-3">{p.nama}</h1>
              </div>

              {/* Ringkasan AI */}
              <div className="bg-gradient-to-r from-potensia-green-50 to-green-50 border border-potensia-green-100 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 bg-potensia-green-600 rounded-lg flex items-center justify-center">
                    <i className="bi bi-robot text-white text-sm" />
                  </div>
                  <span className="text-xs font-bold text-potensia-green-700 uppercase tracking-wider">Ringkasan AI</span>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{p.ringkasan_ai}</p>
              </div>

              {/* Deskripsi */}
              <div>
                <h2 className="font-display font-semibold text-lg text-gray-900 mb-3">Deskripsi Potensi</h2>
                <p className="text-gray-700 leading-relaxed text-sm">{p.deskripsi}</p>
              </div>

              {/* Infrastruktur */}
              <div>
                <h2 className="font-display font-semibold text-lg text-gray-900 mb-3">Infrastruktur Tersedia</h2>
                <div className="flex flex-wrap gap-2">
                  {p.infrastruktur_list.map(inf => (
                    <span key={inf} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-800 text-xs font-medium rounded-lg border border-green-100">
                      <i className="bi bi-check-circle-fill text-green-600" /> {inf}
                    </span>
                  ))}
                </div>
              </div>

              {/* Peta */}
              {p.latitude && p.longitude && (
                <div>
                  <h2 className="font-display font-semibold text-lg text-gray-900 mb-3">Lokasi (Ilustratif)</h2>
                  <div className="rounded-2xl overflow-hidden border border-gray-200 h-64">
                    <PetaMiniClient lat={p.latitude} lng={p.longitude} nama={p.nama} warna={p.sektor_warna} />
                  </div>
                  <p className="text-xs text-amber-600 mt-2 flex items-center gap-1">
                    <i className="bi bi-exclamation-triangle-fill" /> Koordinat bersifat ilustratif untuk keperluan demo.
                  </p>
                </div>
              )}
            </div>

            {/* Kolom kanan */}
            <div className="space-y-5">
              {/* Skor kelayakan */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h3 className="font-display font-semibold text-gray-900 mb-4 text-sm flex items-center gap-2">
                  <span className="w-6 h-6 bg-potensia-gold/10 rounded-lg flex items-center justify-center">
                    <i className="bi bi-bar-chart-fill text-potensia-gold" />
                  </span>
                  Skor Kelayakan Investasi
                </h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl font-display font-extrabold" style={{ color: skorColor }}>{p.skor_kelayakan}</span>
                  <span className="text-sm text-gray-500">/ 100</span>
                </div>
                <div className="skor-bar mb-4">
                  <div className="skor-fill" style={{ width: `${p.skor_kelayakan}%`, backgroundColor: skorColor }} />
                </div>
                <div className="space-y-2.5">
                  {[
                    { label: "Infrastruktur", nilai: p.skor_rincian.infrastruktur, maks: 30, ikon: "bi-signpost-fill" },
                    { label: "Status Lahan", nilai: p.skor_rincian.status_lahan, maks: 25, ikon: "bi-file-earmark-text-fill" },
                    { label: "Nilai Investasi", nilai: p.skor_rincian.nilai_investasi, maks: 25, ikon: "bi-currency-dollar" },
                    { label: "Kelengkapan Data", nilai: p.skor_rincian.kelengkapan_data, maks: 20, ikon: "bi-clipboard-data-fill" },
                  ].map(({ label, nilai, maks, ikon }) => (
                    <div key={label}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-600 flex items-center gap-1"><i className={`bi ${ikon}`} /> {label}</span>
                        <span className="font-semibold text-gray-800">{nilai}/{maks}</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-potensia-green-500" style={{ width: `${(nilai / maks) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                  Formula: Infrastruktur (30%) + Status Lahan (25%) + Nilai Investasi (25%) + Kelengkapan Data (20%)
                </p>
              </div>

              {/* Detail data */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
                <h3 className="font-display font-semibold text-gray-900 text-sm">Informasi Potensi</h3>
                {[
                  { label: "Luas/Kapasitas", nilai: `${p.luas_kapasitas.toLocaleString("id-ID")} ${p.satuan}` },
                  { label: "Status Lahan", nilai: p.status_lahan },
                  { label: "Est. Nilai Investasi", nilai: formatRupiah(p.estimasi_nilai_investasi) },
                  { label: "Kontak", nilai: p.kontak },
                ].map(({ label, nilai }) => (
                  <div key={label} className="flex flex-col gap-0.5">
                    <span className="text-xs text-gray-400">{label}</span>
                    <span className="text-sm font-medium text-gray-900">{nilai}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="bg-potensia-green-600 rounded-2xl p-5 text-white">
                <h3 className="font-display font-semibold mb-2">Tertarik berinvestasi?</h3>
                <p className="text-green-100 text-xs mb-4">Tanya lebih lanjut ke chatbot AI kami atau hubungi DPMPTSP.</p>
                <Link href={`/chatbot?q=${encodeURIComponent(p.nama)}`}
                  className="block w-full text-center px-4 py-2.5 bg-white text-potensia-green-700 font-semibold rounded-xl text-sm hover:bg-green-50 transition-colors flex items-center justify-center gap-2">
                  <i className="bi bi-chat-dots-fill" /> Tanya Chatbot AI
                </Link>
              </div>

              <Link href={`/peluang/bandingkan?ids=${p.id}`}
                className="block w-full text-center px-4 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl text-sm hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                <i className="bi bi-arrow-left-right" /> Bandingkan dengan Lainnya
              </Link>
            </div>
          </div>

          {/* Potensi terkait */}
          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display font-bold text-xl text-gray-900 mb-5">Potensi Serupa</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {related.map(r => (
                  <Link key={r.id} href={`/peluang/${r.id}`} className="kartu-potensi group">
                    <div className="h-36 overflow-hidden bg-gray-100">
                      <img src={r.foto_utama} alt={r.nama} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                    </div>
                    <div className="p-4">
                      <span className="badge-sektor text-white text-[10px] mb-2 inline-flex items-center gap-1" style={{ backgroundColor: r.sektor_warna }}>
                        <i className={`bi ${r.sektor_ikon}`} /> {r.sektor}
                      </span>
                      <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 mb-1">{r.nama}</h3>
                      <p className="text-xs text-gray-500">{r.distrik}</p>
                      <p className="text-sm font-bold text-potensia-green-700 mt-2">{formatRupiah(r.estimasi_nilai_investasi)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
