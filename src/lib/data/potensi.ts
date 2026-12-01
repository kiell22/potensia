import { POTENSI_DATA, SEKTOR, DISTRIK, type PotensiItem } from "./mock-data";

const USE_SUPABASE =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://your-project.supabase.co";

// Map Supabase row → PotensiItem shape
function mapRow(row: Record<string, unknown>): PotensiItem {
  return {
    id: row.id as string,
    nama: row.nama as string,
    sektor: row.sektor as string,
    sektor_warna: row.sektor_warna as string,
    sektor_ikon: row.sektor_ikon as string,
    distrik: row.distrik as string,
    kampung: row.kampung as string | undefined,
    latitude: row.latitude as number,
    longitude: row.longitude as number,
    luas_kapasitas: row.luas_kapasitas as number,
    satuan: row.satuan as string,
    status_lahan: row.status_lahan as string,
    estimasi_nilai_investasi: row.estimasi_nilai_investasi as number,
    kontak: row.kontak as string,
    deskripsi: row.deskripsi as string,
    ringkasan_ai: row.ringkasan_ai as string,
    skor_kelayakan: row.skor_kelayakan as number,
    skor_rincian: row.skor_rincian as PotensiItem["skor_rincian"],
    status: row.status as string,
    infrastruktur_list: (row.infrastruktur_list as string[]) ?? [],
    foto_utama: row.foto_utama as string,
    semua_foto: (row.semua_foto as string[]) ?? [],
    is_contoh: row.is_contoh as boolean,
    published_at: row.published_at as string,
  };
}

export async function getPotensiList(): Promise<PotensiItem[]> {
  if (!USE_SUPABASE) return POTENSI_DATA;
  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("v_potensi_publik")
      .select("*")
      .order("skor_kelayakan", { ascending: false });
    if (error || !data?.length) return POTENSI_DATA;
    return data.map(mapRow);
  } catch {
    return POTENSI_DATA;
  }
}

export async function getPotensiById(id: string): Promise<PotensiItem | null> {
  if (!USE_SUPABASE) return POTENSI_DATA.find((p) => p.id === id) ?? null;
  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("v_potensi_publik")
      .select("*")
      .eq("id", id)
      .single();
    if (error || !data) return POTENSI_DATA.find((p) => p.id === id) ?? null;
    return mapRow(data);
  } catch {
    return POTENSI_DATA.find((p) => p.id === id) ?? null;
  }
}

export async function getPotensiAdmin(): Promise<PotensiItem[]> {
  if (!USE_SUPABASE) return POTENSI_DATA;
  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("potensi")
      .select(`
        id, nama, status, skor_kelayakan, estimasi_nilai_investasi,
        created_at, published_at, is_contoh,
        sektor:sektor_id(nama, warna, ikon),
        distrik:distrik_id(nama),
        kampung:kampung_id(nama),
        foto:potensi_file(url, urutan, tipe)
      `)
      .order("created_at", { ascending: false });
    if (error) { console.error("[getPotensiAdmin] error:", error.message, error.code); return POTENSI_DATA; }
    if (!data?.length) { console.warn("[getPotensiAdmin] data kosong"); return POTENSI_DATA; }
    return data.map((row) => {
      const s = row.sektor as unknown as Record<string, string> | null;
      const d = row.distrik as unknown as Record<string, string> | null;
      const k = row.kampung as unknown as Record<string, string> | null;
      const fotos = (row.foto as { url: string; urutan: number; tipe: string }[]) ?? [];
      const foto_utama = fotos.find((f) => f.tipe === "foto")?.url ?? "";
      return {
        ...POTENSI_DATA[0],
        id: row.id,
        nama: row.nama,
        status: row.status,
        skor_kelayakan: row.skor_kelayakan,
        estimasi_nilai_investasi: row.estimasi_nilai_investasi,
        published_at: row.published_at ?? row.created_at,
        is_contoh: row.is_contoh,
        sektor: s?.nama ?? "",
        sektor_warna: s?.warna ?? "#1a5c38",
        sektor_ikon: s?.ikon ?? "bi-gem",
        distrik: d?.nama ?? "",
        kampung: k?.nama,
        foto_utama,
        semua_foto: fotos.filter((f) => f.tipe === "foto").map((f) => f.url),
      } as PotensiItem;
    });
  } catch {
    return POTENSI_DATA;
  }
}

export { SEKTOR, DISTRIK };
