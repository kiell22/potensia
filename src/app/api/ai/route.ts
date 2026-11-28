import { NextRequest, NextResponse } from "next/server";

// Route Handler AI – mode simulasi default, bisa dialihkan ke OpenAI via env
export async function POST(req: NextRequest) {
  const { prompt, mode } = await req.json();

  const aiMode = process.env.AI_MODE ?? "simulated";

  if (aiMode === "live" && process.env.OPENAI_API_KEY) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "Kamu adalah asisten AI POTENSIA untuk DPMPTSP Kabupaten Jayapura. " +
                "Bantu menyusun ringkasan profil potensi investasi dan saran sektor berdasarkan data lapangan. " +
                "Jawab dalam Bahasa Indonesia, singkat dan profesional.",
            },
            { role: "user", content: prompt },
          ],
          max_tokens: 300,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      return NextResponse.json({
        result: data.choices?.[0]?.message?.content ?? "",
        mode: "live",
      });
    } catch {
      // fallback ke simulasi jika API gagal
    }
  }

  // Mode simulasi
  const hasil = simulasiRingkasan(prompt, mode);
  return NextResponse.json({ result: hasil, mode: "simulated" });
}

function simulasiRingkasan(prompt: string, mode?: string): string {
  if (mode === "ringkasan") {
    const baris = prompt.split("\n").filter(Boolean);
    const nama = baris.find(b => b.startsWith("Nama:"))?.replace("Nama:", "").trim() ?? "potensi ini";
    const sektor = baris.find(b => b.startsWith("Sektor:"))?.replace("Sektor:", "").trim() ?? "investasi";
    const distrik = baris.find(b => b.startsWith("Distrik:"))?.replace("Distrik:", "").trim() ?? "Kabupaten Jayapura";
    const catatan = baris.find(b => b.startsWith("Catatan:"))?.replace("Catatan:", "").trim() ?? "";
    return (
      `${nama} merupakan potensi ${sektor.toLowerCase()} yang berlokasi di Distrik ${distrik}, Kabupaten Jayapura. ` +
      (catatan ? `${catatan.slice(0, 120)}. ` : "") +
      `Potensi ini memiliki prospek pengembangan yang menjanjikan dan layak untuk dikaji lebih lanjut oleh calon investor.`
    );
  }
  return "Respons AI tersimulasi. Aktifkan mode live dengan mengatur AI_MODE=live dan OPENAI_API_KEY di .env.local.";
}
