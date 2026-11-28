// Unified auth – Supabase Auth jika tersedia, fallback ke demo session
import { getDemoSession, setDemoSession, clearDemoSession, type DemoSession } from "./demo-auth";

const USE_SUPABASE =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://your-project.supabase.co";

export interface AppSession {
  id?: string;
  role: "admin" | "pendata";
  nama: string;
  email?: string;
  distrik?: string;
}

export async function signInWithEmail(email: string, password: string): Promise<{ session: AppSession | null; error: string | null }> {
  if (!USE_SUPABASE) {
    return { session: null, error: "Supabase belum dikonfigurasi. Gunakan tombol demo." };
  }
  try {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { session: null, error: error.message };

    // Fetch profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("nama_lengkap, peran, distrik:distrik_id(nama)")
      .eq("id", data.user.id)
      .single();

    const distrik = (Array.isArray(profile?.distrik) ? profile.distrik[0] : profile?.distrik) as { nama: string } | null;
    const session: AppSession = {
      id: data.user.id,
      role: (profile?.peran as "admin" | "pendata") ?? "pendata",
      nama: profile?.nama_lengkap ?? email,
      email,
      distrik: distrik?.nama,
    };
    return { session, error: null };
  } catch (e) {
    return { session: null, error: "Terjadi kesalahan. Coba lagi." };
  }
}

export async function signOut() {
  clearDemoSession();
  if (!USE_SUPABASE) return;
  try {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    await supabase.auth.signOut();
  } catch {}
}

export async function getSupabaseSession(): Promise<AppSession | null> {
  if (!USE_SUPABASE) return null;
  try {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();
    if (!data.session) return null;

    const { data: profile } = await supabase
      .from("profiles")
      .select("nama_lengkap, peran, distrik:distrik_id(nama)")
      .eq("id", data.session.user.id)
      .single();

    const distrik = (Array.isArray(profile?.distrik) ? profile.distrik[0] : profile?.distrik) as { nama: string } | null;
    return {
      id: data.session.user.id,
      role: (profile?.peran as "admin" | "pendata") ?? "pendata",
      nama: profile?.nama_lengkap ?? data.session.user.email ?? "",
      email: data.session.user.email,
      distrik: distrik?.nama,
    };
  } catch {
    return null;
  }
}

export { getDemoSession, setDemoSession, clearDemoSession, USE_SUPABASE };
export type { DemoSession };
