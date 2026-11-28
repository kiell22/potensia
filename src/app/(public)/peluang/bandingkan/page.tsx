"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";
import { POTENSI_DATA, formatRupiah } from "@/lib/data/mock-data";

function BandingkanContent() {
  const params = useSearchParams();
  const ids = (params.get("ids") ?? "").split(",").filter(Boolean).slice(0, 3);
  const items = ids.map(id => POTENSI_DATA.find(p => p.id === id)).filter(Boolean) as typeof POTENSI_DATA;

  const baris = [
    { label: "Sektor", render: (p: typeof POTENSI_DATA[0]) => <span className="badge-sektor text-white text-xs" style={{ backgroundColor: p.sektor_warna }}>{p.sektor_ikon} {p.sektor}</span> },
    { label: "Distrik", render: (p: typeof POTENSI_DATA[0]) => p.distrik },
    { label: "Luas/Kapasitas", render: (p: typeof POTENSI_DATA[0]) => `${p.luas_kapasitas.toLocaleString("id-ID")} ${p.satuan}` },
    { label: "Status Lahan", render: (p: typeof POTENSI_DATA[0]) => p.status_lahan },
    { label: "Est. Nilai Investasi", render: (p: typeof POTENSI_DATA[0]) => <span className="font-bold text-potensia-green-700">{formatRupiah(p.estimasi_nilai_investasi)}</span> },
    { label: "Skor Kelayakan", render: (p: typeof POTENSI_DATA[0]) => {
      const c = p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626";
      return <span className="font-bold text-lg" style={{ color: c }}>{p.skor_kelayakan}/100</span>;
    }},
    { label: "Infrastruktur", render: (p: typeof POTENSI_DATA[0]) => (
      <div className="flex flex-wrap gap-1">
        {p.infrastruktur_list.map(i => <span key={i} className="text-[10px] bg-green-50 text-green-700 px-1.5 py-0.5 rounded border border-green-100">{i}</span>)}
      </div>
    )},
    { label: "Kontak", render: (p: typeof POTENSI_DATA[0]) => <span className="text-xs text-gray-600">{p.kontak}</span> },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="bg-potensia-green-dark text-white py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-green-300 text-sm mb-3">
              <Link href="/peluang" className="hover:text-white">Peluang Investasi</Link>
              <span>/</span><span>Bandingkan</span>
            </div>
            <h1 className="font-display font-bold text-3xl">Bandingkan Peluang Investasi</h1>
            <p className="text-green-200 mt-1 text-sm">Pilih hingga 3 potensi dari halaman daftar untuk dibandingkan.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {items.length < 2 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">⚖️</div>
              <h2 className="font-display font-bold text-xl text-gray-800 mb-2">Pilih minimal 2 peluang untuk dibandingkan</h2>
              <p className="text-gray-500 mb-6">Kembali ke daftar dan centang tombol "+" pada kartu peluang.</p>
              <Link href="/peluang" className="inline-flex items-center gap-2 px-6 py-3 bg-potensia-green-600 text-white font-semibold rounded-xl hover:bg-potensia-green-700 transition-colors">
                ← Kembali ke Daftar
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider w-32">Aspek</th>
                    {items.map(p => (
                      <th key={p.id} className="p-4 text-center min-w-[200px]">
                        <div className="relative">
                          <img src={p.foto_utama} alt={p.nama} className="w-full h-32 object-cover rounded-xl mb-3" />
                          {p.is_contoh && <span className="absolute top-2 left-2 bg-amber-100 text-amber-700 text-[10px] font-semibold px-1.5 py-0.5 rounded">Data contoh</span>}
                        </div>
                        <Link href={`/peluang/${p.id}`} className="font-display font-semibold text-sm text-gray-900 hover:text-potensia-green-600 transition-colors line-clamp-2">
                          {p.nama}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {baris.map(({ label, render }) => (
                    <tr key={label} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</td>
                      {items.map(p => (
                        <td key={p.id} className="p-4 text-center text-sm text-gray-800">{render(p)}</td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="p-4"></td>
                    {items.map(p => (
                      <td key={p.id} className="p-4 text-center">
                        <Link href={`/peluang/${p.id}`} className="inline-block px-4 py-2 bg-potensia-green-600 text-white text-xs font-semibold rounded-lg hover:bg-potensia-green-700 transition-colors">
                          Lihat Detail
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>

              <div className="mt-6 text-center">
                <Link href="/peluang" className="text-sm text-potensia-green-600 hover:underline font-medium">
                  ← Kembali & pilih potensi lain
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function BandingkanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-gray-500">Memuat...</div></div>}>
      <BandingkanContent />
    </Suspense>
  );
}
