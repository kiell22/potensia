import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";
import FormTambahPotensi from "@/components/admin/FormTambahPotensi";

export const metadata: Metadata = {
  title: "Tambah Potensi",
};

export default function TambahPotensiPage() {
  return (
    <AdminShell>
      <FormTambahPotensi />
    </AdminShell>
  );
}
