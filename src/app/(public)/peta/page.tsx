"use client";
import { useState, useMemo } from "react";
import Navbar from "@/components/public/Navbar";
import PetaFullClient from "@/components/public/PetaFullClient";
import { POTENSI_DATA, SEKTOR, DISTRIK, formatRupiah } from "@/lib/data/mock-data";
import Link from "next/link";

export default function PetaPage() {
  const [filterSektor, setFilterSektor] = useState("");
  const [filterDistrik, setFilterDistrik] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let d = [...POTENSI_DATA];
    if (filterSektor) d = d.filter(p => p.sektor === filterSektor);
    if (filterDistrik) d = d.filter(p => p.distrik === filterDistrik);
    return d;
  }, [filterSektor, filterDistrik]);

  const selectedItem = selected ? POTENSI_DATA.find(p => p.id === selected) : null;

  return (
    <>
      <Navbar />
      <main className="pt-16 flex flex-col" style={{ height: "100dvh" }}>
        {/* Filter bar */}
        <div className="bg-potensia-green-dark text-white px-4 py-3 flex flex-wrap items-center gap-3 flex-shrink-0">
          <span className="font-display font-bold text-sm hidden sm:block">🗺️ Peta Persebaran Potensi</span>
          <select
            value={filterSektor}
            onChange={e => setFilterSektor(e.target.value)}
            className="px-3 py-1.5 rounded-lg text-sm bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-potensia-gold"
            aria-label="Filter sektor"
          >
            <option value="" className="text-gray-900">Semua Sektor</option>
            {SEKTOR.map(s => <option key={s.id} value={s.nama} className="text-gray-900">{s.ikon} {s.nama}</option>)}
          </select>
          <select
            value={filterDistrik}
            onChange={e => setFilterDistrik(e.target.value)}
            className="px-3 py-1.5 rounded-lg text-sm bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-potensia-gold"
            aria-label="Filter distrik"
          >
            <option value="" className="text-gray-900">Semua Distrik</option>
            {DISTRIK.map(d => <option key={d} value={d} className="text-gray-900">{d}</option>)}
          </select>
          <span className="text-green-300 text-xs ml-auto">{filtered.length} potensi ditampilkan</span>
        </div>

        {/* Peta + sidebar */}
        <div className="flex flex-1 overflow-hidden">
          <div className="flex-1 relative">
            <PetaFullClient data={filtered} />

            {/* Legenda */}
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-3 z-[1000] max-w-[200px]">
              <div className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Legenda Sektor</div>
              <div className="space-y-1.5">
                {SEKTOR.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setFilterSektor(filterSektor === s.nama ? "" : s.nama)}
                    className={`flex items-center gap-2 w-full text-left rounded-lg px-2 py-1 transition-colors text-xs ${filterSektor === s.nama ? "bg-gray-100 font-semibold" : "hover:bg-gray-50"}`}
                  >
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: s.warna }} />
                    <span className="text-gray-700">{s.ikon} {s.nama}</span>
                  </button>
                ))}
              </div>
              {(filterSektor || filterDistrik) && (
                <button
                  onClick={() => { setFilterSektor(""); setFilterDistrik(""); }}
                  className="mt-2 w-full text-xs text-potensia-green-600 hover:underline font-medium"
                >
                  Reset filter
                </button>
              )}
            </div>

            {/* Catatan koordinat */}
            <div className="absolute top-3 right-3 bg-amber-50 border border-amber-200 text-amber-700 text-[11px] px-2.5 py-1.5 rounded-lg z-[1000] shadow-sm">
              ⚠️ Koordinat bersifat ilustratif
            </div>
          </div>

          {/* Sidebar daftar – desktop */}
          <div className="hidden lg:flex flex-col w-72 bg-white border-l border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex-shrink-0">
              <h2 className="font-display font-semibold text-sm text-gray-900">Daftar Potensi</h2>
              <p className="text-xs text-gray-500 mt-0.5">{filtered.length} lokasi</p>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
              {filtered.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelected(selected === p.id ? null : p.id)}
                  className={`w-full text-left p-3 hover:bg-gray-50 transition-colors ${selected === p.id ? "bg-potensia-green-50 border-l-2 border-potensia-green-600" : ""}`}
                >
                  <div className="flex items-start gap-2">
                    <span className="w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0" style={{ backgroundColor: p.sektor_warna }} />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-gray-900 line-clamp-2 leading-snug">{p.nama}</div>
                      <div className="text-[11px] text-gray-500 mt-0.5">{p.distrik}</div>
                      <div className="text-[11px] font-semibold text-potensia-green-700 mt-0.5">{formatRupiah(p.estimasi_nilai_investasi)}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            {selectedItem && (
              <div className="p-4 border-t border-gray-100 bg-potensia-green-50 flex-shrink-0">
                <div className="text-xs font-bold text-gray-900 mb-1 line-clamp-2">{selectedItem.nama}</div>
                <div className="text-xs text-gray-600 mb-2">{selectedItem.ringkasan_ai.slice(0, 80)}…</div>
                <Link
                  href={`/peluang/${selectedItem.id}`}
                  className="block text-center text-xs bg-potensia-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-potensia-green-700 transition-colors"
                >
                  Lihat Detail →
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
