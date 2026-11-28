"use client";
import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Link from "next/link";
import { POTENSI_DATA, SEKTOR, formatRupiah, type PotensiItem } from "@/lib/data/mock-data";

interface Pesan {
  peran: "user" | "ai";
  teks: string;
  rekomendasi?: PotensiItem[];
  loading?: boolean;
}

function cariPotensi(query: string): PotensiItem[] {
  const q = query.toLowerCase();
  const sektorMap: Record<string, string> = {
    perkebunan: "Pertanian/Perkebunan", pertanian: "Pertanian/Perkebunan",
    kakao: "Pertanian/Perkebunan", kopi: "Pertanian/Perkebunan", sawit: "Pertanian/Perkebunan",
    ikan: "Perikanan", perikanan: "Perikanan", udang: "Perikanan", tambak: "Perikanan",
    sapi: "Peternakan", peternakan: "Peternakan", ternak: "Peternakan",
    wisata: "Pariwisata", pariwisata: "Pariwisata", pantai: "Pariwisata", hotel: "Pariwisata",
    industri: "Perdagangan/Industri", perdagangan: "Perdagangan/Industri", pasar: "Perdagangan/Industri",
    umkm: "UMKM", kerajinan: "UMKM", kuliner: "UMKM",
    tambang: "SDA", sda: "SDA", pasir: "SDA", mineral: "SDA",
  };

  let hasil = [...POTENSI_DATA];

  // Filter sektor dari kata kunci
  for (const [kata, sektor] of Object.entries(sektorMap)) {
    if (q.includes(kata)) {
      hasil = hasil.filter(p => p.sektor === sektor);
      break;
    }
  }

  // Filter distrik
  const distrikDitemukan = ["airu","demta","depapre","ebungfauw","gresi selatan","kaureh","kemtuk","kemtuk gresi",
    "namblong","nimboran","nimbokrang","ravenirara","sentani","sentani barat","sentani timur",
    "unurum guay","waibu","yapsi","yokari"].find(d => q.includes(d));
  if (distrikDitemukan) {
    hasil = hasil.filter(p => p.distrik.toLowerCase().includes(distrikDitemukan));
  }

  // Filter anggaran
  const miliarMatch = q.match(/(\d+(?:[.,]\d+)?)\s*miliar/);
  if (miliarMatch) {
    const batas = parseFloat(miliarMatch[1].replace(",", ".")) * 1_000_000_000;
    hasil = hasil.filter(p => p.estimasi_nilai_investasi <= batas);
  }

  // Urutkan skor tertinggi
  return hasil.sort((a, b) => b.skor_kelayakan - a.skor_kelayakan).slice(0, 3);
}

function buatRespons(query: string, rekomendasi: PotensiItem[]): string {
  if (rekomendasi.length === 0) {
    return "Maaf, saya tidak menemukan potensi investasi yang sesuai dengan kriteria Anda di database saat ini. Coba ubah kata kunci, misalnya sebutkan sektor (pertanian, perikanan, pariwisata) atau distrik yang Anda minati.";
  }
  const nama = rekomendasi.map(p => `**${p.nama}** (${p.distrik}, skor ${p.skor_kelayakan})`).join(", ");
  return `Saya menemukan ${rekomendasi.length} peluang investasi yang relevan: ${nama}. Berikut kartu ringkasannya — klik "Lihat Detail" untuk informasi lengkap termasuk skor kelayakan, infrastruktur, dan kontak.`;
}

const CONTOH_PERTANYAAN = [
  "Peluang perkebunan di Waibu di bawah Rp 3 miliar",
  "Investasi pariwisata di Depapre",
  "Potensi perikanan terbaik",
  "UMKM kerajinan di Sentani",
  "Peternakan sapi di Nimboran",
];

