import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}

const USE_SUPABASE =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://your-project.supabase.co";

export async function GET(req: NextRequest) {
  if (!USE_SUPABASE) {
    const { POTENSI_DATA } = await import("@/lib/data/mock-data");
    return NextResponse.json({ data: POTENSI_DATA });
  }
  try {
    const { searchParams } = new URL(req.url);
    const statusFilter = searchParams.get("status");
    const supabase = getAdmin();
    let query = supabase
      .from("potensi")
      .select(`
        id, nama, status, skor_kelayakan, estimasi_nilai_investasi,
        created_at, published_at, is_contoh, deskripsi, ringkasan_ai,
        latitude, longitude, luas_kapasitas, satuan, kontak,
        sektor:sektor_id(nama, warna, ikon),
        distrik:distrik_id(nama),
        kampung:kampung_id(nama),
        status_lahan:status_lahan_id(label),
        foto:potensi_file(url, urutan, tipe),
        infra:potensi_infrastruktur(infrastruktur:infrastruktur_id(label))
      `)
      .order("created_at", { ascending: false });
    if (statusFilter) query = query.eq("status", statusFilter);
    const { data, error } = await query;
    if (error) throw error;
    const mapped = (data ?? []).map((row: Record<string, unknown>) => {
      const s = row.sektor as Record<string, string> | null;
      const d = row.distrik as Record<string, string> | null;
      const k = row.kampung as Record<string, string> | null;
      const sl = row.status_lahan as Record<string, string> | null;
      const fotos = (row.foto as { url: string; urutan: number; tipe: string }[]) ?? [];
      const infras = (row.infra as { infrastruktur: { label: string } }[]) ?? [];
      return {
        id: row.id, nama: row.nama, status: row.status,
        skor_kelayakan: row.skor_kelayakan ?? 0,
        estimasi_nilai_investasi: row.estimasi_nilai_investasi ?? 0,
        published_at: row.published_at ?? row.created_at,
        is_contoh: row.is_contoh, deskripsi: row.deskripsi ?? "",
        ringkasan_ai: row.ringkasan_ai ?? "",
        latitude: row.latitude, longitude: row.longitude,
        luas_kapasitas: row.luas_kapasitas, satuan: row.satuan,
        kontak: row.kontak ?? "",
        sektor: s?.nama ?? "", sektor_warna: s?.warna ?? "#1a5c38", sektor_ikon: s?.ikon ?? "bi-gem",
        distrik: d?.nama ?? "", kampung: k?.nama,
        status_lahan: sl?.label ?? "",
        foto_utama: fotos.find(f => f.tipe === "foto")?.url ?? "",
        semua_foto: fotos.filter(f => f.tipe === "foto").map(f => f.url),
        infrastruktur_list: infras.map(i => i.infrastruktur?.label).filter(Boolean),
        skor_rincian: { infrastruktur: 0, status_lahan: 0, nilai_investasi: 0, kelengkapan_data: 0 },
      };
    });
    return NextResponse.json({ data: mapped });
  } catch (e) {
    console.error("[GET /api/potensi]", e);
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!USE_SUPABASE) {
    return NextResponse.json({ success: true, id: "mock-" + Date.now(), mock: true });
  }

  try {
    const body = await req.json();
    const {
      nama, sektor_id, distrik, kampung, latitude, longitude,
      luas_kapasitas, satuan, status_lahan, infrastruktur,
      estimasi_nilai_investasi, kontak, deskripsi,
      ringkasan_ai, skor_kelayakan, skor_rincian, status,
    } = body;

    const supabase = getAdmin();

    // Resolve sektor_id (integer)
    const { data: sektorRow } = await supabase
      .from("sektor").select("id").eq("id", parseInt(sektor_id)).single();
    if (!sektorRow) return NextResponse.json({ error: "Sektor tidak valid." }, { status: 400 });

    // Resolve distrik_id
    const { data: distrikRow } = await supabase
      .from("distrik").select("id").eq("nama", distrik).single();
    if (!distrikRow) return NextResponse.json({ error: "Distrik tidak valid." }, { status: 400 });

    // Resolve kampung_id (opsional)
    let kampung_id = null;
    if (kampung?.trim()) {
      const { data: kRow } = await supabase
        .from("kampung").select("id").eq("nama", kampung.trim()).maybeSingle();
      if (kRow) kampung_id = kRow.id;
      else {
        const { data: kNew } = await supabase
          .from("kampung").insert({ nama: kampung.trim(), distrik_id: distrikRow.id }).select("id").single();
        if (kNew) kampung_id = kNew.id;
      }
    }

    // Resolve status_lahan_id
    const { data: lahanRow } = await supabase
      .from("status_lahan").select("id").eq("label", status_lahan).maybeSingle();

    // Insert potensi
    const { data: potensiRow, error: potensiErr } = await supabase
      .from("potensi")
      .insert({
        nama, sektor_id: sektorRow.id, distrik_id: distrikRow.id,
        kampung_id, latitude: latitude || null, longitude: longitude || null,
        luas_kapasitas: parseFloat(luas_kapasitas) || null, satuan,
        status_lahan_id: lahanRow?.id ?? null,
        estimasi_nilai_investasi: parseInt(estimasi_nilai_investasi) || null,
        kontak, deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
        status: status ?? "diajukan", is_contoh: false,
      })
      .select("id").single();

    if (potensiErr) return NextResponse.json({ error: potensiErr.message }, { status: 500 });

    // Insert infrastruktur
    if (infrastruktur?.length) {
      const { data: infraRows } = await supabase
        .from("infrastruktur").select("id, label").in("label", infrastruktur);
      if (infraRows?.length) {
        await supabase.from("potensi_infrastruktur").insert(
          infraRows.map(i => ({ potensi_id: potensiRow.id, infrastruktur_id: i.id }))
        );
      }
    }

    return NextResponse.json({ success: true, id: potensiRow.id });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
