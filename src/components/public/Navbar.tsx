"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-potensia-green-600 flex items-center justify-center shadow">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <span className="font-display font-bold text-potensia-green-600 text-lg leading-none">POTENSIA</span>
              <span className="block text-[10px] text-gray-400 leading-none">Kab. Jayapura</span>
            </div>
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-600 hover:text-potensia-green-600 transition-colors">
              Beranda
            </Link>
            <Link href="/peluang" className="text-sm font-medium text-gray-600 hover:text-potensia-green-600 transition-colors">
              Peluang Investasi
            </Link>
            <Link href="/peta" className="text-sm font-medium text-gray-600 hover:text-potensia-green-600 transition-colors">
              Peta Potensi
            </Link>
            <Link href="/chatbot" className="text-sm font-medium text-gray-600 hover:text-potensia-green-600 transition-colors">
              Tanya AI
            </Link>
            <Link href="/alur" className="text-sm font-medium text-gray-600 hover:text-potensia-green-600 transition-colors">
              Alur Sistem
            </Link>
            <Link href="/tentang" className="text-sm font-medium text-gray-600 hover:text-potensia-green-600 transition-colors">
              Tentang
            </Link>
            <Link
              href="/login"
              className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 bg-potensia-green-600 text-white text-sm font-semibold rounded-lg hover:bg-potensia-green-700 transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              Masuk Petugas
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Buka menu navigasi"
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden py-4 border-t border-gray-100 space-y-1">
            {[
              { href: "/", label: "Beranda" },
              { href: "/peluang", label: "Peluang Investasi" },
              { href: "/peta", label: "Peta Potensi" },
              { href: "/chatbot", label: "Tanya AI" },
              { href: "/alur", label: "Alur Sistem" },
              { href: "/tentang", label: "Tentang Prototipe" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-potensia-green-50 hover:text-potensia-green-700 transition-colors"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="block mx-3 mt-2 px-4 py-2.5 bg-potensia-green-600 text-white text-sm font-semibold rounded-lg text-center hover:bg-potensia-green-700 transition-colors"
            >
              Masuk Petugas / Admin
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
