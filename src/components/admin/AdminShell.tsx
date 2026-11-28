"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { getDemoSession, clearDemoSession, type DemoSession } from "@/lib/auth/demo-auth";

const NAV_ADMIN = [
  { href: "/admin", icon: "bi-speedometer2", label: "Dashboard" },
  { href: "/admin/potensi", icon: "bi-geo-alt", label: "Data Potensi" },
  { href: "/admin/validasi", icon: "bi-check2-circle", label: "Validasi & Publikasi" },
  { href: "/admin/users", icon: "bi-people-fill", label: "Manajemen User" },
];

const NAV_PENDATA = [
  { href: "/admin", icon: "bi-speedometer2", label: "Dashboard" },
  { href: "/admin/potensi", icon: "bi-geo-alt", label: "Data Potensi Saya" },
  { href: "/admin/potensi/tambah", icon: "bi-plus-circle", label: "Tambah Potensi" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState<DemoSession | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const s = getDemoSession();
    if (!s) { router.replace("/login"); return; }
    setSession(s);
  }, [router]);

  function logout() {
    clearDemoSession();
    router.push("/login");
  }

  if (!session) {
    return (
      <div className="d-flex align-items-center justify-content-center vh-100">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Memuat...</span>
        </div>
      </div>
    );
  }

  const navItems = session.role === "admin" ? NAV_ADMIN : NAV_PENDATA;

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="d-lg-none position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 1040 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`main-sidebar d-flex flex-column flex-shrink-0 position-fixed top-0 start-0 h-100 ${sidebarOpen ? "" : "d-none d-lg-flex"}`}
        style={{ width: 250, zIndex: 1045 }}
      >
        {/* Brand */}
        <div className="sidebar-brand p-3 d-flex align-items-center gap-2">
          <div className="rounded-2 d-flex align-items-center justify-content-center" style={{ width: 36, height: 36, background: "rgba(201,162,39,0.3)" }}>
            <i className="bi bi-geo-alt-fill text-warning fs-5" />
          </div>
          <div>
            <div className="fw-bold text-white" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 16 }}>POTENSIA</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)" }}>DPMPTSP Kab. Jayapura</div>
          </div>
          <button className="btn btn-sm ms-auto d-lg-none text-white" onClick={() => setSidebarOpen(false)} aria-label="Tutup sidebar">
            <i className="bi bi-x-lg" />
          </button>
        </div>

        {/* Role badge */}
        <div className="px-3 pb-3">
          <div className="rounded-2 px-2 py-1 d-flex align-items-center gap-2" style={{ background: "rgba(255,255,255,0.08)" }}>
            <i className={`bi ${session.role === "admin" ? "bi-shield-check" : "bi-person-badge"} text-warning`} />
            <div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>{session.role === "admin" ? "Admin DPMPTSP" : "Pendata Lapangan"}</div>
              <div style={{ fontSize: 12, color: "#fff", fontWeight: 600 }}>{session.nama}</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-grow-1 px-2">
          <ul className="nav nav-sidebar flex-column gap-1">
            {navItems.map(item => (
              <li key={item.href} className="nav-item">
                <Link
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`nav-link d-flex align-items-center gap-2 ${pathname === item.href ? "active" : ""}`}
                >
                  <i className={`bi ${item.icon}`} style={{ fontSize: 16 }} />
                  <span style={{ fontSize: 14 }}>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <hr style={{ borderColor: "rgba(255,255,255,0.1)", margin: "12px 8px" }} />

          <ul className="nav nav-sidebar flex-column gap-1">
            <li className="nav-item">
              <Link href="/peta" target="_blank" className="nav-link d-flex align-items-center gap-2">
                <i className="bi bi-map" style={{ fontSize: 16 }} />
                <span style={{ fontSize: 14 }}>Peta Publik</span>
                <i className="bi bi-box-arrow-up-right ms-auto" style={{ fontSize: 11, opacity: 0.5 }} />
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/alur" target="_blank" className="nav-link d-flex align-items-center gap-2">
                <i className="bi bi-diagram-3" style={{ fontSize: 16 }} />
                <span style={{ fontSize: 14 }}>Alur Sistem</span>
              </Link>
            </li>
          </ul>
        </nav>

        {/* Logout */}
        <div className="p-3 border-top" style={{ borderColor: "rgba(255,255,255,0.1) !important" }}>
          <button onClick={logout} className="btn btn-sm w-100 d-flex align-items-center gap-2 text-white" style={{ background: "rgba(255,255,255,0.08)", border: "none" }}>
            <i className="bi bi-box-arrow-left" />
            <span style={{ fontSize: 13 }}>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Konten utama */}
      <div className="flex-grow-1 d-flex flex-column" style={{ marginLeft: 0, minWidth: 0 }}>
        {/* Topbar */}
        <header className="app-header d-flex align-items-center px-3 px-lg-4 gap-3" style={{ height: 56, position: "sticky", top: 0, zIndex: 1030 }}>
          <button
            className="btn btn-sm d-lg-none"
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka sidebar"
          >
            <i className="bi bi-list fs-5" />
          </button>
          {/* Spacer untuk desktop */}
          <div className="d-none d-lg-block" style={{ width: 250 }} />

          <div className="d-flex align-items-center gap-2 ms-auto">
            <Link href="/" target="_blank" className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1" style={{ fontSize: 12 }}>
              <i className="bi bi-globe2" />
              <span className="d-none d-sm-inline">Halaman Publik</span>
            </Link>
            <div className="d-flex align-items-center gap-2 px-2 py-1 rounded-2" style={{ background: "#f8fafc" }}>
              <div className="rounded-circle d-flex align-items-center justify-content-center text-white" style={{ width: 28, height: 28, background: "#1a5c38", fontSize: 12 }}>
                {session.nama.charAt(0)}
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, color: "#374151" }} className="d-none d-sm-inline">{session.nama.split(" ")[0]}</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-grow-1 p-3 p-lg-4" style={{ background: "#f8fafc", marginLeft: 0 }}>
          <div className="d-none d-lg-block" style={{ marginLeft: 250 }}>
            {children}
          </div>
          <div className="d-lg-none">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
