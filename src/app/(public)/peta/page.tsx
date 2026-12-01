import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import PetaClient from "@/components/public/PetaClient";
import Link from "next/link";

export const metadata = {
  title: "Peta Persebaran Potensi",
  description: "Peta GIS interaktif persebaran potensi investasi 19 distrik Kabupaten Jayapura.",
};

export default function PetaPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Header */}
        <div className="bg-potensia-green-dark text-white py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-green-300 text-sm mb-3">
              <Link href="/" className="hover:text-white">Beranda</Link>
              <i className="bi bi-chevron-right text-xs" aria-hidden="true"></i>
              <span>Peta Potensi</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl mb-2 flex items-center gap-3">
              <i className="bi bi-map-fill text-potensia-gold" aria-hidden="true"></i>
              Peta Persebaran Potensi
            </h1>
            <p className="text-green-200 max-w-xl text-sm">
              Visualisasi GIS persebaran potensi investasi di 19 distrik Kabupaten Jayapura.
              Klik penanda untuk melihat ringkasan dan tautan ke detail.
            </p>
          </div>
        </div>

        {/* Peta interaktif */}
        <PetaClient />
      </main>
      <Footer />
    </>
  );
}
