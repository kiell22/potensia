"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { setDemoSession, DEMO_USERS } from "@/lib/auth/demo-auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  const masukDemo = (role: "admin" | "pendata") => {
    setDemoSession(DEMO_USERS[role]);
    router.push("/admin");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    // Simulasi — ganti dengan Supabase Auth untuk produksi
    await new Promise(r => setTimeout(r, 800));
    setError("Login sungguhan memerlukan konfigurasi Supabase. Gunakan tombol demo di bawah.");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header tipis */}
      <div className="bg-potensia-green-dark py-4 px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-white">
          <img
            src="/assets/logo-kab.png"
            alt="Logo Kabupaten Jayapura"
            className="h-9 w-auto flex-shrink-0"
          />
          <span className="font-display font-bold text-lg">POTENSIA</span>
        </Link>
        <Link href="/" className="text-green-200 text-sm hover:text-white flex items-center gap-1 transition-colors">
          <i className="bi bi-arrow-left text-sm" aria-hidden="true"></i> Kembali ke Beranda
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Card utama */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Header card */}
            <div className="bg-potensia-green-600 px-8 py-6 text-white text-center">
              <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <i className="bi bi-shield-lock-fill text-2xl text-white" aria-hidden="true"></i>
              </div>
              <h1 className="font-display font-bold text-xl">Masuk ke POTENSIA</h1>
              <p className="text-green-100 text-sm mt-1">Portal Petugas &amp; Admin DPMPTSP</p>
            </div>

            <div className="px-8 py-6">
              {/* Demo login buttons — diutamakan untuk juri */}
              <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <p className="text-xs font-semibold text-amber-800 mb-3 flex items-center gap-1.5">
                  <i className="bi bi-lightning-charge-fill text-amber-500" aria-hidden="true"></i>
                  Akses Demo untuk Juri
                </p>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => masukDemo("admin")}
                    className="w-full flex items-center gap-3 px-4 py-3 bg-potensia-green-600 text-white rounded-xl hover:bg-potensia-green-700 transition-colors font-semibold text-sm"
                  >
                    <i className="bi bi-person-badge-fill text-lg" aria-hidden="true"></i>
                    <div className="text-left">
                      <div className="font-bold">Masuk sebagai Admin (Demo)</div>
                      <div className="text-green-200 text-xs font-normal">Akses penuh: validasi, publikasi, dashboard</div>
                    </div>
                  </button>
                  <button
                    onClick={() => masukDemo("pendata")}
                    className="w-full flex items-center gap-3 px-4 py-3 bg-potensia-blue text-white rounded-xl hover:bg-potensia-blue-light transition-colors font-semibold text-sm"
                  >
                    <i className="bi bi-person-workspace text-lg" aria-hidden="true"></i>
                    <div className="text-left">
                      <div className="font-bold">Masuk sebagai Pendata (Demo)</div>
                      <div className="text-blue-200 text-xs font-normal">Input data lapangan, tambah potensi</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-3 text-xs text-gray-400">atau masuk dengan akun</span>
                </div>
              </div>

              {/* Form login */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-100 rounded-xl text-sm text-red-700">
                    <i className="bi bi-exclamation-circle-fill flex-shrink-0 mt-0.5" aria-hidden="true"></i>
                    <span>{error}</span>
                  </div>
                )}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email
                  </label>
                  <div className="relative">
                    <i className="bi bi-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" aria-hidden="true"></i>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="petugas@dpmptsp-jayapura.go.id"
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500"
                      autoComplete="email"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Kata Sandi
                  </label>
                  <div className="relative">
                    <i className="bi bi-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" aria-hidden="true"></i>
                    <input
                      id="password"
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500"
                      autoComplete="current-password"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-potensia-green-600 text-white font-semibold rounded-xl hover:bg-potensia-green-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <><i className="bi bi-arrow-repeat animate-spin" aria-hidden="true"></i> Memverifikasi...</>
                  ) : (
                    <><i className="bi bi-box-arrow-in-right" aria-hidden="true"></i> Masuk</>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Catatan publik */}
          <p className="text-center text-xs text-gray-400 mt-4">
            Halaman publik tidak memerlukan login.{" "}
            <Link href="/peluang" className="text-potensia-green-600 hover:underline font-medium">
              Lihat peluang investasi →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
