"use client";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function PetaMiniInner({
  lat, lng, nama, warna,
}: { lat: number; lng: number; nama: string; warna: string }) {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={13}
      style={{ height: "100%", width: "100%", minHeight: "250px" }}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <CircleMarker
        center={[lat, lng]}
        radius={12}
        pathOptions={{ color: warna, fillColor: warna, fillOpacity: 0.8, weight: 2 }}
      >
        <Popup>{nama}</Popup>
      </CircleMarker>
    </MapContainer>
  );
}
