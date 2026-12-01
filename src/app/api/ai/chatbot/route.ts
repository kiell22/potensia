import { NextRequest, NextResponse } from "next/server";
import { POTENSI_DATA, type PotensiItem } from "@/lib/data/mock-data";

// =============================================
// API: Chatbot Investor
// Mode: "simulated" (default) | "live" (OpenAI)
// =============================================

const AI_MODE = process.env.AI_MODE ?? "simulated";

export async function POST(req: NextRequest) {
  const { query } = await req.json() as { query: string };

  if (!query?.trim()) {
    return NextResponse.json({ teks: "Tolong masukkan pertanyaan.", rekomendasi: [] });
  }

  if (AI_MODE === "live" && process.env.OPENAI_API_KEY) {
    return handleLive(query);
  }
  return handleSimulated(query);
}

// ---- Mode Tersimulasi -------------------------------------------
function handleSimulated(query: string): NextResponse {
  const q = query.toLowerCase();

  // Ekstrak kata kunci
  const sektorKw: Record<string, string> = {
    pertanian: "Pertanian/Perkebunan", perkebunan: "Pertanian/Perkebunan",
    kakao: "Pertanian/Perkebunan", kopi: "Pertanian/Perkebunan",
    sawit: "Pertanian/Perkebunan", kelapa: "Pertanian/Perkebunan",
    perikanan: "Perikanan", ikan: "Perikanan", udang: "Perikanan",
    tambak: "Perikanan", danau: "Perikanan", nelayan: "Perikanan",
    mutiara: "Perikanan", rumput: "Perikanan",
    peternakan: "Peternakan", sapi: "Peternakan", ternak: "Peternakan",
    wisata: "Pariwisata", pariwisata: "Pariwisata", bahari: "Pariwisata",
    pantai: "Pariwisata", ekowisata: "Pariwisata", hotel: "Pariwisata",
    "eco-lodge": "Pariwisata", birdwatching: "Pariwisata",
    perdagangan: "Perdagangan/Industri", industri: "Perdagangan/Industri",
    pasar: "Perdagangan/Industri", cold: "Perdagangan/Industri", pabrik: "Perdagangan/Industri",
    umkm: "UMKM", kerajinan: "UMKM", kuliner: "UMKM", sagu: "UMKM",
    madu: "UMKM", noken: "UMKM",
    sda: "SDA", tambang: "SDA", pasir: "SDA", silika: "SDA",
    kayu: "SDA", merbau: "SDA", hidro: "SDA", energi: "SDA",
  };

  const distrikKw = [
    "sentani","waibu","depapre","kaureh","nimboran","nimbokrang",
    "kemtuk","gresi","yokari","demta","namblong","yapsi","ravenirara",
    "sentani barat","sentani timur","unurum guay","ebungfauw","airu",
  ];

  // Cari sektor dan distrik yang disebut
  let targetSektor  = "";
  let targetDistrik = "";

  for (const [kw, s] of Object.entries(sektorKw)) {
    if (q.includes(kw)) { targetSektor = s; break; }
  }
  for (const d of distrikKw) {
    if (q.includes(d)) { targetDistrik = d; break; }
  }

  // Cari batas nilai (mis. "di bawah 5 miliar", "kurang dari 10 miliar")
  let maxNilai = Infinity;
  const nilaiMatch = q.match(/(?:di bawah|kurang dari|maks|maksimal|max)\s*(?:rp\s*)?(\d+(?:[,.]\d+)?)\s*(miliar|juta|m|jt)/i);
  if (nilaiMatch) {
    const angka = parseFloat(nilaiMatch[1].replace(",", "."));
    const satuan = nilaiMatch[2].toLowerCase();
    maxNilai = satuan.startsWith("m") ? angka * 1_000_000_000 : angka * 1_000_000;
  }

  // Filter data
  let hasil = [...POTENSI_DATA];
  if (targetSektor)  hasil = hasil.filter(p => p.sektor === targetSektor);
  if (targetDistrik) hasil = hasil.filter(p => p.distrik.toLowerCase().includes(targetDistrik));
  if (maxNilai < Infinity) hasil = hasil.filter(p => p.estimasi_nilai_investasi <= maxNilai);

  // Fallback: pencarian teks bebas di nama + deskripsi + ringkasan
  if (hasil.length === 0 && !targetSektor && !targetDistrik) {
    const kata = q.split(/\s+/).filter(k => k.length > 3);
    hasil = POTENSI_DATA.filter(p =>
      kata.some(k =>
        p.nama.toLowerCase().includes(k) ||
        p.deskripsi.toLowerCase().includes(k) ||
        p.ringkasan_ai.toLowerCase().includes(k)
      )
    );
  }

  // Urutkan: skor tertinggi dulu
  hasil.sort((a, b) => b.skor_kelayakan - a.skor_kelayakan);
  const rekomendasi = hasil.slice(0, 4);

  // Susun teks balasan
  let teks: string;
  if (rekomendasi.length === 0) {
    teks = `Maaf, saya tidak menemukan potensi yang cocok dengan "${query}". Coba kata kunci lain seperti nama sektor, distrik, atau jenis komoditas.`;
  } else {
    const info: string[] = [];
    if (targetSektor)  info.push(`sektor ${targetSektor}`);
    if (targetDistrik) info.push(`distrik ${targetDistrik.charAt(0).toUpperCase() + targetDistrik.slice(1)}`);
    if (maxNilai < Infinity) info.push(`nilai ≤ ${(maxNilai / 1_000_000_000).toFixed(1)} Miliar`);

    const konteks = info.length > 0 ? ` dengan kriteria: ${info.join(", ")}` : "";
    teks = `Saya menemukan ${rekomendasi.length} potensi investasi${konteks}.\n\nBerikut rekomendasinya berdasarkan skor kelayakan tertinggi:`;
  }

  return NextResponse.json({ teks, rekomendasi });
}

