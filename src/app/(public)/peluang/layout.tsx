import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Peluang Investasi",
  description:
    "Jelajahi dan bandingkan peluang investasi di 19 distrik Kabupaten Jayapura berdasarkan sektor, distrik, dan skor kelayakan.",
};

export default function PeluangLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
