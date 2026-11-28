"use client";
import { useState, useMemo } from "react";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";
import { formatRupiah, type PotensiItem } from "@/lib/data/mock-data";

type Sektor = { id: number; nama: string; warna: string; ikon: string };

export default function PeluangClient({
  initialData,
  sektor,
  distrik,
}: {
  initialData: PotensiItem[];
  sektor: Sektor[];
  distrik: string[];
}) {
  const [cari, setCari] = useState("");
  const [filterSektor, setFilterSektor] = useState("");
  const [filterDistrik, setFilterDistrik] = useState("");
  const [sortBy, setSortBy] = useState("skor");
  const [bandingkan, setBandingkan] = useState<string[]>([]);

  const filtered = useMemo(() => {
    let data = [...initialData];
    if (cari) {
      const q = cari.toLowerCase();
      data = data.filter(p =>
        p.nama.toLowerCase().includes(q) ||
        p.distrik.toLowerCase().includes(q) ||
        p.sektor.toLowerCase().includes(q) ||
        p.ringkasan_ai.toLowerCase().includes(q)
      );
    }
    if (filterSektor) data = data.filter(p => p.sektor === filterSektor);
    if (filterDistrik) data = data.filter(p => p.distrik === filterDistrik);
    if (sortBy === "skor") data.sort((a, b) => b.skor_kelayakan - a.skor_kelayakan);
    else if (sortBy === "nilai_desc") data.sort((a, b) => b.estimasi_nilai_investasi - a.estimasi_nilai_investasi);
    else if (sortBy === "nilai_asc") data.sort((a, b) => a.estimasi_nilai_investasi - b.estimasi_nilai_investasi);
    else if (sortBy === "terbaru") data.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
    return data;
  }, [cari, filterSektor, filterDistrik, sortBy, initialData]);

  const toggleBandingkan = (id: string) => {
    setBandingkan(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="bg-potensia-green-dark text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-green-300 text-sm mb-3">
              <Link href="/" className="hover:text-white">Beranda</Link>
              <span>/</span>
              <span>Peluang Investasi</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl mb-2">Peluang Investasi</h1>
            <p className="text-green-200 max-w-xl">
              {initialData.length} potensi terdata dari 19 distrik Kabupaten Jayapura.
              Gunakan filter untuk menemukan peluang terbaik.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filter bar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6 flex flex-col sm:flex-row gap-3 flex-wrap">
            <div className="flex-1 min-w-[200px] relative">
              <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                placeholder="Cari potensi, distrik, sektor..."
                value={cari}
                onChange={e => setCari(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500"
                aria-label="Cari potensi investasi"
              />
            </div>
            <select
              value={filterSektor}
              onChange={e => setFilterSektor(e.target.value)}
              className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500 bg-white"
              aria-label="Filter sektor"
            >
              <option value="">Semua Sektor</option>
              {sektor.map(s => <option key={s.id} value={s.nama}>{s.nama}</option>)}
            </select>
            <select
              value={filterDistrik}
              onChange={e => setFilterDistrik(e.target.value)}
              className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500 bg-white"
              aria-label="Filter distrik"
            >
              <option value="">Semua Distrik</option>
              {distrik.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500 bg-white"
              aria-label="Urutan tampilan"
            >
              <option value="skor">Skor Tertinggi</option>
              <option value="nilai_desc">Nilai Terbesar</option>
              <option value="nilai_asc">Nilai Terkecil</option>
              <option value="terbaru">Terbaru</option>
            </select>
          </div>

          <div className="flex items-center justify-between mb-5">
            <span className="text-sm text-gray-500">
              Menampilkan <strong>{filtered.length}</strong> hasil
              {(filterSektor || filterDistrik || cari) && (
                <button
                  onClick={() => { setCari(""); setFilterSektor(""); setFilterDistrik(""); }}
                  className="ml-2 text-potensia-green-600 hover:underline font-medium"
                >
                  Reset filter
                </button>
              )}
            </span>
            {bandingkan.length > 0 && (
              <Link
                href={`/peluang/bandingkan?ids=${bandingkan.join(",")}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-potensia-gold text-white text-sm font-semibold rounded-xl hover:bg-potensia-gold-dark transition-colors shadow"
              >
                <i className="bi bi-arrow-left-right" /> Bandingkan {bandingkan.length} Peluang
              </Link>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <div className="text-5xl mb-3"><i className="bi bi-search" /></div>
              <p className="font-semibold">Tidak ada hasil yang sesuai.</p>
              <p className="text-sm mt-1">Coba ubah kata kunci atau filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <KartuPeluang
                  key={p.id}
                  potensi={p}
                  dipilihBandingkan={bandingkan.includes(p.id)}
                  onToggleBandingkan={() => toggleBandingkan(p.id)}
                  bandingkanPenuh={bandingkan.length >= 3 && !bandingkan.includes(p.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

function KartuPeluang({
  potensi: p,
  dipilihBandingkan,
  onToggleBandingkan,
  bandingkanPenuh,
}: {
  potensi: PotensiItem;
  dipilihBandingkan: boolean;
  onToggleBandingkan: () => void;
  bandingkanPenuh: boolean;
}) {
  const skorColor = p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626";

  return (
    <div className={`kartu-potensi ${dipilihBandingkan ? "ring-2 ring-potensia-gold" : ""}`}>
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img src={p.foto_utama} alt={p.nama} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
        <div className="absolute top-3 right-3 bg-white/95 rounded-lg px-2.5 py-1 flex items-center gap-1 shadow-sm">
          <svg className="w-3 h-3" fill={skorColor} viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-xs font-bold" style={{ color: skorColor }}>{p.skor_kelayakan}</span>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="badge-sektor text-white text-[11px] inline-flex items-center gap-1" style={{ backgroundColor: p.sektor_warna }}>
            <i className={`bi ${p.sektor_ikon}`} /> {p.sektor}
          </span>
        </div>
        {p.is_contoh && (
          <div className="absolute top-3 left-3 bg-amber-50 text-amber-700 text-[10px] font-semibold px-2 py-0.5 rounded border border-amber-200">
            Data contoh
          </div>
        )}
        <button
          onClick={onToggleBandingkan}
          disabled={bandingkanPenuh}
          title={dipilihBandingkan ? "Hapus dari perbandingan" : "Tambah ke perbandingan"}
          className={`absolute bottom-3 right-3 w-7 h-7 rounded-lg flex items-center justify-center transition-all shadow-sm
            ${dipilihBandingkan
              ? "bg-potensia-gold text-white"
              : bandingkanPenuh
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-white/90 text-gray-600 hover:bg-potensia-green-50 hover:text-potensia-green-700"
            }`}
        >
          {dipilihBandingkan ? <i className="bi bi-check-lg" /> : <i className="bi bi-plus-lg" />}
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-display font-semibold text-gray-900 text-sm leading-snug mb-1 line-clamp-2">{p.nama}</h3>
        <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
          <i className="bi bi-geo-alt-fill text-gray-400" />
          {p.kampung ? `${p.kampung}, ` : ""}{p.distrik}
        </p>
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-gray-500">Skor Kelayakan</span>
            <span className="font-semibold" style={{ color: skorColor }}>{p.skor_kelayakan}/100</span>
          </div>
          <div className="skor-bar">
            <div className="skor-fill" style={{ width: `${p.skor_kelayakan}%`, backgroundColor: skorColor }} />
          </div>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <div className="text-[11px] text-gray-400">Estimasi Nilai</div>
            <div className="font-bold text-potensia-green-700 text-sm">{formatRupiah(p.estimasi_nilai_investasi)}</div>
          </div>
          <Link href={`/peluang/${p.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-potensia-green-600 hover:text-potensia-green-800 transition-colors">
            Detail <i className="bi bi-chevron-right" />
          </Link>
        </div>
      </div>
    </div>
  );
}
