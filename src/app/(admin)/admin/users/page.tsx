"use client";
import { useState, useEffect, useCallback } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { DISTRIK } from "@/lib/data/mock-data";

interface User {
  id: string;
  email: string;
  nama_lengkap: string;
  peran: "admin" | "pendata";
  created_at: string;
  distrik: { nama: string } | null;
}

const INIT_FORM = { email: "", password: "", nama_lengkap: "", peran: "pendata" as "admin" | "pendata", distrik_id: "" };

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(INIT_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showPass, setShowPass] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data.users ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, distrik_id: form.distrik_id || null }),
    });
    const data = await res.json();
    setSubmitting(false);

    if (!res.ok) {
      setError(data.error ?? "Gagal membuat user.");
      return;
    }
    setSuccess(`User ${data.email} berhasil dibuat.`);
    setForm(INIT_FORM);
    setShowForm(false);
    fetchUsers();
  }

  async function handleDelete(userId: string, nama: string) {
    if (!confirm(`Hapus user "${nama}"? Tindakan ini tidak dapat dibatalkan.`)) return;
    setDeletingId(userId);
    const res = await fetch("/api/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId }),
    });
    const data = await res.json();
    setDeletingId(null);
    if (!res.ok) { setError(data.error); return; }
    setSuccess("User berhasil dihapus.");
    fetchUsers();
  }

  return (
    <AdminShell>
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 22 }}>
            Manajemen User
          </h1>
          <p className="text-muted mb-0" style={{ fontSize: 13 }}>
            Kelola akun petugas dan admin DPMPTSP
          </p>
        </div>
        <button
          className="btn btn-sm d-flex align-items-center gap-1"
          style={{ background: "#1a5c38", color: "#fff", fontSize: 13 }}
          onClick={() => { setShowForm(!showForm); setError(null); setSuccess(null); }}
        >
          <i className={`bi ${showForm ? "bi-x-lg" : "bi-person-plus-fill"}`} />
          {showForm ? "Batal" : "Tambah User"}
        </button>
      </div>

      {/* Alert */}
      {error && (
        <div className="alert alert-danger d-flex align-items-center gap-2 py-2" style={{ fontSize: 13 }}>
          <i className="bi bi-exclamation-circle-fill" /> {error}
          <button className="btn-close ms-auto" style={{ fontSize: 11 }} onClick={() => setError(null)} />
        </div>
      )}
      {success && (
        <div className="alert alert-success d-flex align-items-center gap-2 py-2" style={{ fontSize: 13 }}>
          <i className="bi bi-check-circle-fill" /> {success}
          <button className="btn-close ms-auto" style={{ fontSize: 11 }} onClick={() => setSuccess(null)} />
        </div>
      )}

      {/* Form tambah user */}
      {showForm && (
        <div className="card mb-4">
          <div className="card-header d-flex align-items-center gap-2">
            <i className="bi bi-person-plus-fill text-success" />
            <span className="fw-semibold" style={{ fontSize: 14 }}>Tambah User Baru</span>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" style={{ fontSize: 13 }}>Nama Lengkap <span className="text-danger">*</span></label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Contoh: Ahmad Yusuf"
                    value={form.nama_lengkap}
                    onChange={e => setForm(f => ({ ...f, nama_lengkap: e.target.value }))}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label" style={{ fontSize: 13 }}>Email <span className="text-danger">*</span></label>
                  <input
                    type="email"
                    className="form-control form-control-sm"
                    placeholder="petugas@jayapurakab.go.id"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label" style={{ fontSize: 13 }}>Password <span className="text-danger">*</span></label>
                  <div className="input-group input-group-sm">
                    <input
                      type={showPass ? "text" : "password"}
                      className="form-control form-control-sm"
                      placeholder="Min. 8 karakter"
                      value={form.password}
                      onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                      required
                      minLength={8}
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => setShowPass(!showPass)}
                    >
                      <i className={`bi ${showPass ? "bi-eye-slash" : "bi-eye"}`} />
                    </button>
                  </div>
                </div>
                <div className="col-md-3">
                  <label className="form-label" style={{ fontSize: 13 }}>Peran <span className="text-danger">*</span></label>
                  <select
                    className="form-select form-select-sm"
                    value={form.peran}
                    onChange={e => setForm(f => ({ ...f, peran: e.target.value as "admin" | "pendata" }))}
                  >
                    <option value="pendata">Pendata Lapangan</option>
                    <option value="admin">Admin DPMPTSP</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label" style={{ fontSize: 13 }}>Distrik (opsional)</label>
                  <select
                    className="form-select form-select-sm"
                    value={form.distrik_id}
                    onChange={e => setForm(f => ({ ...f, distrik_id: e.target.value }))}
                  >
                    <option value="">-- Semua Distrik --</option>
                    {DISTRIK.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>

              <div className="mt-3 d-flex gap-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-sm d-flex align-items-center gap-1"
                  style={{ background: "#1a5c38", color: "#fff", fontSize: 13 }}
                >
                  {submitting ? (
                    <span className="spinner-border spinner-border-sm" />
                  ) : <i className="bi bi-person-check-fill" />}
                  {submitting ? "Menyimpan..." : "Buat User"}
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  style={{ fontSize: 13 }}
                  onClick={() => { setShowForm(false); setForm(INIT_FORM); setError(null); }}
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Tabel user */}
      <div className="card">
        <div className="card-header d-flex align-items-center justify-content-between">
          <span className="fw-semibold" style={{ fontSize: 14 }}>
            <i className="bi bi-people-fill me-2 text-success" />
            Daftar User ({users.length})
          </span>
          <button className="btn btn-sm btn-outline-secondary" style={{ fontSize: 12 }} onClick={fetchUsers}>
            <i className="bi bi-arrow-clockwise" />
          </button>
        </div>
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success" role="status" />
              <p className="text-muted mt-2" style={{ fontSize: 13 }}>Memuat data user...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-people fs-1 d-block mb-2 opacity-25" />
              <p style={{ fontSize: 13 }}>
                {process.env.NEXT_PUBLIC_SUPABASE_URL === "https://your-project.supabase.co"
                  ? "Supabase belum dikonfigurasi. Isi .env.local terlebih dahulu."
                  : "Belum ada user. Klik \"Tambah User\" untuk membuat akun pertama."}
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0" style={{ fontSize: 13 }}>
                <thead className="table-light">
                  <tr>
                    <th>Nama</th>
                    <th>Email</th>
                    <th>Peran</th>
                    <th>Distrik</th>
                    <th>Dibuat</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div
                            className="rounded-circle d-flex align-items-center justify-content-center text-white flex-shrink-0"
                            style={{ width: 32, height: 32, background: u.peran === "admin" ? "#1a5c38" : "#1a4a7a", fontSize: 13, fontWeight: 700 }}
                          >
                            {u.nama_lengkap.charAt(0).toUpperCase()}
                          </div>
                          <span className="fw-medium">{u.nama_lengkap}</span>
                        </div>
                      </td>
                      <td className="text-muted">{u.email}</td>
                      <td>
                        <span className={`badge ${u.peran === "admin" ? "bg-success" : "bg-primary"}`} style={{ fontSize: 11 }}>
                          <i className={`bi ${u.peran === "admin" ? "bi-shield-fill-check" : "bi-person-badge-fill"} me-1`} />
                          {u.peran === "admin" ? "Admin" : "Pendata"}
                        </span>
                      </td>
                      <td className="text-muted">{u.distrik?.nama ?? "-"}</td>
                      <td className="text-muted">
                        {new Date(u.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1"
                          style={{ fontSize: 11 }}
                          disabled={deletingId === u.id}
                          onClick={() => handleDelete(u.id, u.nama_lengkap)}
                        >
                          {deletingId === u.id
                            ? <span className="spinner-border spinner-border-sm" />
                            : <i className="bi bi-trash3" />}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="alert alert-info d-flex gap-2 mt-3 py-2" style={{ fontSize: 12 }}>
        <i className="bi bi-info-circle-fill flex-shrink-0 mt-0.5" />
        <div>
          User yang dibuat langsung aktif dan bisa login di halaman <strong>/login</strong> menggunakan email dan password.
          Password dapat diubah oleh user melalui Supabase Dashboard.
        </div>
      </div>
    </AdminShell>
  );
}
