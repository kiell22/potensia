import type { Metadata } from "next";
import "@/app/globals-admin.css";

export const metadata: Metadata = {
  title: {
    default: "POTENSIA Admin – Kabupaten Jayapura",
    template: "%s – POTENSIA Admin",
  },
  description: "Portal petugas dan admin DPMPTSP Kabupaten Jayapura",
  icons: {
    icon: "/assets/logo-kab.png",
    shortcut: "/assets/logo-kab.png",
    apple: "/assets/logo-kab.png",
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        {/* Bootstrap 5 */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          crossOrigin="anonymous"
        />
        {/* Bootstrap Icons */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        />
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "Inter, sans-serif", backgroundColor: "#f4f6f9" }}>
        {children}
        {/* Bootstrap JS bundle */}
        <script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
          crossOrigin="anonymous"
          async
        />
      </body>
    </html>
  );
}
