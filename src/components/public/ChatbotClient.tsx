"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { formatRupiah, type PotensiItem } from "@/lib/data/mock-data";

interface Pesan {
  id: string;
  dari: "user" | "ai";
  teks: string;
  rekomendasi?: PotensiItem[];
  loading?: boolean;
}

const CONTOH_PERTANYAAN = [
  "Peluang perkebunan di bawah Rp 5 miliar",
  "Wisata bahari di pesisir utara",
  "Investasi perikanan danau Sentani",
  "Lahan tersedia dengan infrastruktur lengkap",
  "Potensi UMKM skor di atas 70",
  "Kawasan industri di Sentani",
];

function ChatbotInner() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";

  const [pesan, setPesan] = useState<Pesan[]>([
    {
      id: "intro",
      dari: "ai",
      teks: "Halo! Saya asisten investasi POTENSIA. Tanyakan tentang peluang investasi di Kabupaten Jayapura — sektor, distrik, nilai, atau kriteria apa pun yang Anda inginkan.",
    },
  ]);
  const [input, setInput]       = useState(initialQ);
  const [loading, setLoading]   = useState(false);
  const bottomRef               = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [pesan]);

  // Kirim pertanyaan awal dari URL param
  useEffect(() => {
    if (initialQ) {
      setTimeout(() => kirim(initialQ), 400);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const kirim = async (teks?: string) => {
    const q = (teks ?? input).trim();
    if (!q || loading) return;
    setInput("");
    setLoading(true);

    const idUser = Date.now().toString();
    const idAi   = (Date.now() + 1).toString();

    setPesan(prev => [
      ...prev,
      { id: idUser, dari: "user", teks: q },
      { id: idAi,   dari: "ai",   teks: "", loading: true },
    ]);

    try {
      const res  = await fetch("/api/ai/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      const data = await res.json();

      setPesan(prev => prev.map(p =>
        p.id === idAi
          ? { ...p, teks: data.teks, rekomendasi: data.rekomendasi, loading: false }
          : p
      ));
    } catch {
      setPesan(prev => prev.map(p =>
        p.id === idAi
          ? { ...p, teks: "Maaf, terjadi kesalahan. Silakan coba lagi.", loading: false }
          : p
      ));
    }
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar saran */}
      <div className="lg:col-span-1 order-2 lg:order-1">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sticky top-20">
          <h3 className="font-semibold text-sm text-gray-700 mb-3 flex items-center gap-2">
            <i className="bi bi-lightbulb-fill text-potensia-gold" aria-hidden="true"></i>
            Contoh Pertanyaan
          </h3>
          <div className="space-y-2">
            {CONTOH_PERTANYAAN.map(q => (
              <button
                key={q}
                onClick={() => kirim(q)}
                disabled={loading}
                className="w-full text-left px-3 py-2 rounded-xl text-xs text-gray-600 bg-gray-50 hover:bg-potensia-green-50 hover:text-potensia-green-700 border border-transparent hover:border-potensia-green-100 transition-all disabled:opacity-50"
              >
                <i className="bi bi-arrow-right-circle text-potensia-green-500 mr-1.5" aria-hidden="true"></i>
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Area percakapan */}
      <div className="lg:col-span-3 order-1 lg:order-2 flex flex-col">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col" style={{ minHeight: 500 }}>
          {/* Riwayat pesan */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ maxHeight: 480 }}>
            {pesan.map(p => (
              <div key={p.id} className={`flex ${p.dari === "user" ? "justify-end" : "justify-start"} gap-2`}>
                {p.dari === "ai" && (
                  <div className="w-8 h-8 rounded-full bg-potensia-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <i className="bi bi-cpu-fill text-white text-xs" aria-hidden="true"></i>
                  </div>
                )}
                <div className={`max-w-[85%] ${p.dari === "user" ? "order-first" : ""}`}>
                  {/* Gelembung pesan */}
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    p.dari === "user"
                      ? "bg-potensia-green-600 text-white rounded-br-sm"
                      : "bg-gray-50 text-gray-800 border border-gray-100 rounded-bl-sm"
                  }`}>
                    {p.loading ? (
                      <span className="flex items-center gap-2 text-gray-400">
                        <i className="bi bi-three-dots ai-thinking" aria-hidden="true"></i>
                        AI sedang mencari rekomendasi...
                      </span>
                    ) : (
                      <span style={{ whiteSpace: "pre-wrap" }}>{p.teks}</span>
                    )}
                  </div>

                  {/* Kartu rekomendasi */}
                  {p.rekomendasi && p.rekomendasi.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {p.rekomendasi.map(r => (
                        <KartuRekomendasi key={r.id} potensi={r} />
                      ))}
                    </div>
                  )}
                </div>
                {p.dari === "user" && (
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <i className="bi bi-person-fill text-blue-600 text-xs" aria-hidden="true"></i>
                  </div>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-100 p-4">
            <form
              onSubmit={e => { e.preventDefault(); kirim(); }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Tanya tentang peluang investasi..."
                disabled={loading}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500 disabled:opacity-60"
                aria-label="Ketik pertanyaan tentang investasi"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-4 py-2.5 bg-potensia-green-600 text-white rounded-xl hover:bg-potensia-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 font-semibold text-sm"
                aria-label="Kirim pertanyaan"
              >
                {loading
                  ? <i className="bi bi-arrow-repeat animate-spin" aria-hidden="true"></i>
                  : <i className="bi bi-send-fill" aria-hidden="true"></i>
                }
              </button>
            </form>
            <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
              <i className="bi bi-info-circle" aria-hidden="true"></i>
              Respons berbasis data contoh. Koordinat &amp; nilai bersifat ilustratif.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function KartuRekomendasi({ potensi: p }: { potensi: PotensiItem }) {
  const skorColor = p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626";
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex gap-0">
      <div className="w-24 flex-shrink-0">
        <img src={p.foto_utama} alt={p.nama} className="w-full h-full object-cover" style={{ minHeight: 80 }} />
      </div>
      <div className="p-3 flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold text-white mb-1"
              style={{ backgroundColor: p.sektor_warna }}
            >
              {p.sektor}
            </span>
            <h4 className="font-semibold text-sm text-gray-900 leading-tight line-clamp-1">{p.nama}</h4>
            <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
              <i className="bi bi-geo-alt text-xs" aria-hidden="true"></i> {p.distrik}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-[10px] text-gray-400">Skor</div>
            <div className="font-bold text-sm" style={{ color: skorColor }}>{p.skor_kelayakan}</div>
          </div>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs font-bold text-potensia-green-700">{formatRupiah(p.estimasi_nilai_investasi)}</span>
          <Link href={`/peluang/${p.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-potensia-green-600 hover:text-potensia-green-800">
            Detail <i className="bi bi-arrow-right text-xs" aria-hidden="true"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ChatbotClient() {
  return (
    <Suspense fallback={<div className="text-center py-10 text-gray-400">Memuat chatbot...</div>}>
      <ChatbotInner />
    </Suspense>
  );
}
