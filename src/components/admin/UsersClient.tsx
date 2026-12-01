"use client";
import { useState, useEffect, useCallback } from "react";
import { DISTRIK } from "@/lib/data/mock-data";

interface User {
  id: string;
  email: string;
  nama_lengkap: string;
  peran: "admin" | "pendata";
  created_at: string;
  distrik: { nama: string } | null;
}

const INIT_FORM = {
  email: "", password: "", nama_lengkap: "",
  peran: "pendata" as "admin" | "pendata", distrik_id: "",
};

export default function UsersClient() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(INIT_FORM);
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [cari, setCari] = useState("");

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data.users ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const filtered = users.filter(u =>
    u.nama_lengkap.toLowerCase().includes(cari.toLowerCase()) ||
    u.email.toLowerCase().includes(cari.toLowerCase())
  );

  async function handleTambah(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, distrik_id: form.distrik_id || null }),
    });
    const data = await res.json();
    setSubmitting(false);
    if (!res.ok) { setError(data.error ?? "Gagal membuat user."); return; }
    setSuccess(`User ${data.email} berhasil dibuat.`);
    setForm(INIT_FORM);
    setModal(false);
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
    <>
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 22 }}>
            Manajemen Pengguna
          </h1>
          <p className="text-muted small mb-0">{users.length} pengguna terdaftar</p>
        </div>
        <button onClick={() => { setModal(true); setError(null); }}
          className="btn btn-success d-flex align-items-center gap-2">
          <i className="bi bi-person-plus-fill"></i> Tambah Pengguna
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

      {/* Stat cards */}
      <div className="row g-3 mb-4">
        {[
          { label: "Total Pengguna", nilai: users.length, ikon: "bi-people-fill", bg: "#1a5c38" },
          { label: "Admin", nilai: users.filter(u => u.peran === "admin").length, ikon: "bi-person-badge-fill", bg: "#1a4a7a" },
          { label: "Pendata", nilai: users.filter(u => u.peran === "pendata").length, ikon: "bi-person-workspace", bg: "#b45309" },
        ].map(({ label, nilai, ikon, bg }) => (
          <div key={label} className="col-6 col-xl-4">
            <div className="card border-0 shadow-sm" style={{ background: bg }}>
              <div className="card-body d-flex align-items-center gap-3 py-3">
                <i className={`bi ${ikon} fs-3 text-white opacity-75`}></i>
                <div>
                  <div className="text-white fw-bold" style={{ fontSize: 22, fontFamily: "Plus Jakarta Sans" }}>{nilai}</div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>{label}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body py-2 d-flex align-items-center justify-content-between gap-2">
          <div className="input-group input-group-sm" style={{ maxWidth: 300 }}>
            <span className="input-group-text bg-white border-end-0">
              <i className="bi bi-search text-muted"></i>
            </span>
            <input type="search" className="form-control border-start-0" placeholder="Cari nama atau email..."
              value={cari} onChange={e => setCari(e.target.value)} />
          </div>
          <button className="btn btn-sm btn-outline-secondary" onClick={fetchUsers}>
            <i className="bi bi-arrow-clockwise"></i>
          </button>
        </div>
      </div>

      {/* Tabel */}
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success" role="status" />
              <p className="text-muted mt-2" style={{ fontSize: 13 }}>Memuat data pengguna...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-people fs-1 d-block mb-2 opacity-25" />
              <p style={{ fontSize: 13 }}>
                {users.length === 0
                  ? "Belum ada pengguna. Klik \"Tambah Pengguna\" untuk membuat akun pertama."
                  : "Tidak ada pengguna yang cocok dengan pencarian."}
              </p>
            </div>
          ) : (
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-3" style={{ fontSize: 12 }}>#</th>
                  <th style={{ fontSize: 12 }}>Pengguna</th>
                  <th style={{ fontSize: 12 }}>Email</th>
                  <th style={{ fontSize: 12 }}>Peran</th>
                  <th style={{ fontSize: 12 }}>Distrik</th>
                  <th style={{ fontSize: 12 }}>Bergabung</th>
                  <th style={{ fontSize: 12 }}></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => (
                  <tr key={u.id}>
                    <td className="ps-3 text-muted" style={{ fontSize: 12 }}>{i + 1}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
                          style={{ width: 34, height: 34, fontSize: 13, background: u.peran === "admin" ? "#1a5c38" : "#1a4a7a" }}>
                          {u.nama_lengkap.charAt(0).toUpperCase()}
                        </div>
                        <span className="fw-medium" style={{ fontSize: 13 }}>{u.nama_lengkap}</span>
                      </div>
                    </td>
                    <td><span className="text-muted" style={{ fontSize: 12 }}>{u.email}</span></td>
                    <td>
                      <span className={`badge ${u.peran === "admin" ? "bg-success" : "bg-primary"}`} style={{ fontSize: 10 }}>
                        <i className={`bi ${u.peran === "admin" ? "bi-shield-fill-check" : "bi-person-badge-fill"} me-1`}></i>
                        {u.peran === "admin" ? "Admin" : "Pendata"}
                      </span>
                    </td>
                    <td><span className="text-muted" style={{ fontSize: 12 }}>{u.distrik?.nama ?? "-"}</span></td>
                    <td>
                      <span className="text-muted" style={{ fontSize: 12 }}>
                        {new Date(u.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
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
          )}
        </div>
      </div>

      {/* Info */}
      <div className="alert alert-info d-flex gap-2 mt-3 py-2" style={{ fontSize: 12 }}>
        <i className="bi bi-info-circle-fill flex-shrink-0" />
        <div>
          User yang dibuat langsung aktif dan bisa login di <strong>/login</strong> menggunakan email dan password.
        </div>
      </div>

      {/* Modal tambah */}
      {modal && (
        <>
          <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={() => setModal(false)} />
          <div className="modal show d-block" style={{ zIndex: 1055 }} role="dialog" aria-modal="true">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg">
                <div className="modal-header">
                  <h5 className="modal-title fw-bold" style={{ fontFamily: "Plus Jakarta Sans" }}>
                    Tambah Pengguna Baru
                  </h5>
                  <button className="btn-close" onClick={() => setModal(false)} />
                </div>
                <form onSubmit={handleTambah}>
                  <div className="modal-body">
                    {error && (
                      <div className="alert alert-danger py-2" style={{ fontSize: 13 }}>
                        <i className="bi bi-exclamation-circle-fill me-2" />{error}
                      </div>
                    )}
                    <div className="mb-3">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>
                        Nama Lengkap <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" placeholder="cth: Budi Santoso"
                        value={form.nama_lengkap}
                        onChange={e => setForm(f => ({ ...f, nama_lengkap: e.target.value }))}
                        required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>
                        Email <span className="text-danger">*</span>
                      </label>
                      <input type="email" className="form-control" placeholder="email@dpmptsp-jayapura.go.id"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>
                        Password <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <input
                          type={showPass ? "text" : "password"}
                          className="form-control"
                          placeholder="Min. 8 karakter"
                          value={form.password}
                          onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                          required minLength={8}
                        />
                        <button type="button" className="btn btn-outline-secondary"
                          onClick={() => setShowPass(!showPass)}>
                          <i className={`bi ${showPass ? "bi-eye-slash" : "bi-eye"}`} />
                        </button>
                      </div>
                    </div>
                    <div className="row g-3">
                      <div className="col-6">
                        <label className="form-label fw-semibold" style={{ fontSize: 13 }}>
                          Peran <span className="text-danger">*</span>
                        </label>
                        <select className="form-select" value={form.peran}
                          onChange={e => setForm(f => ({ ...f, peran: e.target.value as "admin" | "pendata" }))}>
                          <option value="pendata">Pendata Lapangan</option>
                          <option value="admin">Admin DPMPTSP</option>
                        </select>
                      </div>
                      <div className="col-6">
                        <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Distrik (opsional)</label>
                        <select className="form-select" value={form.distrik_id}
                          onChange={e => setForm(f => ({ ...f, distrik_id: e.target.value }))}>
                          <option value="">-- Semua Distrik --</option>
                          {DISTRIK.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-outline-secondary"
                      onClick={() => { setModal(false); setError(null); setForm(INIT_FORM); }}>
                      Batal
                    </button>
                    <button type="submit" disabled={submitting}
                      className="btn btn-success d-flex align-items-center gap-2">
                      {submitting
                        ? <><span className="spinner-border spinner-border-sm" /> Menyimpan...</>
                        : <><i className="bi bi-person-check-fill"></i> Buat Pengguna</>}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