// ---- Mode Live (OpenAI) -----------------------------------------
async function handleLive(query: string): Promise<NextResponse> {
  const contextData = POTENSI_DATA.map(p =>
    `ID:${p.id} | ${p.nama} | Sektor:${p.sektor} | Distrik:${p.distrik} | Nilai:${p.estimasi_nilai_investasi} | Skor:${p.skor_kelayakan} | ${p.ringkasan_ai}`
  ).join("\n");

  const systemPrompt = `Kamu adalah asisten investasi POTENSIA untuk DPMPTSP Kabupaten Jayapura.
Jawab pertanyaan investor berdasarkan data potensi investasi berikut.
Selalu jawab dalam Bahasa Indonesia yang ramah dan profesional.
Setelah teks jawaban, sertakan JSON array dari ID potensi yang relevan (maks 4) dalam format: REKOMENDASI_IDS:[id1,id2,...]

Data potensi:
${contextData}`;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user",   content: query },
        ],
        max_tokens: 600,
        temperature: 0.4,
      }),
    });

    const data = await res.json() as {
      choices: Array<{ message: { content: string } }>;
    };
    const raw  = data.choices[0]?.message?.content ?? "";

    // Parse ID rekomendasi
    const idMatch = raw.match(/REKOMENDASI_IDS:\[([^\]]*)\]/);
    let rekomendasi: PotensiItem[] = [];
    if (idMatch) {
      const ids = idMatch[1].split(",").map(s => s.trim());
      rekomendasi = ids
        .map(id => POTENSI_DATA.find(p => p.id === id))
        .filter(Boolean) as PotensiItem[];
    }
    const teks = raw.replace(/REKOMENDASI_IDS:\[[^\]]*\]/, "").trim();

    return NextResponse.json({ teks, rekomendasi });
  } catch {
    return NextResponse.json({ teks: "Terjadi kesalahan saat menghubungi AI. Mode tersimulasi digunakan.", rekomendasi: [] });
  }
}
