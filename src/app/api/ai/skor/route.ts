import { NextRequest, NextResponse } from "next/server";

// =============================================
// API: Hitung Skor Kelayakan Investasi (AI #3)
// Formula transparan: 4 komponen tertimbang
// =============================================

interface InputSkor {
  infrastruktur_list: string[];
  status_lahan: string;
  estimasi_nilai_investasi: number;
  nama?: string;
  deskripsi?: string;
  ringkasan_ai?: string;
  kontak?: string;
  foto_count?: number;
}

// Bobot maksimum per komponen
const BOBOT = {
  infrastruktur:    30,
  status_lahan:     25,
  nilai_investasi:  25,
  kelengkapan_data: 20,
};

// Poin per infrastruktur (maks 30)
const POIN_INFRA: Record<string, number> = {
  "Jalan aspal":        8,
  "Listrik PLN":        7,
  "Sinyal 4G":          5,
  "Air bersih":         5,
  "Jalan tanah":        3,
  "Genset":             3,
  "Sinyal 2G/3G":       2,
  "Pelabuhan":          4,
  "Dermaga":            3,
  "Bandara terdekat":   2,
};

// Poin per status lahan (maks 25)
const POIN_LAHAN: Record<string, number> = {
  "Tanah negara · tersedia":           25,
  "Tanah adat · siap kerja sama":      20,
  "Hak Guna Usaha · aktif":            22,
  "Tanah desa · siap sewa":            18,
  "Tanah adat · perlu negosiasi":      12,
  "Kawasan hutan · perlu izin konversi": 8,
};

function hitungInfrastruktur(list: string[]): number {
  const total = list.reduce((s, inf) => s + (POIN_INFRA[inf] ?? 1), 0);
  return Math.min(total, BOBOT.infrastruktur);
}

function hitungStatusLahan(status: string): number {
  // Coba exact match dulu, lalu partial
  if (POIN_LAHAN[status]) return POIN_LAHAN[status];
  for (const [key, val] of Object.entries(POIN_LAHAN)) {
    if (status.includes(key) || key.includes(status)) return val;
  }
  return 10;
}

function hitungNilaiInvestasi(nilai: number): number {
  // Rentang ideal: Rp 500 juta – Rp 20 miliar → skor penuh
  if (nilai >= 500_000_000 && nilai <= 20_000_000_000) return BOBOT.nilai_investasi;
  if (nilai < 500_000_000)  return Math.round((nilai / 500_000_000) * BOBOT.nilai_investasi);
  // Sangat besar (> 50 M) → risiko tinggi, skor lebih rendah
  if (nilai > 50_000_000_000) return Math.round(BOBOT.nilai_investasi * 0.4);
  return Math.round(BOBOT.nilai_investasi * 0.8);
}

function hitungKelengkapan(input: InputSkor): number {
  let poin = 0;
  if (input.nama         && input.nama.length > 5)        poin += 5;
  if (input.deskripsi    && input.deskripsi.length > 50)   poin += 5;
  if (input.ringkasan_ai && input.ringkasan_ai.length > 30) poin += 5;
  if (input.kontak       && input.kontak.length > 5)       poin += 3;
  if ((input.foto_count ?? 0) >= 1)                        poin += 2;
  return Math.min(poin, BOBOT.kelengkapan_data);
}

export async function POST(req: NextRequest) {
  const input: InputSkor = await req.json();

  const skorInfra     = hitungInfrastruktur(input.infrastruktur_list ?? []);
  const skorLahan     = hitungStatusLahan(input.status_lahan ?? "");
  const skorNilai     = hitungNilaiInvestasi(input.estimasi_nilai_investasi ?? 0);
  const skorLengkap   = hitungKelengkapan(input);
  const skorTotal     = skorInfra + skorLahan + skorNilai + skorLengkap;

  const rincian = {
    infrastruktur:   skorInfra,
    status_lahan:    skorLahan,
    nilai_investasi: skorNilai,
    kelengkapan_data: skorLengkap,
  };

  const penjelasan = {
    infrastruktur:   `${input.infrastruktur_list?.length ?? 0} item infrastruktur tersedia (maks 30 poin)`,
    status_lahan:    `Status "${input.status_lahan ?? "-"}" (maks 25 poin)`,
    nilai_investasi: `Nilai Rp ${(input.estimasi_nilai_investasi / 1_000_000_000).toFixed(1)} M (maks 25 poin)`,
    kelengkapan_data: `${skorLengkap} poin dari nama, deskripsi, ringkasan, kontak, foto (maks 20 poin)`,
  };

  return NextResponse.json({
    skor_kelayakan: Math.min(skorTotal, 100),
    rincian,
    penjelasan,
    formula: "Infrastruktur (30%) + Status Lahan (25%) + Nilai Investasi (25%) + Kelengkapan Data (20%)",
  });
}
