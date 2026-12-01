import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";
import DaftarPotensiClient from "@/components/admin/DaftarPotensiClient";

export const metadata: Metadata = {
  title: "Data Potensi",
};

export default function DaftarPotensiPage() {
  return (
    <AdminShell>
      <DaftarPotensiClient />
    </AdminShell>
  );
}
