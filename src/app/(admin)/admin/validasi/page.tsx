import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";
import ValidasiClient from "@/components/admin/ValidasiClient";

export const metadata: Metadata = {
  title: "Validasi Potensi",
};

export default function ValidasiPage() {
  return (
    <AdminShell>
      <ValidasiClient />
    </AdminShell>
  );
}
