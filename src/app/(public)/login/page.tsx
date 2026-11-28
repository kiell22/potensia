"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { setDemoSession, DEMO_USERS } from "@/lib/auth/demo-auth";
import { signInWithEmail, USE_SUPABASE } from "@/lib/auth/auth";

export default function LoginPage() {
  const router = useRouter();
  const [loadingDemo, setLoadingDemo] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loadingLogin, setLoadingLogin] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPass, setShowPass] = useState(false);

  async function masukDemo(peran: "admin" | "pendata") {
    setLoadingDemo(peran);
    await new Promise(r => setTimeout(r, 600));
    setDemoSession(DEMO_USERS[peran]);
    router.push("/admin");
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) return;
    setError(null);
    setLoadingLogin(true);
    const { session, error: err } = await signInWithEmail(email, password);
    setLoadingLogin(false);
    if (err || !session) {
      setError(err ?? "Login gagal.");
      return;
    }
    // Simpan ke demo session store agar AdminShell bisa baca
    setDemoSession({ role: session.role, nama: session.nama, distrik: session.distrik });
    router.push("/admin");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-potensia-green-dark via-potensia-green-600 to-potensia-blue flex items-center justify-center px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 600 300" className="absolute bottom-0 right-0 w-[500px] opacity-10 fill-white">
          <path d="M0,300 L150,80 L250,160 L350,40 L450,120 L550,20 L600,80 L600,300 Z" />
        </svg>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex flex-col items-center gap-2">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-8 h-8 text-potensia-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <div className="font-display font-extrabold text-2xl text-white">POTENSIA</div>
              <div className="text-green-200 text-xs">DPMPTSP Kabupaten Jayapura</div>
            </div>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h1 className="font-display font-bold text-xl text-gray-900 mb-1">Masuk ke Sistem</h1>
          <p className="text-gray-500 text-sm mb-6">Area petugas dan admin DPMPTSP</p>

          {/* Demo buttons */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <i className="bi bi-bullseye text-amber-600" />
              <span className="text-amber-600 text-sm font-bold">Akses Demo (untuk Juri)</span>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => masukDemo("admin")}
                disabled={loadingDemo !== null || loadingLogin}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-potensia-green-600 text-white font-semibold rounded-xl hover:bg-potensia-green-700 transition-colors disabled:opacity-60 text-sm"
              >
                {loadingDemo === "admin" ? (
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : <i className="bi bi-shield-fill-check" />}
                Masuk sebagai Admin (demo)
              </button>
              <button
                onClick={() => masukDemo("pendata")}
                disabled={loadingDemo !== null || loadingLogin}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-potensia-blue text-white font-semibold rounded-xl hover:opacity-90 transition-colors disabled:opacity-60 text-sm"
              >
                {loadingDemo === "pendata" ? (
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : <i className="bi bi-clipboard-fill" />}
                Masuk sebagai Pendata (demo)
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">atau masuk dengan akun</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-4">
              <i className="bi bi-exclamation-circle-fill flex-shrink-0" />
              {error}
            </div>
          )}

          {/* Form login */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <i className="bi bi-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="petugas@jayapurakab.go.id"
                  className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500"
                  required
                  disabled={loadingLogin}
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Kata Sandi</label>
              <div className="relative">
                <i className="bi bi-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-potensia-green-500"
                  required
                  disabled={loadingLogin}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  tabIndex={-1}
                >
                  <i className={`bi ${showPass ? "bi-eye-slash" : "bi-eye"}`} />
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loadingLogin || !email || !password || !USE_SUPABASE}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-potensia-green-600 text-white font-semibold rounded-xl text-sm hover:bg-potensia-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loadingLogin ? (
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : <i className="bi bi-box-arrow-in-right" />}
              {USE_SUPABASE ? "Masuk" : "Masuk (konfigurasi .env dulu)"}
            </button>
          </form>

          {!USE_SUPABASE && (
            <p className="text-center text-xs text-gray-400 mt-3">
              Isi <code className="bg-gray-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> di <code className="bg-gray-100 px-1 rounded">.env.local</code> untuk mengaktifkan login
            </p>
          )}
        </div>

        <div className="text-center mt-4">
          <Link href="/" className="text-green-200 text-sm hover:text-white transition-colors flex items-center justify-center gap-1">
            <i className="bi bi-arrow-left" /> Kembali ke halaman publik
          </Link>
        </div>
      </div>
    </div>
  );
}
