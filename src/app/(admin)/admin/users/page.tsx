import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";
import UsersClient from "@/components/admin/UsersClient";

export const metadata: Metadata = {
  title: "Manajemen Pengguna",
};

export default function UsersPage() {
  return (
    <AdminShell>
      <UsersClient />
    </AdminShell>
  );
}
