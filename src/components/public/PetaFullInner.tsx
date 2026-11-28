"use client";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { type PotensiItem, formatRupiah } from "@/lib/data/mock-data";

export default function PetaFullInner({ data }: { data: PotensiItem[] }) {
  return (
    <MapContainer
      center={[-2.59, 140.52]}
      zoom={9}
      style={{ height: "100%", width: "100%" }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {data.map(p => (
        <CircleMarker
          key={p.id}
          center={[p.latitude, p.longitude]}
          radius={10}
          pathOptions={{ color: p.sektor_warna, fillColor: p.sektor_warna, fillOpacity: 0.85, weight: 2 }}
        >
          <Popup maxWidth={260}>
            <div style={{ padding: "4px" }}>
              <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>{p.nama}</div>
              <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 4 }}>📍 {p.distrik}</div>
              <div style={{ marginBottom: 4 }}>
                <span style={{ backgroundColor: p.sektor_warna, color: "#fff", fontSize: 10, padding: "2px 8px", borderRadius: 20 }}>
                  {p.sektor_ikon} {p.sektor}
                </span>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#1a5c38", marginBottom: 8 }}>
                {formatRupiah(p.estimasi_nilai_investasi)}
              </div>
              <a
                href={`/peluang/${p.id}`}
                style={{ display: "block", textAlign: "center", fontSize: 11, background: "#1a5c38", color: "#fff", padding: "6px 12px", borderRadius: 8, textDecoration: "none" }}
              >
                Lihat Detail →
              </a>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
