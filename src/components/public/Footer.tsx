import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-potensia-green-dark text-white mt-16">
      {/* Wave divider */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 48" className="w-full h-12 fill-white">
          <path d="M0,0 C360,48 1080,48 1440,0 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-lg bg-potensia-gold flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="font-display font-bold text-xl">POTENSIA</span>
            </div>
            <p className="text-green-200 text-sm leading-relaxed">
              Satu Data, Satu Aplikasi,<br />Sejuta Peluang Investasi
            </p>
            <p className="text-green-300 text-xs mt-3">
              DPMPTSP Kabupaten Jayapura<br />
              Jl. Sentani–Depapre, Papua
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-green-300 mb-3">Investor</h4>
            <ul className="space-y-2">
              {[
                ["Peluang Investasi", "/peluang"],
                ["Peta Potensi", "/peta"],
                ["Bandingkan Peluang", "/peluang/bandingkan"],
                ["Tanya AI", "/chatbot"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-green-200 text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-green-300 mb-3">Petugas</h4>
            <ul className="space-y-2">
              {[
                ["Login Petugas", "/login"],
                ["Tambah Potensi", "/admin/potensi/tambah"],
                ["Dashboard", "/admin"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-green-200 text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-green-300 mb-3">Informasi</h4>
            <ul className="space-y-2">
              {[
                ["Alur Sistem", "/alur"],
                ["Tentang Prototipe", "/tentang"],
                ["Design System", "/design-system"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-green-200 text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-green-800 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-green-400">
            <span>
              © 2026 POTENSIA – DPMPTSP Kabupaten Jayapura.{" "}
              <span className="text-potensia-gold">Prototipe Lomba Inovasi Teknologi 2026.</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              Data contoh – bukan data resmi pemerintah
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
