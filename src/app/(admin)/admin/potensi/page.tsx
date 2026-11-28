"use client";
import { useState, useMemo } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { POTENSI_DATA, SEKTOR, DISTRIK, formatRupiah } from "@/lib/data/mock-data";
import Link from "next/link";

const STATUS_LIST = ["draft", "diajukan", "tervalidasi", "dipublikasikan"];

export default function AdminPotensiPage() {
  const [cari, setCari] = useState("");
  const [filterSektor, setFilterSektor] = useState("");
  const [filterDistrik, setFilterDistrik] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const filtered = useMemo(() => {
    let d = [...POTENSI_DATA];
    if (cari) {
      const q = cari.toLowerCase();
      d = d.filter(p => p.nama.toLowerCase().includes(q) || p.distrik.toLowerCase().includes(q));
    }
    if (filterSektor) d = d.filter(p => p.sektor === filterSektor);
    if (filterDistrik) d = d.filter(p => p.distrik === filterDistrik);
    if (filterStatus) d = d.filter(p => p.status === filterStatus);
    return d;
  }, [cari, filterSektor, filterDistrik, filterStatus]);

  return (
    <AdminShell>
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 22 }}>Data Potensi</h1>
          <p className="text-muted mb-0" style={{ fontSize: 13 }}>{POTENSI_DATA.length} potensi terdata</p>
        </div>
        <Link href="/admin/potensi/tambah" className="btn btn-sm d-flex align-items-center gap-1" style={{ background: "#1a5c38", color: "#fff", fontSize: 13 }}>
          <i className="bi bi-plus-lg" /> Tambah Potensi
        </Link>
      </div>

      {/* Filter */}
      <div className="card mb-4">
        <div className="card-body p-3">
          <div className="row g-2">
            <div className="col-12 col-md-4">
              <div className="input-group input-group-sm">
                <span className="input-group-text bg-white border-end-0"><i className="bi bi-search text-muted" /></span>
                <input
                  type="search"
                  className="form-control border-start-0"
                  placeholder="Cari nama atau distrik..."
                  value={cari}
                  onChange={e => setCari(e.target.value)}
                  aria-label="Cari potensi"
                />
              </div>
            </div>
            <div className="col-6 col-md-2">
              <select className="form-select form-select-sm" value={filterSektor} onChange={e => setFilterSektor(e.target.value)} aria-label="Filter sektor">
                <option value="">Semua Sektor</option>
                {SEKTOR.map(s => <option key={s.id} value={s.nama}>{s.nama}</option>)}
              </select>
            </div>
            <div className="col-6 col-md-2">
              <select className="form-select form-select-sm" value={filterDistrik} onChange={e => setFilterDistrik(e.target.value)} aria-label="Filter distrik">
                <option value="">Semua Distrik</option>
                {DISTRIK.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="col-6 col-md-2">
              <select className="form-select form-select-sm" value={filterStatus} onChange={e => setFilterStatus(e.target.value)} aria-label="Filter status">
                <option value="">Semua Status</option>
                {STATUS_LIST.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
              </select>
            </div>
            <div className="col-6 col-md-2 d-flex align-items-center">
              {(cari || filterSektor || filterDistrik || filterStatus) && (
                <button
                  className="btn btn-sm btn-outline-secondary w-100"
                  onClick={() => { setCari(""); setFilterSektor(""); setFilterDistrik(""); setFilterStatus(""); }}
                  style={{ fontSize: 12 }}
                >
                  <i className="bi bi-x-circle me-1" />Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabel */}
      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-potensi table-hover mb-0">
              <thead>
                <tr>
                  <th style={{ width: 40 }}>#</th>
                  <th>Nama Potensi</th>
                  <th>Sektor</th>
                  <th>Distrik</th>
                  <th>Nilai Investasi</th>
                  <th>Skor</th>
                  <th>Status</th>
                  <th style={{ width: 100 }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-5 text-muted">
                      <i className="bi bi-inbox fs-2 d-block mb-2" />
                      Tidak ada data yang sesuai filter
                    </td>
                  </tr>
                ) : filtered.map((p, i) => (
                  <tr key={p.id}>
                    <td className="text-muted" style={{ fontSize: 12 }}>{i + 1}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img src={p.foto_utama} alt="" className="rounded" style={{ width: 40, height: 40, objectFit: "cover", flexShrink: 0 }} />
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 500 }}>{p.nama}</div>
                          {p.is_contoh && <span className="badge bg-warning text-dark" style={{ fontSize: 10 }}>Data contoh</span>}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge" style={{ background: p.sektor_warna, fontSize: 11 }}>
                        {p.sektor_ikon} {p.sektor}
                      </span>
                    </td>
                    <td style={{ fontSize: 13 }}>{p.distrik}</td>
                    <td style={{ fontSize: 13, fontWeight: 600, color: "#1a5c38" }}>{formatRupiah(p.estimasi_nilai_investasi)}</td>
                    <td>
                      <div className="d-flex align-items-center gap-1">
                        <div className="skor-wrap flex-grow-1" style={{ minWidth: 40 }}>
                          <div className="skor-fill" style={{ width: `${p.skor_kelayakan}%`, background: p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626" }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626", minWidth: 28 }}>
                          {p.skor_kelayakan}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-${p.status}`} style={{ fontSize: 11 }}>
                        {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-1">
                        <Link href={`/admin/potensi/${p.id}`} className="btn btn-sm btn-outline-primary" style={{ fontSize: 11 }} title="Edit">
                          <i className="bi bi-pencil" />
                        </Link>
                        <Link href={`/peluang/${p.id}`} target="_blank" className="btn btn-sm btn-outline-secondary" style={{ fontSize: 11 }} title="Lihat publik">
                          <i className="bi bi-eye" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-3 py-2 border-top d-flex align-items-center justify-content-between" style={{ background: "#f8fafc" }}>
            <span className="text-muted" style={{ fontSize: 12 }}>Menampilkan {filtered.length} dari {POTENSI_DATA.length} data</span>
            <Link href="/admin/potensi/tambah" className="btn btn-sm" style={{ background: "#1a5c38", color: "#fff", fontSize: 12 }}>
              <i className="bi bi-plus-lg me-1" />Tambah Baru
            </Link>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
