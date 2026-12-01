import { NextRequest, NextResponse } from "next/server";

// =============================================
// API: Ringkasan Profil & Klasifikasi Sektor (AI #1)
// =============================================

const AI_MODE = process.env.AI_MODE ?? "simulated";

const KATA_SEKTOR: Record<string, string> = {
  kakao: "Pertanian/Perkebunan", kopi: "Pertanian/Perkebunan", sawit: "Pertanian/Perkebunan",
  kelapa: "Pertanian/Perkebunan", kebun: "Pertanian/Perkebunan", tanaman: "Pertanian/Perkebunan",
  pertanian: "Pertanian/Perkebunan", padi: "Pertanian/Perkebunan", buah: "Pertanian/Perkebunan",
  ikan: "Perikanan", nelayan: "Perikanan", tambak: "Perikanan", udang: "Perikanan",
  budidaya: "Perikanan", perikanan: "Perikanan", danau: "Perikanan", laut: "Perikanan",
  sapi: "Peternakan", ternak: "Peternakan", peternakan: "Peternakan", ayam: "Peternakan",
  wisata: "Pariwisata", pantai: "Pariwisata", alam: "Pariwisata", ekowisata: "Pariwisata",
  hotel: "Pariwisata", resort: "Pariwisata", birdwatching: "Pariwisata",
  pabrik: "Perdagangan/Industri", industri: "Perdagangan/Industri", pasar: "Perdagangan/Industri",
  cold: "Perdagangan/Industri", perdagangan: "Perdagangan/Industri",
  umkm: "UMKM", kerajinan: "UMKM", noken: "UMKM", kuliner: "UMKM", sagu: "UMKM",
  madu: "UMKM", pengolahan: "UMKM",
  tambang: "SDA", pasir: "SDA", silika: "SDA", kayu: "SDA", hidro: "SDA",
  batu: "SDA", mineral: "SDA", energi: "SDA",
};

function tebakSektor(teks: string): string {
  const q = teks.toLowerCase();
  for (const [kw, sektor] of Object.entries(KATA_SEKTOR)) {
    if (q.includes(kw)) return sektor;
  }
  return "Pertanian/Perkebunan";
}

function buatRingkasanSimulasi(nama: string, catatan: string, sektor: string): string {
  const kalimat = catatan.length > 20 ? catatan.trim() : `potensi ${nama}`;
  return `${nama} merupakan potensi di sektor ${sektor} yang berlokasi di Kabupaten Jayapura. ` +
    `Berdasarkan catatan lapangan: ${kalimat.charAt(0).toUpperCase() + kalimat.slice(1)}. ` +
    `Potensi ini memiliki prospek pengembangan yang baik dengan dukungan sumber daya lokal. ` +
    `Diperlukan kajian lebih lanjut terkait infrastruktur akses dan status lahan untuk memaksimalkan nilai investasi.`;
}

export async function POST(req: NextRequest) {
  const { nama, catatan, sektor_manual } = await req.json() as {
    nama: string;
    catatan: string;
    sektor_manual?: string;
  };

  if (!nama?.trim() || !catatan?.trim()) {
    return NextResponse.json({ error: "Nama dan catatan wajib diisi." }, { status: 400 });
  }

  if (AI_MODE === "live" && process.env.OPENAI_API_KEY) {
    return handleLive(nama, catatan);
  }

  // Mode tersimulasi
  const sektor_saran = sektor_manual || tebakSektor(nama + " " + catatan);
  const ringkasan    = buatRingkasanSimulasi(nama, catatan, sektor_saran);

  // Simulasi delay
  await new Promise(r => setTimeout(r, 900));

  return NextResponse.json({
    sektor_saran,
    ringkasan,
    mode: "simulated",
  });
}

async function handleLive(nama: string, catatan: string): Promise<NextResponse> {
  const prompt = `Kamu adalah asisten DPMPTSP Kabupaten Jayapura.
Tugasmu: (1) klasifikasikan sektor investasi dan (2) susun ringkasan profil potensi berdasarkan data di bawah.

Nama potensi: ${nama}
Catatan lapangan: ${catatan}

Sektor tersedia: Pertanian/Perkebunan, Perikanan, Peternakan, Pariwisata, Perdagangan/Industri, UMKM, SDA

Balas dalam format JSON:
{
  "sektor_saran": "<nama sektor>",
  "ringkasan": "<2-3 kalimat ringkasan profil investasi>"
}`;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 300,
        temperature: 0.3,
        response_format: { type: "json_object" },
      }),
    });
    const data = await res.json() as { choices: Array<{ message: { content: string } }> };
    const parsed = JSON.parse(data.choices[0]?.message?.content ?? "{}");
    return NextResponse.json({ ...parsed, mode: "live" });
  } catch {
    return NextResponse.json({ error: "Gagal menghubungi OpenAI." }, { status: 500 });
  }
}
