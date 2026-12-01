"use client";
import { useState } from "react";
import Link from "next/link";
import { POTENSI_DATA, formatRupiah } from "@/lib/data/mock-data";
import { notFound } from "next/navigation";

export default function DetailPotensiAdmin({ id }: { id: string }) {
  const p = POTENSI_DATA.find(x => x.id === id);
  if (!p) return (
    <div className="text-center py-5">
      <i className="bi bi-exclamation-circle fs-1 text-danger d-block mb-3"></i>
      <h4>Potensi tidak ditemukan</h4>
      <Link href="/admin/potensi" className="btn btn-outline-secondary mt-2">
        <i className="bi bi-arrow-left me-1"></i> Kembali
      </Link>
    </div>
  );

  const [status, setStatus] = useState(p.status);
  const skorColor = p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626";

  const alurStatus = ["draft","diajukan","tervalidasi","dipublikasikan"];
  const idxStatus  = alurStatus.indexOf(status);

  const ubahStatus = (s: string) => {
    setStatus(s);
    alert(`Status diubah ke "${s}" (simulasi demo — tidak menyimpan ke database)`);
  };

  return (
    <>
      {/* Header */}
      <div className="d-flex align-items-center gap-2 mb-4 flex-wrap">
        <Link href="/admin/potensi" className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1">
          <i className="bi bi-arrow-left"></i>
        </Link>
        <div className="flex-grow-1">
          <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 20 }}>{p.nama}</h1>
          <div className="d-flex align-items-center gap-2 mt-1 flex-wrap">
            <span className="badge" style={{ backgroundColor: p.sektor_warna, fontSize: 10 }}>
              <i className={`bi ${p.sektor_ikon} me-1`}></i>{p.sektor}
            </span>
            <span className="text-muted small">
              <i className="bi bi-geo-alt me-1"></i>{p.distrik}
            </span>
            <span className={`badge badge-${status}`} style={{ fontSize: 10 }}>{status}</span>
            {p.is_contoh && (
              <span className="badge bg-warning text-dark" style={{ fontSize: 10 }}>Data contoh</span>
            )}
          </div>
        </div>
        <div className="d-flex gap-2">
          <Link href={`/peluang/${p.id}`} target="_blank"
            className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1">
            <i className="bi bi-eye"></i> Publik
          </Link>
        </div>
      </div>

      <div className="row g-4">
        {/* Kolom kiri */}
        <div className="col-lg-8">
          {/* Galeri */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-0">
              <img src={p.foto_utama} alt={p.nama}
                className="w-100 rounded-top-3" style={{ height: 280, objectFit: "cover" }} />
              {p.semua_foto.length > 1 && (
                <div className="d-flex gap-2 p-3 overflow-auto">
                  {p.semua_foto.map((foto, i) => (
                    <img key={i} src={foto} alt={`Foto ${i+1}`}
                      className="rounded-2 flex-shrink-0"
                      style={{ width: 80, height: 60, objectFit: "cover" }} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Ringkasan AI */}
          <div className="ai-panel mb-4">
            <span className="ai-badge"><i className="bi bi-cpu-fill me-1"></i> Ringkasan AI</span>
            <p className="mb-0" style={{ fontSize: 14, color: "#374151", lineHeight: 1.7 }}>{p.ringkasan_ai}</p>
          </div>

          {/* Deskripsi + Data */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header"><span className="fw-semibold" style={{ fontSize: 14 }}>Detail Data Potensi</span></div>
            <div className="card-body">
              <div className="row g-3 mb-3">
                {[
                  { label: "Luas/Kapasitas",    nilai: `${p.luas_kapasitas} ${p.satuan}` },
                  { label: "Status Lahan",       nilai: p.status_lahan },
                  { label: "Estimasi Nilai",     nilai: formatRupiah(p.estimasi_nilai_investasi) },
                  { label: "Kontak",             nilai: p.kontak },
                  { label: "Koordinat",          nilai: `${p.latitude}, ${p.longitude}` },
                  { label: "Kampung",            nilai: p.kampung || "-" },
                ].map(({ label, nilai }) => (
                  <div key={label} className="col-sm-6">
                    <div className="text-muted" style={{ fontSize: 11 }}>{label}</div>
                    <div className="fw-medium" style={{ fontSize: 13 }}>{nilai}</div>
                  </div>
                ))}
              </div>
              <div className="border-top pt-3">
                <div className="text-muted small mb-2">Deskripsi</div>
                <p style={{ fontSize: 13, lineHeight: 1.7 }}>{p.deskripsi}</p>
              </div>
              <div className="border-top pt-3">
                <div className="text-muted small mb-2">Infrastruktur</div>
                <div className="d-flex flex-wrap gap-2">
                  {p.infrastruktur_list.map(inf => (
                    <span key={inf} className="badge bg-success-subtle text-success border border-success border-opacity-25" style={{ fontSize: 11 }}>
                      <i className="bi bi-check-circle-fill me-1"></i>{inf}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom kanan */}
        <div className="col-lg-4">
          {/* Alur status */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header d-flex align-items-center gap-2">
              <i className="bi bi-diagram-3-fill text-success"></i>
              <span className="fw-semibold" style={{ fontSize: 14 }}>Alur Validasi</span>
            </div>
            <div className="card-body">
              <div className="d-flex flex-column gap-2">
                {alurStatus.map((s, i) => (
                  <div key={s} className="d-flex align-items-center gap-3">
                    <div className={`rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 ${
                      i < idxStatus ? "bg-success" : i === idxStatus ? "bg-success" : "bg-secondary bg-opacity-25"
                    }`} style={{ width: 28, height: 28 }}>
                      {i < idxStatus
                        ? <i className="bi bi-check-lg text-white" style={{ fontSize: 11 }}></i>
                        : i === idxStatus
                          ? <i className="bi bi-circle-fill text-white" style={{ fontSize: 8 }}></i>
                          : <span className="text-muted" style={{ fontSize: 11 }}>{i+1}</span>
                      }
                    </div>
                    <div className="flex-grow-1">
                      <span className={`fw-semibold ${i === idxStatus ? "text-success" : i < idxStatus ? "text-muted" : "text-muted"}`}
                        style={{ fontSize: 13, textTransform: "capitalize" }}>{s}</span>
                    </div>
                    {i === idxStatus + 1 && (
                      <button
                        onClick={() => ubahStatus(s)}
                        className="btn btn-sm btn-outline-success" style={{ fontSize: 11, padding: "2px 8px" }}>
                        Ubah
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skor kelayakan */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header d-flex align-items-center gap-2">
              <i className="bi bi-bar-chart-line-fill text-warning"></i>
              <span className="fw-semibold" style={{ fontSize: 14 }}>Skor Kelayakan AI</span>
            </div>
            <div className="card-body">
              <div className="d-flex align-items-baseline gap-1 mb-2">
                <span className="fw-bold" style={{ fontSize: 40, fontFamily: "Plus Jakarta Sans", color: skorColor }}>
                  {p.skor_kelayakan}
                </span>
                <span className="text-muted">/100</span>
              </div>
              <div className="skor-wrap mb-3">
                <div className="skor-fill" style={{ width: `${p.skor_kelayakan}%`, backgroundColor: skorColor }}></div>
              </div>
              {Object.entries(p.skor_rincian).map(([k, v]) => {
                const maks = k==="infrastruktur"?30:k==="kelengkapan_data"?20:25;
                return (
                  <div key={k} className="mb-2">
                    <div className="d-flex justify-content-between" style={{ fontSize: 11 }}>
                      <span className="text-muted text-capitalize">{k.replace(/_/g," ")}</span>
                      <span className="fw-semibold">{v}/{maks}</span>
                    </div>
                    <div className="skor-wrap" style={{ height: 4 }}>
                      <div className="skor-fill" style={{ width: `${(v/maks)*100}%`, backgroundColor: "#1a5c38" }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Aksi cepat */}
          <div className="card border-0 shadow-sm">
            <div className="card-header"><span className="fw-semibold" style={{ fontSize: 14 }}>Aksi</span></div>
            <div className="card-body d-flex flex-column gap-2">
              {status === "diajukan" && (
                <button onClick={() => ubahStatus("tervalidasi")}
                  className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2">
                  <i className="bi bi-check2-square"></i> Tervalidasi
                </button>
              )}
              {status === "tervalidasi" && (
                <button onClick={() => ubahStatus("dipublikasikan")}
                  className="btn btn-success w-100 d-flex align-items-center justify-content-center gap-2">
                  <i className="bi bi-globe2"></i> Publikasikan
                </button>
              )}
              <Link href={`/peluang/${p.id}`} target="_blank"
                className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2">
                <i className="bi bi-eye"></i> Pratinjau Publik
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
