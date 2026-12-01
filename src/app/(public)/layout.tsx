import type { Metadata } from "next";
import "@/app/globals-public.css";

export const metadata: Metadata = {
  title: {
    default: "POTENSIA – Potensi & Peluang Investasi Kabupaten Jayapura",
    template: "%s – POTENSIA Kabupaten Jayapura",
  },
  description:
    "Satu Data, Satu Aplikasi, Sejuta Peluang Investasi – Platform pendataan dan promosi potensi investasi 19 distrik Kabupaten Jayapura berbasis AI.",
  keywords: ["investasi", "Jayapura", "Papua", "potensi", "DPMPTSP"],
  icons: {
    icon: "/assets/logo-kab.png",
    shortcut: "/assets/logo-kab.png",
    apple: "/assets/logo-kab.png",
  },
  openGraph: {
    title: "POTENSIA – Peluang Investasi Kabupaten Jayapura",
    description: "Platform pendataan dan promosi potensi investasi berbasis AI.",
    type: "website",
    images: [{ url: "/assets/logo-kab.png" }],
  },
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        {/* Bootstrap Icons */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        />
      </head>
      <body className="font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
