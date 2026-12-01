import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Masuk Petugas",
  description: "Login portal petugas dan admin DPMPTSP Kabupaten Jayapura.",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
