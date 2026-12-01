"use client";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { formatRupiah } from "@/lib/data/mock-data";
import type { PotensiItem } from "@/lib/data/mock-data";

interface Props {
  filterSektor: string;
  filterDistrik: string;
  potensiData: PotensiItem[];
}

export default function PetaMapInner({ filterSektor, filterDistrik, potensiData }: Props) {
  const data = potensiData.filter(p => {
    if (filterSektor  && p.sektor  !== filterSektor)  return false;
    if (filterDistrik && p.distrik !== filterDistrik) return false;
    return true;
  });

  return (
    <MapContainer
      center={[-2.6, 140.52]}
      zoom={9}
      style={{ height: "600px", width: "100%" }}
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {data.map(p => (
        <CircleMarker
          key={p.id}
          center={[p.latitude, p.longitude]}
          radius={10 + Math.min(p.skor_kelayakan / 20, 6)}
          pathOptions={{
            color: p.sektor_warna,
            fillColor: p.sektor_warna,
            fillOpacity: 0.75,
            weight: 2,
          }}
        >
          <Popup maxWidth={280} className="potensia-popup">
            <div className="text-sm font-sans" style={{ minWidth: 220 }}>
              {/* Foto kecil */}
              <div className="h-28 overflow-hidden rounded-t-lg -mx-3 -mt-3 mb-3 bg-gray-100">
                <img src={p.foto_utama} alt={p.nama} className="w-full h-full object-cover" />
              </div>

              {/* Badge sektor */}
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold text-white mb-1"
                style={{ backgroundColor: p.sektor_warna }}
              >
                {p.sektor}
              </span>

              <h3 className="font-bold text-gray-900 leading-snug mb-1">{p.nama}</h3>

              <p className="text-gray-500 text-xs mb-2">
                {p.kampung ? `${p.kampung}, ` : ""}{p.distrik}
              </p>

              {/* Skor + nilai */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-[10px] text-gray-400">Skor Kelayakan</div>
                  <div className="font-bold text-sm" style={{
                    color: p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626"
                  }}>
                    {p.skor_kelayakan}/100
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-gray-400">Estimasi Nilai</div>
                  <div className="font-bold text-sm text-potensia-green-700">{formatRupiah(p.estimasi_nilai_investasi)}</div>
                </div>
              </div>

              <a
                href={`/peluang/${p.id}`}
                className="block w-full text-center px-3 py-1.5 bg-potensia-green-600 text-white text-xs font-semibold rounded-lg hover:bg-potensia-green-700 transition-colors"
              >
                Lihat Detail
              </a>

              {p.is_contoh && (
                <p className="text-[10px] text-amber-600 text-center mt-1">Data contoh</p>
              )}
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
