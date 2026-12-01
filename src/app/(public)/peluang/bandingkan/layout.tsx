import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bandingkan Peluang Investasi",
  description: "Bandingkan 2–3 potensi investasi Kabupaten Jayapura secara berdampingan.",
};

export default function BandingkanLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
