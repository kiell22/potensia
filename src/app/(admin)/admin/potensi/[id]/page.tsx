import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";
import DetailPotensiAdmin from "@/components/admin/DetailPotensiAdmin";

export const metadata: Metadata = {
  title: "Detail Potensi",
};

export default async function DetailPotensiPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <AdminShell>
      <DetailPotensiAdmin id={id} />
    </AdminShell>
  );
}
