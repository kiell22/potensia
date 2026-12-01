"use client";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { SEKTOR, DISTRIK } from "@/lib/data/mock-data";
import type { PotensiItem } from "@/lib/data/mock-data";

const PetaMapInner = dynamic(() => import("./PetaMapInner"), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] bg-gray-100 flex items-center justify-center">
      <div className="text-center text-gray-500">
        <i className="bi bi-map text-5xl text-gray-300 block mb-3" aria-hidden="true"></i>
        <p className="text-sm">Memuat peta...</p>
      </div>
    </div>
  ),
});

export default function PetaClient() {
  const [filterSektor, setFilterSektor]   = useState("");
  const [filterDistrik, setFilterDistrik] = useState("");
  const [potensiData, setPotensiData]     = useState<PotensiItem[]>([]);

  useEffect(() => {
    fetch("/api/potensi?status=dipublikasikan")
      .then(r => r.json())
      .then(json => setPotensiData(json.data ?? []))
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Filter bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4 flex flex-wrap gap-3 items-center">
        <span className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
          <i className="bi bi-funnel-fill text-potensia-green-600" aria-hidden="true"></i>
          Filter Peta:
        </span>
        <select
          value={filterSektor}
          onChange={e => setFilterSektor(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500 bg-white"
          aria-label="Filter sektor"
        >
          <option value="">Semua Sektor</option>
          {SEKTOR.map(s => (
            <option key={s.id} value={s.nama}>{s.nama}</option>
          ))}
        </select>
        <select
          value={filterDistrik}
          onChange={e => setFilterDistrik(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500 bg-white"
          aria-label="Filter distrik"
        >
          <option value="">Semua Distrik</option>
          {DISTRIK.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        {(filterSektor || filterDistrik) && (
          <button
            onClick={() => { setFilterSektor(""); setFilterDistrik(""); }}
            className="text-sm text-potensia-green-600 hover:underline font-medium flex items-center gap-1"
          >
            <i className="bi bi-x-circle" aria-hidden="true"></i> Reset
          </button>
        )}

        {/* Legenda sektor */}
        <div className="ml-auto flex flex-wrap gap-2">
          {SEKTOR.map(s => (
            <button
              key={s.id}
              onClick={() => setFilterSektor(filterSektor === s.nama ? "" : s.nama)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all ${
                filterSektor === s.nama
                  ? "text-white border-transparent"
                  : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
              style={filterSektor === s.nama ? { backgroundColor: s.warna, borderColor: s.warna } : {}}
              aria-pressed={filterSektor === s.nama}
            >
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.warna }}></span>
              {s.nama}
            </button>
          ))}
        </div>
      </div>

      {/* Peta */}
      <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
        <PetaMapInner filterSektor={filterSektor} filterDistrik={filterDistrik} potensiData={potensiData} />
      </div>

      <p className="inline-flex items-center gap-1.5 text-xs text-amber-600 mt-3">
        <i className="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
        Koordinat bersifat ilustratif untuk keperluan demo prototipe.
      </p>
    </div>
  );
}
