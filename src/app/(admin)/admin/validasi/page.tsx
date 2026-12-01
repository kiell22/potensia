import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";
import ValidasiClient from "@/components/admin/ValidasiClient";
import { getPotensiAdmin } from "@/lib/data/potensi";

export const metadata: Metadata = {
  title: "Validasi Potensi",
};

export default async function ValidasiPage() {
  const data = await getPotensiAdmin();
  return (
    <AdminShell>
      <ValidasiClient initialData={data} />
    </AdminShell>
  );
}
