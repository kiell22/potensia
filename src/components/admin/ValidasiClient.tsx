"use client";
import { useState, useCallback } from "react";
import Link from "next/link";
import { formatRupiah } from "@/lib/data/mock-data";
import type { PotensiItem } from "@/lib/data/mock-data";

type StatusTarget = "tervalidasi" | "dipublikasikan" | "draft";

const badgeWarna: Record<string, string> = {
  diajukan: "warning", tervalidasi: "primary",
  dipublikasikan: "success", draft: "secondary",
};

export default function ValidasiClient({ initialData }: { initialData: PotensiItem[] }) {
  const [antrean, setAntrean] = useState<PotensiItem[]>(
    initialData.filter(p => p.status !== "dipublikasikan")
  );
  const [loading, setLoading] = useState(false);
  const [dipilih, setDipilih] = useState<string | null>(null);
  const [catatan, setCatatan] = useState("");
  const [modalTarget, setModalTarget] = useState<StatusTarget | null>(null);
  const [updating, setUpdating] = useState(false);
  const [log, setLog] = useState<{ nama: string; status: string }[]>([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/potensi");
    if (res.ok) {
      const all: PotensiItem[] = await res.json();
      setAntrean(all.filter(p => p.status !== "dipublikasikan"));
    }
    setLoading(false);
  }, []);

  const buka = (id: string, target: StatusTarget) => {
    setDipilih(id); setModalTarget(target); setCatatan("");
  };

  const konfirmasi = async () => {
    if (!dipilih || !modalTarget) return;
    setUpdating(true);
    const res = await fetch(`/api/potensi/${dipilih}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: modalTarget }),
    });
    setUpdating(false);
    if (res.ok) {
      const nama = antrean.find(p => p.id === dipilih)?.nama ?? "";
      setLog(prev => [{ nama, status: modalTarget }, ...prev]);
      setAntrean(prev => prev.filter(p => p.id !== dipilih));
    }
    setDipilih(null); setModalTarget(null); setCatatan("");
  };

  return (
    <>
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 22 }}>
            Validasi Potensi
          </h1>
          <p className="text-muted small mb-0">{antrean.length} potensi menunggu validasi</p>
        </div>
        <div className="d-flex gap-2">
          <span className="badge bg-warning text-dark d-flex align-items-center gap-1 px-3 py-2" style={{ fontSize: 13 }}>
            <i className="bi bi-hourglass-split"></i> {antrean.length} belum diproses
          </span>
          <button className="btn btn-sm btn-outline-secondary" onClick={fetchData}>
            <i className="bi bi-arrow-clockwise"></i>
          </button>
        </div>
      </div>

      {/* Alur status */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body py-3">
          <div className="d-flex align-items-center gap-0 flex-wrap">
            {[
              { label: "Draft", ikon: "bi-pencil", warna: "#6b7280" },
              { label: "Diajukan", ikon: "bi-send", warna: "#d97706" },
              { label: "Tervalidasi", ikon: "bi-check2-square", warna: "#0284c7" },
              { label: "Dipublikasikan", ikon: "bi-globe2", warna: "#16a34a" },
            ].map((s, i, arr) => (
              <div key={s.label} className="d-flex align-items-center">
                <div className="d-flex flex-column align-items-center px-3 py-1">
                  <div className="rounded-circle d-flex align-items-center justify-content-center mb-1"
                    style={{ width: 36, height: 36, background: `${s.warna}20` }}>
                    <i className={`bi ${s.ikon}`} style={{ color: s.warna, fontSize: 16 }}></i>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: s.warna }}>{s.label}</span>
                </div>
                {i < arr.length - 1 && <i className="bi bi-chevron-right text-muted" style={{ fontSize: 12 }}></i>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-success" role="status" />
          <p className="text-muted mt-2" style={{ fontSize: 13 }}>Memuat data...</p>
        </div>
      ) : antrean.length === 0 ? (
        <div className="text-center py-5 text-muted">
          <i className="bi bi-check-circle fs-1 d-block mb-2 opacity-25" />
          <p style={{ fontSize: 13 }}>Tidak ada potensi yang perlu divalidasi.</p>
        </div>
      ) : (
        <div className="row g-3">
          {antrean.map(p => (
            <div key={p.id} className="col-12">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <div className="d-flex gap-3 align-items-start">
                    {p.foto_utama && (
                      <img src={p.foto_utama} alt={p.nama}
                        className="rounded-2 flex-shrink-0 d-none d-sm-block"
                        style={{ width: 80, height: 68, objectFit: "cover" }} />
                    )}
                    <div className="flex-grow-1 min-w-0">
                      <div className="d-flex align-items-start justify-content-between gap-2 flex-wrap">
                        <div>
                          <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                            <span className="badge" style={{ backgroundColor: p.sektor_warna, fontSize: 10 }}>
                              <i className={`bi ${p.sektor_ikon} me-1`}></i>{p.sektor}
                            </span>
                            <span className={`badge bg-${badgeWarna[p.status] ?? "secondary"}`} style={{ fontSize: 10 }}>
                              {p.status}
                            </span>
                            {p.is_contoh && <span className="badge bg-warning text-dark" style={{ fontSize: 9 }}>Data contoh</span>}
                          </div>
                          <h3 className="fw-semibold mb-0" style={{ fontSize: 15 }}>{p.nama}</h3>
                          <p className="text-muted mb-0" style={{ fontSize: 12 }}>
                            <i className="bi bi-geo-alt me-1"></i>{p.distrik}
                            <span className="ms-3"><i className="bi bi-cash-coin me-1"></i>{formatRupiah(p.estimasi_nilai_investasi)}</span>
                            <span className="ms-3"><i className="bi bi-star-fill text-warning me-1" style={{ fontSize: 10 }}></i>Skor: <strong>{p.skor_kelayakan}</strong></span>
                          </p>
                        </div>
                        <div className="d-flex gap-2 flex-shrink-0 flex-wrap">
                          <Link href={`/admin/potensi/${p.id}`} className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1">
                            <i className="bi bi-eye"></i><span className="d-none d-md-inline">Pratinjau</span>
                          </Link>
                          <button onClick={() => buka(p.id, "tervalidasi")} className="btn btn-sm btn-primary d-flex align-items-center gap-1">
                            <i className="bi bi-check2-square"></i><span className="d-none d-md-inline">Validasi</span>
                          </button>
                          <button onClick={() => buka(p.id, "dipublikasikan")} className="btn btn-sm btn-success d-flex align-items-center gap-1">
                            <i className="bi bi-globe2"></i><span className="d-none d-md-inline">Publikasikan</span>
                          </button>
                          <button onClick={() => buka(p.id, "draft")} className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1">
                            <i className="bi bi-arrow-return-left"></i><span className="d-none d-md-inline">Kembalikan</span>
                          </button>
                        </div>
                      </div>
                      {p.ringkasan_ai && (
                        <div className="mt-2 p-2 rounded-2 bg-success bg-opacity-10 border border-success border-opacity-25">
                          <span className="text-success fw-semibold" style={{ fontSize: 10 }}>
                            <i className="bi bi-cpu-fill me-1"></i>Ringkasan AI:
                          </span>
                          <span className="text-muted ms-1" style={{ fontSize: 11 }}>
                            {p.ringkasan_ai.substring(0, 120)}...
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal konfirmasi */}
      {dipilih && modalTarget && (() => {
        const p = antrean.find(x => x.id === dipilih)!;
        const labelTarget: Record<StatusTarget, string> = {
          tervalidasi: "Tandai Tervalidasi", dipublikasikan: "Publikasikan", draft: "Kembalikan ke Draft",
        };
        const btnWarna: Record<StatusTarget, string> = {
          tervalidasi: "primary", dipublikasikan: "success", draft: "danger",
        };
        return (
          <>
            <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={() => setDipilih(null)} />
            <div className="modal show d-block" style={{ zIndex: 1055 }} role="dialog" aria-modal="true">
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 shadow-lg">
                  <div className="modal-header">
                    <h5 className="modal-title fw-bold">{labelTarget[modalTarget]}</h5>
                    <button className="btn-close" onClick={() => setDipilih(null)} />
                  </div>
                  <div className="modal-body">
                    <div className="d-flex gap-3 align-items-center mb-3 p-3 bg-light rounded-3">
                      {p?.foto_utama && <img src={p.foto_utama} alt={p.nama} className="rounded-2" style={{ width: 56, height: 48, objectFit: "cover" }} />}
                      <div>
                        <div className="fw-semibold" style={{ fontSize: 14 }}>{p?.nama}</div>
                        <div className="text-muted" style={{ fontSize: 12 }}>{p?.distrik} · {p?.sektor}</div>
                      </div>
                    </div>
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Catatan (opsional)</label>
                    <textarea className="form-control" rows={2} placeholder="Tambahkan catatan..."
                      value={catatan} onChange={e => setCatatan(e.target.value)} />
                  </div>
                  <div className="modal-footer">
                    <button className="btn btn-outline-secondary" onClick={() => setDipilih(null)}>Batal</button>
                    <button className={`btn btn-${btnWarna[modalTarget]} d-flex align-items-center gap-2`}
                      onClick={konfirmasi} disabled={updating}>
                      {updating ? <span className="spinner-border spinner-border-sm" /> : <i className="bi bi-check-lg"></i>}
                      Konfirmasi
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        );
      })()}

      {/* Log aksi */}
      {log.length > 0 && (
        <div className="card border-0 shadow-sm mt-4">
          <div className="card-header d-flex align-items-center gap-2">
            <i className="bi bi-clock-history text-success"></i>
            <span className="fw-semibold" style={{ fontSize: 14 }}>Log Validasi Sesi Ini</span>
          </div>
          <ul className="list-group list-group-flush">
            {log.map((a, i) => (
              <li key={i} className="list-group-item d-flex align-items-center gap-3 py-2">
                <i className={`bi bi-circle-fill text-${badgeWarna[a.status] ?? "secondary"}`} style={{ fontSize: 10 }}></i>
                <span className="fw-medium" style={{ fontSize: 13 }}>{a.nama}</span>
                <span className={`badge bg-${badgeWarna[a.status] ?? "secondary"} ms-auto`} style={{ fontSize: 10 }}>{a.status}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
