import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  try {
    const { email, password, nama_lengkap, peran, distrik_id } = await req.json();

    if (!email || !password || !nama_lengkap || !peran) {
      return NextResponse.json({ error: "Field email, password, nama, dan peran wajib diisi." }, { status: 400 });
    }
    if (!["admin", "pendata"].includes(peran)) {
      return NextResponse.json({ error: "Peran tidak valid." }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json({ error: "Password minimal 8 karakter." }, { status: 400 });
    }

    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!serviceKey || !supabaseUrl || supabaseUrl === "https://your-project.supabase.co") {
      return NextResponse.json({ error: "Supabase belum dikonfigurasi di .env.local" }, { status: 503 });
    }

    // Gunakan service role untuk bypass RLS
    const adminSupabase = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // Buat user di Supabase Auth
    const { data: authData, error: authError } = await adminSupabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { nama_lengkap, peran },
    });

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 });
    }

    const userId = authData.user.id;

    // Insert ke tabel profiles
    const { error: profileError } = await adminSupabase.from("profiles").upsert({
      id: userId,
      nama_lengkap,
      peran,
      distrik_id: distrik_id || null,
    });

    if (profileError) {
      return NextResponse.json(
        { error: "User dibuat tapi profil gagal: " + profileError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, user_id: userId, email, nama_lengkap, peran });
  } catch (e) {
    console.error("[POST /api/users]", e);
    return NextResponse.json({ error: "Terjadi kesalahan server.", detail: String(e) }, { status: 500 });
  }
}

export async function GET() {
  try {
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!serviceKey || !supabaseUrl || supabaseUrl === "https://your-project.supabase.co") {
      return NextResponse.json({ users: [] });
    }

    const adminSupabase = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data, error } = await adminSupabase
      .from("profiles")
      .select("id, nama_lengkap, peran, created_at, distrik:distrik_id(nama)")
      .order("created_at", { ascending: false });

    if (error) return NextResponse.json({ users: [] });

    // Ambil email dari auth.users via admin API
    const { data: authUsers } = await adminSupabase.auth.admin.listUsers();
    const emailMap = new Map(authUsers?.users?.map(u => [u.id, u.email]) ?? []);

    const users = (data ?? []).map(p => ({
      ...p,
      email: emailMap.get(p.id) ?? "-",
    }));

    return NextResponse.json({ users });
  } catch {
    return NextResponse.json({ users: [] });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { user_id } = await req.json();
    if (!user_id) return NextResponse.json({ error: "user_id wajib." }, { status: 400 });

    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!serviceKey || !supabaseUrl) {
      return NextResponse.json({ error: "Supabase belum dikonfigurasi." }, { status: 503 });
    }

    const adminSupabase = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { error } = await adminSupabase.auth.admin.deleteUser(user_id);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Terjadi kesalahan server." }, { status: 500 });
  }
}
