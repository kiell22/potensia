"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { getDemoSession, clearDemoSession, type DemoSession } from "@/lib/auth/demo-auth";

const NAV = [
  { href: "/admin",              label: "Dashboard",         ikon: "bi-speedometer2" },
  { href: "/admin/potensi",      label: "Data Potensi",      ikon: "bi-clipboard-data" },
  { href: "/admin/validasi",     label: "Validasi",          ikon: "bi-check2-square" },
  { href: "/admin/users",        label: "Pengguna",          ikon: "bi-people",         adminOnly: true },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router   = useRouter();
  const [session, setSession] = useState<DemoSession | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const s = getDemoSession();
    if (!s) router.replace("/login");
    else setSession(s);
  }, [router]);

  const keluar = () => {
    clearDemoSession();
    router.push("/login");
  };

  if (!session) return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <div className="text-center text-muted">
        <div className="spinner-border text-success mb-3" role="status">
          <span className="visually-hidden">Memuat...</span>
        </div>
        <p>Memeriksa sesi...</p>
      </div>
    </div>
  );

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="d-md-none position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 1040 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ======== SIDEBAR ======== */}
      <aside
        className={`main-sidebar position-fixed top-0 start-0 h-100 d-flex flex-column ${sidebarOpen ? "d-flex" : "d-none d-md-flex"}`}
        style={{ width: 250, zIndex: 1050, overflowY: "auto" }}
      >
        {/* Brand */}
        <div className="sidebar-brand d-flex align-items-center gap-2 px-4 py-3">
          <img
            src="/assets/logo-kab.png"
            alt="Logo Kabupaten Jayapura"
            style={{ height: 36, width: "auto", flexShrink: 0 }}
          />
          <div>
            <div className="text-white fw-bold" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 16 }}>POTENSIA</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", lineHeight: 1.2 }}>Panel Petugas</div>
          </div>
          <button
            className="btn btn-link ms-auto d-md-none text-white p-0"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup sidebar"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        {/* Profil */}
        <div className="px-3 py-2 mx-3 my-1 rounded-2" style={{ background: "rgba(255,255,255,0.08)" }}>
          <div className="d-flex align-items-center gap-2">
            <div className="rounded-circle d-flex align-items-center justify-content-center bg-warning text-white"
              style={{ width: 32, height: 32, fontSize: 14 }}>
              <i className={`bi ${session.role === "admin" ? "bi-person-badge-fill" : "bi-person-workspace"}`}></i>
            </div>
            <div style={{ overflow: "hidden" }}>
              <div className="text-white fw-semibold text-truncate" style={{ fontSize: 12 }}>{session.nama}</div>
              <span className={`badge ${session.role === "admin" ? "bg-warning text-dark" : "bg-info"}`}
                style={{ fontSize: 9 }}>
                {session.role === "admin" ? "Admin" : "Pendata"}
              </span>
            </div>
          </div>
        </div>

        {/* Navigasi */}
        <nav className="nav flex-column px-2 mt-2 flex-grow-1" aria-label="Menu admin">
          {NAV.filter(n => !n.adminOnly || session.role === "admin").map(({ href, label, ikon }) => {
            const aktif = pathname === href || (href !== "/admin" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={`nav-link d-flex align-items-center gap-2 px-3 py-2 mb-1 rounded-2 ${aktif ? "active" : ""}`}
              >
                <i className={`bi ${ikon} fs-5`}></i>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{label}</span>
                {aktif && <i className="bi bi-chevron-right ms-auto" style={{ fontSize: 10 }}></i>}
              </Link>
            );
          })}
        </nav>

        {/* Footer sidebar */}
        <div className="p-3 border-top" style={{ borderColor: "rgba(255,255,255,0.1) !important" }}>
          <Link href="/" target="_blank"
            className="btn btn-sm w-100 mb-2 d-flex align-items-center justify-content-center gap-2"
            style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)", border: "none", fontSize: 12 }}>
            <i className="bi bi-globe2"></i> Lihat Situs Publik
          </Link>
          <button onClick={keluar}
            className="btn btn-sm w-100 d-flex align-items-center justify-content-center gap-2"
            style={{ background: "rgba(220,38,38,0.15)", color: "#fca5a5", border: "none", fontSize: 12 }}>
            <i className="bi bi-box-arrow-left"></i> Keluar
          </button>
        </div>
      </aside>

      {/* ======== KONTEN UTAMA ======== */}
      <div className="flex-grow-1 d-flex flex-column" style={{ marginLeft: 0 }}>
        {/* Topbar */}
        <header className="app-header sticky-top bg-white shadow-sm d-flex align-items-center px-3 px-md-4 gap-3"
          style={{ height: 60, zIndex: 1030, marginLeft: 0 }}>
          {/* Toggle sidebar mobile */}
          <button
            className="btn btn-link text-secondary d-md-none p-1"
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka menu"
          >
            <i className="bi bi-list fs-4"></i>
          </button>

          {/* Spacer di desktop untuk kompensasi sidebar */}
          <div className="d-none d-md-block" style={{ width: 250 }}></div>

          {/* Judul halaman */}
          <span className="fw-semibold text-dark d-none d-md-block" style={{ fontSize: 15 }}>
            {NAV.find(n => pathname === n.href || (n.href !== "/admin" && pathname.startsWith(n.href)))?.label ?? "Dashboard"}
          </span>

          <div className="ms-auto d-flex align-items-center gap-2">
            <span className="badge bg-success-subtle text-success d-none d-sm-inline">
              <i className="bi bi-circle-fill" style={{ fontSize: 7 }}></i> Demo
            </span>
            <Link href="/admin/potensi/tambah"
              className="btn btn-sm btn-success d-flex align-items-center gap-1"
              style={{ fontSize: 12 }}>
              <i className="bi bi-plus-lg"></i>
              <span className="d-none d-sm-inline">Tambah Potensi</span>
            </Link>
          </div>
        </header>

        {/* Konten halaman */}
        <main className="flex-grow-1 p-3 p-md-4" style={{ marginLeft: 0 }}>
          <div style={{ marginLeft: 0 }} className="d-md-block">
            <style>{`
              @media (min-width: 768px) {
                main { margin-left: 250px !important; }
                .app-header { margin-left: 250px !important; }
              }
            `}</style>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
