import type { Metadata } from "next";
import "../globals-public.css";

export const metadata: Metadata = {
  title: "POTENSIA – Potensi & Peluang Investasi Kabupaten Jayapura",
  description:
    "Satu Data, Satu Aplikasi, Sejuta Peluang Investasi – Platform pendataan dan promosi potensi investasi 19 distrik Kabupaten Jayapura berbasis AI.",
  keywords: ["investasi","Jayapura","Papua","potensi","DPMPTSP"],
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
      </head>
      <body className="font-sans antialiased bg-white text-gray-900">{children}</body>
    </html>
  );
}
