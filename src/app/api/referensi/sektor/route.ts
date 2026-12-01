import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}

export async function GET() {
  try {
    const { data, error } = await getAdmin()
      .from("sektor")
      .select("id, nama, warna, ikon")
      .order("id");
    if (error) throw error;
    return NextResponse.json({ data });
  } catch {
    // fallback ke mock
    const { SEKTOR } = await import("@/lib/data/mock-data");
    return NextResponse.json({ data: SEKTOR });
  }
}
