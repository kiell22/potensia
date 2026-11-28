"use client";
import { use, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { POTENSI_DATA, SEKTOR, DISTRIK, STATUS_LAHAN, INFRASTRUKTUR, formatRupiah } from "@/lib/data/mock-data";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function EditPotensiPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const p = POTENSI_DATA.find(x => x.id === id);
  if (!p) notFound();

  const [status, setStatus] = useState(p.status);
  const [saved, setSaved] = useState(false);

  const STATUS_FLOW = ["draft", "diajukan", "tervalidasi", "dipublikasikan"];
  const statusIdx = STATUS_FLOW.indexOf(status);

  function simpan() { setSaved(true); setTimeout(() => setSaved(false), 2000); }

  return (
    <AdminShell>
      <div className="d-flex align-items-center gap-2 mb-4">
        <Link href="/admin/potensi" className="btn btn-sm btn-outline-secondary"><i className="bi bi-arrow-left" /></Link>
        <div>
          <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 20 }}>Edit Potensi</h1>
          <p className="text-muted mb-0" style={{ fontSize: 12 }}>{p.nama}</p>
        </div>
        {p.is_contoh && <span className="badge bg-warning text-dark ms-2" style={{ fontSize: 11 }}>Data contoh</span>}
      </div>

      <div className="row g-4">
        {/* Kolom kiri: form */}
        <div className="col-lg-8">
          <div className="card">
            <div className="card-header"><span className="fw-semibold" style={{ fontSize: 14 }}>Informasi Potensi</span></div>
            <div className="card-body p-4">
              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Nama Potensi</label>
                  <input type="text" className="form-control" defaultValue={p.nama} style={{ fontSize: 14 }} />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Sektor</label>
                  <select className="form-select" defaultValue={SEKTOR.find(s => s.nama === p.sektor)?.id} style={{ fontSize: 14 }}>
                    {SEKTOR.map(s => <option key={s.id} value={s.id}>{s.ikon} {s.nama}</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Distrik</label>
                  <select className="form-select" defaultValue={p.distrik} style={{ fontSize: 14 }}>
                    {DISTRIK.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Luas/Kapasitas</label>
                  <div className="input-group">
                    <input type="number" className="form-control" defaultValue={p.luas_kapasitas} style={{ fontSize: 14 }} />
                    <span className="input-group-text" style={{ fontSize: 13 }}>{p.satuan}</span>
                  </div>
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Estimasi Nilai Investasi</label>
                  <input type="text" className="form-control" defaultValue={p.estimasi_nilai_investasi} style={{ fontSize: 14 }} />
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Status Lahan</label>
                  <select className="form-select" defaultValue={p.status_lahan} style={{ fontSize: 14 }}>
                    {STATUS_LAHAN.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Infrastruktur</label>
                  <div className="d-flex flex-wrap gap-2">
                    {INFRASTRUKTUR.map(item => (
                      <span key={item} className={`badge ${p.infrastruktur_list.includes(item) ? "bg-success" : "bg-light text-muted border"}`} style={{ fontSize: 12, cursor: "pointer" }}>
                        {p.infrastruktur_list.includes(item) && "✓ "}{item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Deskripsi</label>
                  <textarea className="form-control" rows={4} defaultValue={p.deskripsi} style={{ fontSize: 14 }} />
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Ringkasan AI</label>
                  <textarea className="form-control" rows={3} defaultValue={p.ringkasan_ai} style={{ fontSize: 13, background: "#f0f9f4" }} />
                </div>
              </div>
            </div>
            <div className="card-footer d-flex justify-content-end gap-2">
              <Link href="/admin/potensi" className="btn btn-outline-secondary" style={{ fontSize: 13 }}>Batal</Link>
              <button onClick={simpan} className="btn d-flex align-items-center gap-1" style={{ background: "#1a5c38", color: "#fff", fontSize: 13 }}>
                {saved ? <><i className="bi bi-check-lg" /> Tersimpan!</> : <><i className="bi bi-floppy" /> Simpan Perubahan</>}
              </button>
            </div>
          </div>
        </div>

        {/* Kolom kanan: status & skor */}
        <div className="col-lg-4">
          {/* Alur status */}
          <div className="card mb-3">
            <div className="card-header"><span className="fw-semibold" style={{ fontSize: 14 }}>Alur Validasi</span></div>
            <div className="card-body">
              <div className="d-flex flex-column gap-2 mb-3">
                {STATUS_FLOW.map((s, i) => (
                  <div key={s} className={`d-flex align-items-center gap-2 p-2 rounded-2 ${i === statusIdx ? "border border-success bg-success-subtle" : i < statusIdx ? "bg-light" : "bg-light opacity-50"}`}>
                    <div className={`rounded-circle d-flex align-items-center justify-content-center flex-shrink-0`} style={{ width: 24, height: 24, background: i <= statusIdx ? "#1a5c38" : "#e2e8f0", color: i <= statusIdx ? "#fff" : "#94a3b8", fontSize: 12 }}>
                      {i < statusIdx ? <i className="bi bi-check" /> : i + 1}
                    </div>
                    <span style={{ fontSize: 13, fontWeight: i === statusIdx ? 700 : 400 }}>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
                  </div>
                ))}
              </div>
              <div className="d-flex gap-2">
                {statusIdx < STATUS_FLOW.length - 1 && (
                  <button onClick={() => setStatus(STATUS_FLOW[statusIdx + 1])} className="btn btn-sm flex-grow-1" style={{ background: "#1a5c38", color: "#fff", fontSize: 12 }}>
                    <i className="bi bi-arrow-right me-1" />
                    {statusIdx === 0 ? "Ajukan" : statusIdx === 1 ? "Validasi" : "Publikasikan"}
                  </button>
                )}
                {statusIdx > 0 && (
                  <button onClick={() => setStatus(STATUS_FLOW[statusIdx - 1])} className="btn btn-sm btn-outline-danger flex-grow-1" style={{ fontSize: 12 }}>
                    <i className="bi bi-arrow-left me-1" />Kembalikan
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Skor */}
          <div className="card mb-3">
            <div className="card-header"><span className="fw-semibold" style={{ fontSize: 14 }}>Skor Kelayakan</span></div>
            <div className="card-body">
              <div className="text-center mb-3">
                <span className="fw-bold" style={{ fontSize: 36, color: p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626" }}>
                  {p.skor_kelayakan}
                </span>
                <span className="text-muted" style={{ fontSize: 14 }}>/100</span>
              </div>
              <div className="skor-wrap mb-3">
                <div className="skor-fill" style={{ width: `${p.skor_kelayakan}%`, background: p.skor_kelayakan >= 80 ? "#16a34a" : "#d97706" }} />
              </div>
              {Object.entries(p.skor_rincian).map(([k, v]) => (
                <div key={k} className="d-flex justify-content-between mb-1" style={{ fontSize: 12 }}>
                  <span className="text-muted">{k.replace(/_/g, " ")}</span>
                  <span className="fw-semibold">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Link publik */}
          <Link href={`/peluang/${p.id}`} target="_blank" className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-1" style={{ fontSize: 13 }}>
            <i className="bi bi-eye" /> Lihat Halaman Publik
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
