import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-potensia-green-dark text-white mt-16">
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 48" className="w-full h-12 fill-white">
          <path d="M0,0 C360,48 1080,48 1440,0 L1440,0 L0,0 Z" />
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <img
                src="/assets/logo-kab.png"
                alt="Logo Kabupaten Jayapura"
                className="h-10 w-auto flex-shrink-0"
              />
              <span className="font-display font-bold text-xl">POTENSIA</span>
            </div>
            <p className="text-green-200 text-sm leading-relaxed">
              Satu Data, Satu Aplikasi,<br />Sejuta Peluang Investasi
            </p>
            <p className="text-green-300 text-xs mt-3">
              DPMPTSP Kabupaten Jayapura<br />Jl. Sentani–Depapre, Papua
            </p>
          </div>
          {/* Investor */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-green-300 mb-3">Investor</h4>
            <ul className="space-y-2">
              {[
                ["Peluang Investasi",   "/peluang"],
                ["Peta Potensi",        "/peta"],
                ["Bandingkan Peluang",  "/peluang/bandingkan"],
                ["Tanya AI",            "/chatbot"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-green-200 text-sm hover:text-white transition-colors flex items-center gap-1.5">
                    <i className="bi bi-chevron-right text-green-500 text-xs" aria-hidden="true"></i>{label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Petugas */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-green-300 mb-3">Petugas</h4>
            <ul className="space-y-2">
              {[
                ["Login Petugas",   "/login"],
                ["Tambah Potensi",  "/admin/potensi/tambah"],
                ["Dashboard",       "/admin"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-green-200 text-sm hover:text-white transition-colors flex items-center gap-1.5">
                    <i className="bi bi-chevron-right text-green-500 text-xs" aria-hidden="true"></i>{label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Informasi */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-green-300 mb-3">Informasi</h4>
            <ul className="space-y-2">
              {[
                ["Alur Sistem",        "/alur"],
                ["Tentang Prototipe",  "/tentang"],
                ["Design System",      "/design-system"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-green-200 text-sm hover:text-white transition-colors flex items-center gap-1.5">
                    <i className="bi bi-chevron-right text-green-500 text-xs" aria-hidden="true"></i>{label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-green-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-green-400">
          <span>
            &copy; 2026 POTENSIA – DPMPTSP Kabupaten Jayapura.{" "}
            <span className="text-potensia-gold">Prototipe Lomba Inovasi Teknologi 2026.</span>
          </span>
          <span className="flex items-center gap-1.5">
            <i className="bi bi-circle-fill text-green-500 text-[8px] animate-pulse" aria-hidden="true"></i>
            Data contoh – bukan data resmi pemerintah
          </span>
        </div>
      </div>
    </footer>
  );
}
