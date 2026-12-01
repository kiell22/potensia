"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { POTENSI_DATA, SEKTOR, DISTRIK, formatRupiah } from "@/lib/data/mock-data";

const STATUS_LIST = ["draft","diajukan","tervalidasi","dipublikasikan"];

export default function DaftarPotensiClient() {
  const [cari, setCari]           = useState("");
  const [filterSektor, setFS]     = useState("");
  const [filterDistrik, setFD]    = useState("");
  const [filterStatus, setFSt]    = useState("");
  const [halaman, setHalaman]     = useState(1);
  const PER_HAL = 10;

  const filtered = useMemo(() => {
    let d = [...POTENSI_DATA];
    if (cari) {
      const q = cari.toLowerCase();
      d = d.filter(p => p.nama.toLowerCase().includes(q) || p.distrik.toLowerCase().includes(q));
    }
    if (filterSektor)  d = d.filter(p => p.sektor === filterSektor);
    if (filterDistrik) d = d.filter(p => p.distrik === filterDistrik);
    if (filterStatus)  d = d.filter(p => p.status === filterStatus);
    return d;
  }, [cari, filterSektor, filterDistrik, filterStatus]);

  const totalHal = Math.ceil(filtered.length / PER_HAL);
  const tampil   = filtered.slice((halaman - 1) * PER_HAL, halaman * PER_HAL);

  const reset = () => { setCari(""); setFS(""); setFD(""); setFSt(""); setHalaman(1); };

  return (
    <>
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 22 }}>Data Potensi</h1>
          <p className="text-muted small mb-0">{POTENSI_DATA.length} data potensi investasi terdaftar</p>
        </div>
        <Link href="/admin/potensi/tambah" className="btn btn-success d-flex align-items-center gap-1">
          <i className="bi bi-plus-lg"></i> Tambah Potensi
        </Link>
      </div>

      {/* Filter */}
      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body py-3">
          <div className="row g-2 align-items-end">
            <div className="col-12 col-md-4">
              <div className="input-group input-group-sm">
                <span className="input-group-text bg-white border-end-0">
                  <i className="bi bi-search text-muted"></i>
                </span>
                <input
                  type="search"
                  className="form-control border-start-0"
                  placeholder="Cari nama atau distrik..."
                  value={cari}
                  onChange={e => { setCari(e.target.value); setHalaman(1); }}
                  aria-label="Cari potensi"
                />
              </div>
            </div>
            <div className="col-6 col-md-2">
              <select className="form-select form-select-sm" value={filterSektor}
                onChange={e => { setFS(e.target.value); setHalaman(1); }} aria-label="Filter sektor">
                <option value="">Semua Sektor</option>
                {SEKTOR.map(s => <option key={s.id} value={s.nama}>{s.nama}</option>)}
              </select>
            </div>
            <div className="col-6 col-md-2">
              <select className="form-select form-select-sm" value={filterDistrik}
                onChange={e => { setFD(e.target.value); setHalaman(1); }} aria-label="Filter distrik">
                <option value="">Semua Distrik</option>
                {DISTRIK.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="col-6 col-md-2">
              <select className="form-select form-select-sm" value={filterStatus}
                onChange={e => { setFSt(e.target.value); setHalaman(1); }} aria-label="Filter status">
                <option value="">Semua Status</option>
                {STATUS_LIST.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="col-6 col-md-2">
              <button className="btn btn-outline-secondary btn-sm w-100 d-flex align-items-center justify-content-center gap-1" onClick={reset}>
                <i className="bi bi-x-circle"></i> Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabel */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0 table-potensi">
              <thead>
                <tr>
                  <th className="ps-3" style={{ width: 32 }}>#</th>
                  <th>Nama Potensi</th>
                  <th>Sektor</th>
                  <th>Distrik</th>
                  <th>Nilai Investasi</th>
                  <th>Skor</th>
                  <th>Status</th>
                  <th className="text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {tampil.length === 0 && (
                  <tr>
                    <td colSpan={8} className="text-center py-5 text-muted">
                      <i className="bi bi-inbox fs-2 d-block mb-2 text-secondary"></i>
                      Tidak ada data yang sesuai filter.
                    </td>
                  </tr>
                )}
                {tampil.map((p, i) => (
                  <tr key={p.id}>
                    <td className="ps-3 text-muted" style={{ fontSize: 12 }}>
                      {(halaman - 1) * PER_HAL + i + 1}
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img src={p.foto_utama} alt="" className="rounded"
                          style={{ width: 36, height: 36, objectFit: "cover", flexShrink: 0 }} />
                        <div>
                          <div className="fw-medium" style={{ fontSize: 13 }}>{p.nama}</div>
                          <div className="text-muted" style={{ fontSize: 11 }}>
                            <i className="bi bi-geo-alt me-1"></i>{p.kampung ? `${p.kampung}, ` : ""}{p.distrik}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge" style={{ backgroundColor: p.sektor_warna, fontSize: 10 }}>
                        <i className={`bi ${p.sektor_ikon} me-1`}></i>{p.sektor}
                      </span>
                    </td>
                    <td><span className="text-muted" style={{ fontSize: 12 }}>{p.distrik}</span></td>
                    <td>
                      <span className="fw-semibold text-success" style={{ fontSize: 12 }}>
                        {formatRupiah(p.estimasi_nilai_investasi)}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-1">
                        <span className="fw-bold" style={{
                          fontSize: 13,
                          color: p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626"
                        }}>
                          {p.skor_kelayakan}
                        </span>
                        <div className="skor-wrap flex-grow-1" style={{ maxWidth: 50 }}>
                          <div className="skor-fill" style={{
                            width: `${p.skor_kelayakan}%`,
                            backgroundColor: p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626"
                          }}></div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-${p.status}`} style={{ fontSize: 10 }}>{p.status}</span>
                    </td>
                    <td className="text-center">
                      <div className="d-flex gap-1 justify-content-center">
                        <Link href={`/admin/potensi/${p.id}`}
                          className="btn btn-sm btn-outline-primary" title="Lihat detail"
                          style={{ padding: "2px 8px" }}>
                          <i className="bi bi-eye"></i>
                        </Link>
                        <Link href={`/admin/potensi/${p.id}`}
                          className="btn btn-sm btn-outline-warning" title="Edit"
                          style={{ padding: "2px 8px" }}>
                          <i className="bi bi-pencil"></i>
                        </Link>
                        <button
                          className="btn btn-sm btn-outline-danger" title="Hapus"
                          style={{ padding: "2px 8px" }}
                          onClick={() => alert(`Konfirmasi hapus: ${p.nama}\n(Demo – tidak benar-benar menghapus)`)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalHal > 1 && (
          <div className="card-footer bg-white d-flex align-items-center justify-content-between flex-wrap gap-2">
            <span className="text-muted" style={{ fontSize: 12 }}>
              Menampilkan {(halaman - 1) * PER_HAL + 1}–{Math.min(halaman * PER_HAL, filtered.length)} dari {filtered.length}
            </span>
            <nav aria-label="Navigasi halaman">
              <ul className="pagination pagination-sm mb-0">
                <li className={`page-item ${halaman === 1 ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => setHalaman(h => h - 1)} aria-label="Halaman sebelumnya">
                    <i className="bi bi-chevron-left"></i>
                  </button>
                </li>
                {Array.from({ length: totalHal }, (_, i) => (
                  <li key={i} className={`page-item ${halaman === i + 1 ? "active" : ""}`}>
                    <button className="page-link" onClick={() => setHalaman(i + 1)}>{i + 1}</button>
                  </li>
                ))}
                <li className={`page-item ${halaman === totalHal ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => setHalaman(h => h + 1)} aria-label="Halaman berikutnya">
                    <i className="bi bi-chevron-right"></i>
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>
    </>
  );
}
