"use client";
import dynamic from "next/dynamic";

const MapInner = dynamic(() => import("./PetaMiniInner"), { ssr: false });

export default function PetaMiniClient({
  lat, lng, nama, warna,
}: { lat: number; lng: number; nama: string; warna: string }) {
  return <MapInner lat={lat} lng={lng} nama={nama} warna={warna} />;
}
