import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import ChatbotClient from "@/components/public/ChatbotClient";
import Link from "next/link";

export const metadata = {
  title: "Chatbot Investor AI",
  description: "Tanya tentang peluang investasi Kabupaten Jayapura dalam bahasa natural.",
};

export default function ChatbotPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="bg-potensia-green-dark text-white py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-green-300 text-sm mb-3">
              <Link href="/" className="hover:text-white">Beranda</Link>
              <i className="bi bi-chevron-right text-xs" aria-hidden="true"></i>
              <span>Chatbot Investor</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl mb-2 flex items-center gap-3">
              <i className="bi bi-chat-dots-fill text-potensia-gold" aria-hidden="true"></i>
              Chatbot Investor AI
            </h1>
            <p className="text-green-200 max-w-xl text-sm">
              Tanya dalam bahasa natural tentang peluang investasi di Kabupaten Jayapura.
              AI akan mencari dari database dan menampilkan rekomendasi potensi yang sesuai.
            </p>
          </div>
        </div>

        {/* Komponen AI — Input → Proses → Hasil */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Panel penjelasan fitur AI */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-6">
            <h2 className="font-semibold text-blue-800 text-sm mb-2 flex items-center gap-2">
              <i className="bi bi-cpu-fill text-blue-600" aria-hidden="true"></i>
              Cara Kerja Chatbot AI (Fitur AI #2)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {[
                { label: "Input",  warna: "bg-gray-100 text-gray-700",   ikon: "bi-keyboard",        teks: "Ketik pertanyaan bebas: sektor, distrik, kisaran nilai, atau kriteria lain." },
                { label: "Proses", warna: "bg-blue-100 text-blue-700",   ikon: "bi-gear-fill",       teks: "AI memfilter database mock, mencocokkan kata kunci, dan merangking berdasarkan relevansi + skor." },
                { label: "Hasil",  warna: "bg-green-100 text-green-700", ikon: "bi-card-checklist",  teks: "Kartu rekomendasi potensi dengan ringkasan AI, skor kelayakan, dan tautan detail." },
              ].map(({ label, warna, ikon, teks }) => (
                <div key={label} className="flex items-start gap-2">
                  <span className={`${warna} font-bold px-2 py-0.5 rounded whitespace-nowrap flex-shrink-0 mt-0.5`}>{label}</span>
                  <span className="text-gray-600 leading-relaxed"><i className={`bi ${ikon} mr-1`} aria-hidden="true"></i>{teks}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-blue-600 mt-2 flex items-center gap-1">
              <i className="bi bi-info-circle" aria-hidden="true"></i>
              Mode saat ini: <strong>Tersimulasi</strong> — respons berbasis data contoh. Atur <code>AI_MODE=live</code> dan <code>OPENAI_API_KEY</code> untuk mode sungguhan.
            </p>
          </div>

          <ChatbotClient />
        </div>
      </main>
      <Footer />
    </>
  );
}
