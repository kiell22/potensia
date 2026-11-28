"use client";
import { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { POTENSI_DATA, formatRupiah } from "@/lib/data/mock-data";
import Link from "next/link";

// Simulasi data menunggu validasi
const ANTRIAN = POTENSI_DATA.slice(0, 5).map((p, i) => ({
  ...p,
  status: i < 2 ? "diajukan" : i < 4 ? "tervalidasi" : "draft",
}));

export default function ValidasiPage() {
  const [items, setItems] = useState(ANTRIAN);
  const [toast, setToast] = useState<string | null>(null);

  function ubahStatus(id: string, status: string) {
    setItems(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    const label = status === "tervalidasi" ? "divalidasi" : status === "dipublikasikan" ? "dipublikasikan" : "dikembalikan";
    setToast(`Potensi berhasil ${label}!`);
    setTimeout(() => setToast(null), 2500);
  }

  const diajukan = items.filter(p => p.status === "diajukan");
  const tervalidasi = items.filter(p => p.status === "tervalidasi");

  return (
    <AdminShell>
      {/* Toast */}
      {toast && (
        <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 9999 }}>
          <div className="toast show align-items-center text-white border-0" style={{ background: "#1a5c38" }} role="alert">
            <div className="d-flex">
              <div className="toast-body d-flex align-items-center gap-2">
                <i className="bi bi-check-circle-fill" /> {toast}
              </div>
              <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => setToast(null)} />
            </div>
          </div>
        </div>
      )}

      <div className="mb-4">
        <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 22 }}>Validasi &amp; Publikasi</h1>
        <p className="text-muted mb-0" style={{ fontSize: 13 }}>Tinjau data yang diajukan pendata sebelum dipublikasikan</p>
      </div>

      {/* Alur validasi info */}
      <div className="alert d-flex align-items-center gap-3 mb-4" style={{ background: "#f0f9f4", border: "1px solid #bbf7d0" }}>
        <i className="bi bi-info-circle-fill text-success fs-5" />
        <div style={{ fontSize: 13 }}>
          <strong>Alur:</strong> Pendata mengajukan → Admin memvalidasi → Admin mempublikasikan → Tampil di halaman publik
        </div>
      </div>

      {/* Menunggu validasi */}
      <div className="card mb-4">
        <div className="card-header d-flex align-items-center justify-content-between">
          <span className="fw-semibold" style={{ fontSize: 14 }}>
            Menunggu Validasi
            <span className="badge bg-warning text-dark ms-2">{diajukan.length}</span>
          </span>
        </div>
        <div className="card-body p-0">
          {diajukan.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-inbox fs-2 d-block mb-2" />
              <p style={{ fontSize: 13 }}>Tidak ada data yang menunggu validasi</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-potensi table-hover mb-0">
                <thead>
                  <tr>
                    <th>Potensi</th>
                    <th>Sektor</th>
                    <th>Distrik</th>
                    <th>Nilai</th>
                    <th>Skor</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {diajukan.map(p => (
                    <tr key={p.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img src={p.foto_utama} alt="" className="rounded" style={{ width: 40, height: 40, objectFit: "cover" }} />
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 500 }}>{p.nama}</div>
                            <div style={{ fontSize: 11, color: "#6b7280" }}>{p.kontak}</div>
                          </div>
                        </div>
                      </td>
                      <td><span className="badge" style={{ background: p.sektor_warna, fontSize: 11 }}>{p.sektor_ikon} {p.sektor}</span></td>
                      <td style={{ fontSize: 13 }}>{p.distrik}</td>
                      <td style={{ fontSize: 13, fontWeight: 600, color: "#1a5c38" }}>{formatRupiah(p.estimasi_nilai_investasi)}</td>
                      <td style={{ fontSize: 13, fontWeight: 700, color: p.skor_kelayakan >= 80 ? "#16a34a" : "#d97706" }}>{p.skor_kelayakan}</td>
                      <td>
                        <div className="d-flex gap-1 flex-wrap">
                          <Link href={`/admin/potensi/${p.id}`} className="btn btn-sm btn-outline-secondary" style={{ fontSize: 11 }} title="Tinjau detail">
                            <i className="bi bi-eye" />
                          </Link>
                          <button onClick={() => ubahStatus(p.id, "tervalidasi")} className="btn btn-sm btn-outline-primary" style={{ fontSize: 11 }} title="Validasi">
                            <i className="bi bi-check-lg" /> Validasi
                          </button>
                          <button onClick={() => ubahStatus(p.id, "draft")} className="btn btn-sm btn-outline-danger" style={{ fontSize: 11 }} title="Kembalikan">
                            <i className="bi bi-x-lg" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Siap dipublikasikan */}
      <div className="card">
        <div className="card-header d-flex align-items-center justify-content-between">
          <span className="fw-semibold" style={{ fontSize: 14 }}>
            Tervalidasi – Siap Dipublikasikan
            <span className="badge bg-info ms-2">{tervalidasi.length}</span>
          </span>
        </div>
        <div className="card-body p-0">
          {tervalidasi.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-inbox fs-2 d-block mb-2" />
              <p style={{ fontSize: 13 }}>Tidak ada data yang siap dipublikasikan</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-potensi table-hover mb-0">
                <thead>
                  <tr>
                    <th>Potensi</th>
                    <th>Sektor</th>
                    <th>Distrik</th>
                    <th>Nilai</th>
                    <th>Skor</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {tervalidasi.map(p => (
                    <tr key={p.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img src={p.foto_utama} alt="" className="rounded" style={{ width: 40, height: 40, objectFit: "cover" }} />
                          <span style={{ fontSize: 13, fontWeight: 500 }}>{p.nama}</span>
                        </div>
                      </td>
                      <td><span className="badge" style={{ background: p.sektor_warna, fontSize: 11 }}>{p.sektor_ikon} {p.sektor}</span></td>
                      <td style={{ fontSize: 13 }}>{p.distrik}</td>
                      <td style={{ fontSize: 13, fontWeight: 600, color: "#1a5c38" }}>{formatRupiah(p.estimasi_nilai_investasi)}</td>
                      <td style={{ fontSize: 13, fontWeight: 700, color: "#16a34a" }}>{p.skor_kelayakan}</td>
                      <td>
                        <div className="d-flex gap-1">
                          <button onClick={() => ubahStatus(p.id, "dipublikasikan")} className="btn btn-sm" style={{ background: "#1a5c38", color: "#fff", fontSize: 11 }}>
                            <i className="bi bi-globe2 me-1" />Publikasikan
                          </button>
                          <button onClick={() => ubahStatus(p.id, "diajukan")} className="btn btn-sm btn-outline-danger" style={{ fontSize: 11 }}>
                            <i className="bi bi-arrow-left" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
