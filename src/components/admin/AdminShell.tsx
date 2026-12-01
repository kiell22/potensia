"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

const NAV = [
  { href: "/admin",              label: "Dashboard",         ikon: "bi-speedometer2" },
  { href: "/admin/potensi",      label: "Data Potensi",      ikon: "bi-clipboard-data" },
  { href: "/admin/validasi",     label: "Validasi",          ikon: "bi-check2-square" },
  { href: "/admin/users",        label: "Pengguna",          ikon: "bi-people",         adminOnly: true },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router   = useRouter();
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [role, setRole] = useState<string>("pendata");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) { router.replace("/login"); return; }
      setUser(data.user);
      setRole((data.user.user_metadata?.role as string) ?? "pendata");
    });
  }, [router]);

  const keluar = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  };

  const session = user !== undefined ? (user ? { nama: user.user_metadata?.nama ?? user.email ?? "", role } : null) : null;

  if (user === undefined || !session) return (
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

        {/* Navigasi */}
        <nav className="nav flex-column px-2 mt-2 flex-grow-1" aria-label="Menu admin">
          {NAV.filter(n => !n.adminOnly || role === "admin").map(({ href, label, ikon }) => {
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
            {/* Dropdown profil */}
            <div className="position-relative">
              <button
                onClick={() => setDropdownOpen(o => !o)}
                className="btn btn-sm d-flex align-items-center gap-2 px-2 py-1 rounded-3 border"
                style={{ fontSize: 13, borderColor: "#e2e8f0", background: "#f8fafc" }}
              >
                <div className="rounded-circle d-flex align-items-center justify-content-center bg-success text-white"
                  style={{ width: 28, height: 28, fontSize: 13, flexShrink: 0 }}>
                  <i className={`bi ${role === "admin" ? "bi-person-badge-fill" : "bi-person-workspace"}`}></i>
                </div>
                <div className="d-none d-sm-block text-start" style={{ lineHeight: 1.2 }}>
                  <div className="fw-semibold text-dark" style={{ fontSize: 12 }}>{session.nama}</div>
                  <div className="text-muted" style={{ fontSize: 10 }}>{role === "admin" ? "Admin" : "Pendata"}</div>
                </div>
                <i className="bi bi-chevron-down text-muted" style={{ fontSize: 10 }}></i>
              </button>

              {dropdownOpen && (
                <>
                  <div className="position-fixed top-0 start-0 w-100 h-100" style={{ zIndex: 1040 }}
                    onClick={() => setDropdownOpen(false)} />
                  <div className="position-absolute end-0 mt-1 bg-white rounded-3 shadow border"
                    style={{ minWidth: 200, zIndex: 1050, top: "100%" }}>
                    <div className="px-3 py-2 border-bottom">
                      <div className="fw-semibold" style={{ fontSize: 13 }}>{session.nama}</div>
                      <div className="text-muted" style={{ fontSize: 11 }}>{session.nama.includes("@") ? session.nama : ""}</div>
                      <span className={`badge ${role === "admin" ? "bg-warning text-dark" : "bg-info"}`} style={{ fontSize: 10 }}>
                        {role === "admin" ? "Admin" : "Pendata"}
                      </span>
                    </div>
                      <div className="py-1">
                      </div>
                    <div className="border-top py-1">
                      <button onClick={() => { setDropdownOpen(false); keluar(); }}
                        className="dropdown-item d-flex align-items-center gap-2 px-3 py-2 text-danger"
                        style={{ fontSize: 13 }}>
                        <i className="bi bi-box-arrow-left"></i> Keluar
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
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
