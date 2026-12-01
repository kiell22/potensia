"use client";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/",           label: "Beranda",           ikon: "bi-house" },
  { href: "/peluang",    label: "Peluang Investasi",  ikon: "bi-briefcase" },
  { href: "/peta",       label: "Peta Potensi",       ikon: "bi-map" },
  { href: "/chatbot",    label: "Tanya AI",           ikon: "bi-chat-dots" },
  { href: "/alur",       label: "Alur Sistem",        ikon: "bi-diagram-3" },
  { href: "/tentang",    label: "Tentang",            ikon: "bi-info-circle" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <img
              src="/assets/logo-kab.png"
              alt="Logo Kabupaten Jayapura"
              className="h-10 w-auto flex-shrink-0"
            />
            <div>
              <span className="font-display font-bold text-potensia-green-600 text-lg leading-none">POTENSIA</span>
              <span className="block text-[10px] text-gray-400 leading-none">Kab. Jayapura</span>
            </div>
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={href} href={href}
                className="text-sm font-medium text-gray-600 hover:text-potensia-green-600 transition-colors">
                {label}
              </Link>
            ))}
            <Link href="/login"
              className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 bg-potensia-green-600 text-white text-sm font-semibold rounded-lg hover:bg-potensia-green-700 transition-colors shadow-sm">
              <i className="bi bi-box-arrow-in-right" aria-hidden="true"></i>
              Masuk Petugas
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Buka menu navigasi" aria-expanded={open}>
            <i className={`bi ${open ? "bi-x-lg" : "bi-list"} text-xl`} aria-hidden="true"></i>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden py-4 border-t border-gray-100 space-y-1">
            {NAV_LINKS.map(({ href, label, ikon }) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-potensia-green-50 hover:text-potensia-green-700 transition-colors">
                <i className={`bi ${ikon} text-base text-gray-400`} aria-hidden="true"></i>
                {label}
              </Link>
            ))}
            <Link href="/login" onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 mx-3 mt-2 px-4 py-2.5 bg-potensia-green-600 text-white text-sm font-semibold rounded-xl hover:bg-potensia-green-700 transition-colors">
              <i className="bi bi-box-arrow-in-right" aria-hidden="true"></i>
              Masuk Petugas / Admin
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
