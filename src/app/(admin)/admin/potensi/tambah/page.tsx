"use client";
import { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { SEKTOR, DISTRIK, STATUS_LAHAN, INFRASTRUKTUR } from "@/lib/data/mock-data";
import Link from "next/link";

interface FormData {
  nama: string;
  sektor_id: string;
  distrik: string;
  kampung: string;
  latitude: string;
  longitude: string;
  luas_kapasitas: string;
  satuan: string;
  status_lahan: string;
  infrastruktur: string[];
  estimasi_nilai: string;
  kontak: string;
  deskripsi: string;
  catatan_lapangan: string;
}

const SATUAN_LIST = ["Ha", "m²", "km²", "unit", "ton/tahun", "ekor", "m³"];

function hitungSkor(form: FormData): { total: number; rincian: Record<string, number> } {
  const infra = form.infrastruktur.length;
  const skorInfra = Math.min(30, infra * 6);
  const skorLahan = form.status_lahan.includes("siap") ? 25 : form.status_lahan.includes("aktif") ? 22 : form.status_lahan.includes("negosiasi") ? 12 : 8;
  const nilai = parseFloat(form.estimasi_nilai.replace(/\D/g, "")) || 0;
  const skorNilai = nilai >= 10_000_000_000 ? 10 : nilai >= 5_000_000_000 ? 15 : nilai >= 1_000_000_000 ? 20 : 25;
  const isi = [form.nama, form.sektor_id, form.distrik, form.latitude, form.deskripsi, form.kontak].filter(Boolean).length;
  const skorData = Math.round((isi / 6) * 20);
  return {
    total: skorInfra + skorLahan + skorNilai + skorData,
    rincian: { infrastruktur: skorInfra, status_lahan: skorLahan, nilai_investasi: skorNilai, kelengkapan_data: skorData },
  };
}

function simulasiAI(form: FormData): string {
  const sektor = SEKTOR.find(s => s.id === parseInt(form.sektor_id));
  const sektorNama = sektor?.nama ?? "potensi";
  return `${form.nama} merupakan potensi ${sektorNama.toLowerCase()} seluas ${form.luas_kapasitas} ${form.satuan} yang berlokasi di ${form.kampung ? form.kampung + ", " : ""}Distrik ${form.distrik}, Kabupaten Jayapura. ${form.deskripsi.slice(0, 100)}${form.deskripsi.length > 100 ? "..." : ""} Dengan estimasi nilai investasi ${parseInt(form.estimasi_nilai.replace(/\D/g, "")).toLocaleString("id-ID") !== "NaN" ? "Rp " + parseInt(form.estimasi_nilai.replace(/\D/g, "")).toLocaleString("id-ID") : form.estimasi_nilai}, potensi ini layak untuk dikembangkan lebih lanjut.`;
}

export default function TambahPotensiPage() {
  const [langkah, setLangkah] = useState(1);
  const [aiLoading, setAiLoading] = useState(false);
  const [ringkasanAI, setRingkasanAI] = useState("");
  const [skor, setSkor] = useState<{ total: number; rincian: Record<string, number> } | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState<FormData>({
    nama: "", sektor_id: "", distrik: "", kampung: "",
    latitude: "", longitude: "", luas_kapasitas: "", satuan: "Ha",
    status_lahan: "", infrastruktur: [], estimasi_nilai: "",
    kontak: "", deskripsi: "", catatan_lapangan: "",
  });

  function set(key: keyof FormData, val: string) {
    setForm(prev => ({ ...prev, [key]: val }));
  }

  function toggleInfra(item: string) {
    setForm(prev => ({
      ...prev,
      infrastruktur: prev.infrastruktur.includes(item)
        ? prev.infrastruktur.filter(x => x !== item)
        : [...prev.infrastruktur, item],
    }));
  }

  function getGPS() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(pos => {
      set("latitude", pos.coords.latitude.toFixed(7));
      set("longitude", pos.coords.longitude.toFixed(7));
    });
  }

  async function lanjutKeLangkah2() {
    setAiLoading(true);
    setLangkah(2);
    await new Promise(r => setTimeout(r, 1200));
    setRingkasanAI(simulasiAI(form));
    setSkor(hitungSkor(form));
    setAiLoading(false);
  }

  function kirim() {
    setSubmitted(true);
  }

  const valid1 = form.nama && form.sektor_id && form.distrik && form.deskripsi;

  if (submitted) {
    return (
      <AdminShell>
        <div className="d-flex flex-column align-items-center justify-content-center py-5 text-center">
          <div className="rounded-circle d-flex align-items-center justify-content-center mb-4" style={{ width: 80, height: 80, background: "#dcf0e5" }}>
            <i className="bi bi-check-lg text-success" style={{ fontSize: 40 }} />
          </div>
          <h2 className="fw-bold mb-2" style={{ fontFamily: "Plus Jakarta Sans" }}>Data Berhasil Diajukan!</h2>
          <p className="text-muted mb-4" style={{ maxWidth: 400 }}>
            Potensi <strong>{form.nama}</strong> telah diajukan dan menunggu validasi Admin DPMPTSP.
          </p>
          <div className="d-flex gap-2 flex-wrap justify-content-center">
            <Link href="/admin/potensi" className="btn" style={{ background: "#1a5c38", color: "#fff" }}>
              <i className="bi bi-list me-1" />Lihat Daftar Potensi
            </Link>
            <button onClick={() => { setSubmitted(false); setLangkah(1); setForm({ nama: "", sektor_id: "", distrik: "", kampung: "", latitude: "", longitude: "", luas_kapasitas: "", satuan: "Ha", status_lahan: "", infrastruktur: [], estimasi_nilai: "", kontak: "", deskripsi: "", catatan_lapangan: "" }); setRingkasanAI(""); setSkor(null); }} className="btn btn-outline-secondary">
              <i className="bi bi-plus-lg me-1" />Tambah Lagi
            </button>
          </div>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      {/* Header */}
      <div className="d-flex align-items-center gap-2 mb-4">
        <Link href="/admin/potensi" className="btn btn-sm btn-outline-secondary">
          <i className="bi bi-arrow-left" />
        </Link>
        <div>
          <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 20 }}>Tambah Potensi Baru</h1>
          <p className="text-muted mb-0" style={{ fontSize: 12 }}>Isi data lapangan lalu tinjau sebelum mengirim</p>
        </div>
      </div>

      {/* Stepper */}
      <div className="form-stepper mb-4">
        <div className={`form-stepper-step ${langkah === 1 ? "active" : "done"}`}>
          <span className="d-inline-flex align-items-center gap-1">
            {langkah > 1 ? <i className="bi bi-check-circle-fill" /> : <span className="badge rounded-pill bg-success me-1" style={{ fontSize: 10 }}>1</span>}
            Data Lapangan
          </span>
        </div>
        <div className={`form-stepper-step ${langkah === 2 ? "active" : langkah > 2 ? "done" : ""}`}>
          <span className="d-inline-flex align-items-center gap-1">
            <span className="badge rounded-pill me-1" style={{ fontSize: 10, background: langkah >= 2 ? "#1a5c38" : "#e2e8f0", color: langkah >= 2 ? "#fff" : "#64748b" }}>2</span>
            Tinjau &amp; Kirim
          </span>
        </div>
      </div>

      {/* ===== LANGKAH 1: DATA LAPANGAN ===== */}
      {langkah === 1 && (
        <div className="card">
          <div className="card-body p-4">
            <div className="row g-3">
              {/* Nama */}
              <div className="col-12">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Nama Potensi <span className="text-danger">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Contoh: Perkebunan Kakao Sentani"
                  value={form.nama}
                  onChange={e => set("nama", e.target.value)}
                  style={{ fontSize: 14 }}
                />
              </div>

              {/* Sektor */}
              <div className="col-md-6">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Sektor <span className="text-danger">*</span></label>
                <select className="form-select" value={form.sektor_id} onChange={e => set("sektor_id", e.target.value)} style={{ fontSize: 14 }}>
                  <option value="">Pilih sektor...</option>
                  {SEKTOR.map(s => <option key={s.id} value={s.id}>{s.ikon} {s.nama}</option>)}
                </select>
              </div>

              {/* Distrik */}
              <div className="col-md-6">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Distrik <span className="text-danger">*</span></label>
                <select className="form-select" value={form.distrik} onChange={e => set("distrik", e.target.value)} style={{ fontSize: 14 }}>
                  <option value="">Pilih distrik...</option>
                  {DISTRIK.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              {/* Kampung */}
              <div className="col-md-6">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Kampung</label>
                <input type="text" className="form-control" placeholder="Nama kampung" value={form.kampung} onChange={e => set("kampung", e.target.value)} style={{ fontSize: 14 }} />
              </div>

              {/* Koordinat */}
              <div className="col-md-6">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Koordinat GPS</label>
                <div className="input-group">
                  <input type="text" className="form-control" placeholder="Latitude" value={form.latitude} onChange={e => set("latitude", e.target.value)} style={{ fontSize: 13 }} />
                  <input type="text" className="form-control" placeholder="Longitude" value={form.longitude} onChange={e => set("longitude", e.target.value)} style={{ fontSize: 13 }} />
                  <button type="button" className="btn btn-outline-secondary" onClick={getGPS} title="Ambil dari GPS" style={{ fontSize: 12 }}>
                    <i className="bi bi-crosshair" />
                  </button>
                </div>
                <div className="form-text">Klik ikon untuk ambil dari GPS perangkat, atau isi manual.</div>
              </div>

              {/* Luas */}
              <div className="col-md-4">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Luas / Kapasitas</label>
                <div className="input-group">
                  <input type="number" className="form-control" placeholder="0" value={form.luas_kapasitas} onChange={e => set("luas_kapasitas", e.target.value)} style={{ fontSize: 14 }} />
                  <select className="form-select" style={{ maxWidth: 90, fontSize: 13 }} value={form.satuan} onChange={e => set("satuan", e.target.value)}>
                    {SATUAN_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              {/* Status lahan */}
              <div className="col-md-4">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Status Lahan</label>
                <select className="form-select" value={form.status_lahan} onChange={e => set("status_lahan", e.target.value)} style={{ fontSize: 13 }}>
                  <option value="">Pilih status...</option>
                  {STATUS_LAHAN.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* Estimasi nilai */}
              <div className="col-md-4">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Estimasi Nilai Investasi (Rp)</label>
                <input type="text" className="form-control" placeholder="Contoh: 5000000000" value={form.estimasi_nilai} onChange={e => set("estimasi_nilai", e.target.value)} style={{ fontSize: 14 }} />
              </div>

              {/* Infrastruktur */}
              <div className="col-12">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Infrastruktur Tersedia</label>
                <div className="d-flex flex-wrap gap-2">
                  {INFRASTRUKTUR.map(item => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleInfra(item)}
                      className={`btn btn-sm ${form.infrastruktur.includes(item) ? "btn-success" : "btn-outline-secondary"}`}
                      style={{ fontSize: 12 }}
                    >
                      {form.infrastruktur.includes(item) && <i className="bi bi-check me-1" />}
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Kontak */}
              <div className="col-md-6">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Kontak (Jabatan/Instansi)</label>
                <input type="text" className="form-control" placeholder="Contoh: Kepala Distrik / Dinas Pertanian" value={form.kontak} onChange={e => set("kontak", e.target.value)} style={{ fontSize: 14 }} />
                <div className="form-text">Jangan isi nama pribadi — gunakan jabatan atau instansi.</div>
              </div>

              {/* Catatan lapangan */}
              <div className="col-md-6">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Catatan Lapangan (untuk AI)</label>
                <textarea className="form-control" rows={3} placeholder="Catatan singkat kondisi lapangan..." value={form.catatan_lapangan} onChange={e => set("catatan_lapangan", e.target.value)} style={{ fontSize: 13 }} />
              </div>

              {/* Deskripsi */}
              <div className="col-12">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Deskripsi Potensi <span className="text-danger">*</span></label>
                <textarea className="form-control" rows={4} placeholder="Jelaskan potensi secara lengkap..." value={form.deskripsi} onChange={e => set("deskripsi", e.target.value)} style={{ fontSize: 14 }} />
              </div>

              {/* Foto placeholder */}
              <div className="col-12">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Foto Potensi</label>
                <div className="border-2 border-dashed rounded-3 p-4 text-center" style={{ borderColor: "#cbd5e1", background: "#f8fafc" }}>
                  <i className="bi bi-camera fs-2 text-muted d-block mb-2" />
                  <p className="text-muted mb-1" style={{ fontSize: 13 }}>Seret foto ke sini atau klik untuk unggah</p>
                  <p className="text-muted" style={{ fontSize: 11 }}>Format: JPG, PNG, WEBP · Maks 5 MB per foto</p>
                  <button type="button" className="btn btn-sm btn-outline-secondary mt-2" style={{ fontSize: 12 }}>
                    <i className="bi bi-upload me-1" />Pilih Foto
                  </button>
                  <p className="text-muted mt-2 mb-0" style={{ fontSize: 11 }}>
                    (Upload foto aktif saat Supabase Storage dikonfigurasi)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer sticky */}
          <div className="card-footer d-flex justify-content-between align-items-center" style={{ position: "sticky", bottom: 0, background: "#fff", zIndex: 10 }}>
            <Link href="/admin/potensi" className="btn btn-outline-secondary" style={{ fontSize: 13 }}>Batal</Link>
            <button
              onClick={lanjutKeLangkah2}
              disabled={!valid1}
              className="btn d-flex align-items-center gap-2"
              style={{ background: "#1a5c38", color: "#fff", fontSize: 13 }}
            >
              Lanjut: Tinjau &amp; Kirim
              <i className="bi bi-arrow-right" />
            </button>
          </div>
        </div>
      )}

      {/* ===== LANGKAH 2: TINJAU & KIRIM ===== */}
      {langkah === 2 && (
        <div className="row g-4">
          {/* Panel AI */}
          <div className="col-12">
            <div className="ai-panel">
              <div className="ai-badge">
                <span>🤖</span> AI POTENSIA
              </div>
              {/* Input → Proses → Hasil */}
              <div className="d-flex align-items-center gap-2 mb-3 flex-wrap">
                <span className="badge bg-secondary" style={{ fontSize: 11 }}>Input: catatan + data form</span>
                <i className="bi bi-arrow-right text-muted" />
                <span className="badge bg-primary" style={{ fontSize: 11 }}>Proses: analisis NLP + klasifikasi</span>
                <i className="bi bi-arrow-right text-muted" />
                <span className="badge bg-success" style={{ fontSize: 11 }}>Hasil: ringkasan + skor</span>
              </div>

              {aiLoading ? (
                <div className="d-flex align-items-center gap-2 ai-thinking">
                  <div className="spinner-border spinner-border-sm text-success" role="status" />
                  <span className="text-muted" style={{ fontSize: 13 }}>AI sedang menyusun ringkasan profil...</span>
                </div>
              ) : (
                <>
                  <h6 className="fw-bold mb-2" style={{ fontSize: 13 }}>Ringkasan Profil (disusun AI)</h6>
                  <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6 }}>{ringkasanAI}</p>
                  {skor && (
                    <div className="mt-3">
                      <div className="d-flex align-items-center justify-content-between mb-1">
                        <span style={{ fontSize: 12, fontWeight: 600 }}>Skor Kelayakan</span>
                        <span className="fw-bold" style={{ fontSize: 18, color: skor.total >= 70 ? "#16a34a" : skor.total >= 50 ? "#d97706" : "#dc2626" }}>{skor.total}/100</span>
                      </div>
                      <div className="skor-wrap mb-2">
                        <div className="skor-fill" style={{ width: `${skor.total}%`, background: skor.total >= 70 ? "#16a34a" : skor.total >= 50 ? "#d97706" : "#dc2626" }} />
                      </div>
                      <div className="row g-2">
                        {Object.entries(skor.rincian).map(([k, v]) => (
                          <div key={k} className="col-6 col-md-3">
                            <div style={{ fontSize: 11, color: "#6b7280" }}>{k.replace(/_/g, " ")}</div>
                            <div style={{ fontSize: 13, fontWeight: 700 }}>{v}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Ringkasan data */}
          <div className="col-md-6">
            <div className="card h-100">
              <div className="card-header"><span className="fw-semibold" style={{ fontSize: 13 }}>Data Lapangan</span></div>
              <div className="card-body">
                <dl className="row mb-0" style={{ fontSize: 13 }}>
                  {[
                    ["Nama", form.nama],
                    ["Sektor", SEKTOR.find(s => s.id === parseInt(form.sektor_id))?.nama ?? "-"],
                    ["Distrik", form.distrik],
                    ["Kampung", form.kampung || "-"],
                    ["Koordinat", form.latitude ? `${form.latitude}, ${form.longitude}` : "-"],
                    ["Luas/Kapasitas", form.luas_kapasitas ? `${form.luas_kapasitas} ${form.satuan}` : "-"],
                    ["Status Lahan", form.status_lahan || "-"],
                    ["Estimasi Nilai", form.estimasi_nilai ? `Rp ${parseInt(form.estimasi_nilai.replace(/\D/g, "")).toLocaleString("id-ID")}` : "-"],
                    ["Kontak", form.kontak || "-"],
                  ].map(([k, v]) => (
                    <div key={k} className="col-12 mb-2">
                      <dt className="text-muted fw-normal" style={{ fontSize: 11 }}>{k}</dt>
                      <dd className="mb-0 fw-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card h-100">
              <div className="card-header"><span className="fw-semibold" style={{ fontSize: 13 }}>Infrastruktur & Deskripsi</span></div>
              <div className="card-body">
                <div className="mb-3">
                  <div className="text-muted mb-1" style={{ fontSize: 11 }}>Infrastruktur</div>
                  <div className="d-flex flex-wrap gap-1">
                    {form.infrastruktur.length > 0
                      ? form.infrastruktur.map(i => <span key={i} className="badge bg-success-subtle text-success" style={{ fontSize: 11 }}>{i}</span>)
                      : <span className="text-muted" style={{ fontSize: 12 }}>Belum dipilih</span>}
                  </div>
                </div>
                <div>
                  <div className="text-muted mb-1" style={{ fontSize: 11 }}>Deskripsi</div>
                  <p style={{ fontSize: 13, lineHeight: 1.6 }}>{form.deskripsi}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center p-3 bg-white rounded-3 border" style={{ position: "sticky", bottom: 0 }}>
              <button onClick={() => setLangkah(1)} className="btn btn-outline-secondary d-flex align-items-center gap-1" style={{ fontSize: 13 }}>
                <i className="bi bi-arrow-left" /> Kembali Edit
              </button>
              <button onClick={kirim} className="btn d-flex align-items-center gap-2" style={{ background: "#1a5c38", color: "#fff", fontSize: 13 }}>
                <i className="bi bi-send" /> Ajukan ke Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
