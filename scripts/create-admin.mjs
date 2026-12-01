// scripts/create-admin.mjs
// Jalankan: node scripts/create-admin.mjs
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://tqrtqebwragkdwdqefrk.supabase.co";
const SERVICE_ROLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxcnRxZWJ3cmFna2R3ZHFlZnJrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5NTg3NDg2MSwiZXhwIjoyMTExNDUwODYxfQ.Ei25hib_Dly_nfH_LsseUAHHvmjfoH3jKs9CPMzqy9U";

// ── Ganti sesuai kebutuhan ──────────────────────────────
const EMAIL    = "admin@potensia.go.id";
const PASSWORD = "Admin@Potensia2026";
const NAMA     = "Administrator DPMPTSP";
// ───────────────────────────────────────────────────────

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data, error } = await supabase.auth.admin.createUser({
  email: EMAIL,
  password: PASSWORD,
  email_confirm: true,
  user_metadata: { role: "admin", nama: NAMA },
});

if (error) {
  console.error("❌ Gagal membuat user:", error.message);
} else {
  console.log("✅ User admin berhasil dibuat!");
  console.log("   ID   :", data.user.id);
  console.log("   Email:", data.user.email);
  console.log("   Role :", data.user.user_metadata.role);
  console.log("\n🔑 Kredensial login:");
  console.log("   Email   :", EMAIL);
  console.log("   Password:", PASSWORD);
}