function ChatbotContent() {
  const params = useSearchParams();
  const initialQ = params.get("q") ?? "";
  const [pesan, setPesan] = useState<Pesan[]>([
    { peran: "ai", teks: "Halo! Saya asisten AI POTENSIA. Tanyakan peluang investasi di Kabupaten Jayapura — sebutkan sektor, distrik, atau anggaran yang Anda inginkan." },
  ]);
  const [input, setInput] = useState(initialQ);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [pesan]);

  useEffect(() => {
    if (initialQ) kirim(initialQ);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function kirim(teks?: string) {
    const q = (teks ?? input).trim();
    if (!q || loading) return;
    setInput("");
    setLoading(true);
    setPesan(prev => [...prev, { peran: "user", teks: q }, { peran: "ai", teks: "", loading: true }]);

    await new Promise(r => setTimeout(r, 900));

    const rekomendasi = cariPotensi(q);
    const respons = buatRespons(q, rekomendasi);

    setPesan(prev => {
      const baru = [...prev];
      baru[baru.length - 1] = { peran: "ai", teks: respons, rekomendasi };
      return baru;
    });
    setLoading(false);
  }

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50 flex flex-col">
        {/* Header */}
        <div className="bg-potensia-green-dark text-white px-4 py-6 flex-shrink-0">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-potensia-gold rounded-xl flex items-center justify-center text-xl flex-shrink-0">🤖</div>
              <div>
                <h1 className="font-display font-bold text-xl">Chatbot Investor AI</h1>
                <p className="text-green-200 text-xs mt-0.5">Tanya tentang peluang investasi di 19 distrik Kabupaten Jayapura</p>
              </div>
            </div>
            {/* Panel Input → Proses → Hasil */}
            <div className="mt-4 flex items-center gap-2 text-xs flex-wrap">
              {[
                { label: "Input", desc: "Pertanyaan teks bebas", bg: "bg-white/10" },
                { label: "→", desc: "", bg: "" },
                { label: "Proses", desc: "Query database + AI", bg: "bg-white/10" },
                { label: "→", desc: "", bg: "" },
                { label: "Hasil", desc: "Kartu rekomendasi", bg: "bg-potensia-gold/30" },
              ].map((item, i) => item.label === "→" ? (
                <span key={i} className="text-green-300">→</span>
              ) : (
                <span key={i} className={`${item.bg} px-2.5 py-1 rounded-lg text-white`}>
                  <span className="font-bold">{item.label}:</span> {item.desc}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Area chat */}
        <div className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 flex flex-col gap-4 overflow-y-auto">
          {pesan.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.peran === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${m.peran === "ai" ? "bg-potensia-green-600 text-white" : "bg-potensia-gold text-white"}`}>
                {m.peran === "ai" ? "🤖" : "👤"}
              </div>
              <div className={`max-w-[80%] ${m.peran === "user" ? "items-end" : "items-start"} flex flex-col gap-2`}>
                <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${m.peran === "user" ? "bg-potensia-green-600 text-white rounded-tr-sm" : "bg-white border border-gray-100 shadow-sm text-gray-800 rounded-tl-sm"}`}>
                  {m.loading ? (
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  ) : m.teks}
                </div>
                {/* Kartu rekomendasi */}
                {m.rekomendasi && m.rekomendasi.length > 0 && (
                  <div className="flex flex-col gap-2 w-full">
                    {m.rekomendasi.map(p => (
                      <div key={p.id} className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden flex">
                        <img src={p.foto_utama} alt={p.nama} className="w-20 h-20 object-cover flex-shrink-0" />
                        <div className="p-3 flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full text-white font-semibold" style={{ backgroundColor: p.sektor_warna }}>
                              {p.sektor_ikon} {p.sektor}
                            </span>
                            <span className="text-[10px] font-bold text-potensia-gold">⭐ {p.skor_kelayakan}</span>
                          </div>
                          <div className="text-xs font-semibold text-gray-900 line-clamp-1">{p.nama}</div>
                          <div className="text-[11px] text-gray-500">{p.distrik}</div>
                          <div className="flex items-center justify-between mt-1.5">
                            <span className="text-xs font-bold text-potensia-green-700">{formatRupiah(p.estimasi_nilai_investasi)}</span>
                            <Link href={`/peluang/${p.id}`} className="text-[11px] text-potensia-green-600 font-semibold hover:underline">
                              Detail →
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Contoh pertanyaan */}
        <div className="max-w-3xl w-full mx-auto px-4 pb-2 flex gap-2 overflow-x-auto flex-shrink-0">
          {CONTOH_PERTANYAAN.map(q => (
            <button
              key={q}
              onClick={() => kirim(q)}
              disabled={loading}
              className="flex-shrink-0 text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full text-gray-600 hover:border-potensia-green-400 hover:text-potensia-green-700 transition-colors disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="bg-white border-t border-gray-100 px-4 py-3 flex-shrink-0">
          <div className="max-w-3xl mx-auto flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && kirim()}
              placeholder="Contoh: peluang perkebunan di Waibu di bawah Rp 3 miliar..."
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500"
              aria-label="Ketik pertanyaan investasi"
              disabled={loading}
            />
            <button
              onClick={() => kirim()}
              disabled={loading || !input.trim()}
              className="px-4 py-2.5 bg-potensia-green-600 text-white rounded-xl font-semibold text-sm hover:bg-potensia-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              Kirim
            </button>
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">
            Mode simulasi — respons berdasarkan data contoh POTENSIA
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function ChatbotPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-500">Memuat chatbot...</div>}>
      <ChatbotContent />
    </Suspense>
  );
}
