"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { DISTRIK, STATUS_LAHAN, INFRASTRUKTUR } from "@/lib/data/mock-data";
import { formatRupiah } from "@/lib/data/mock-data";

type Langkah = 1 | 2;

interface SektorItem { id: number; nama: string; warna: string; ikon: string; }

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
  estimasi_nilai_investasi: string;
  kontak: string;
  deskripsi: string;
  catatan_ai: string;
  foto: File[];
}

const SATUAN_LIST = ["Ha","m²","m³","Ton/tahun","Unit","KK","Liter/tahun","MW"];

const FORM_INIT: FormData = {
  nama:"", sektor_id:"", distrik:"", kampung:"",
  latitude:"", longitude:"", luas_kapasitas:"", satuan:"Ha",
  status_lahan:"", infrastruktur:[], estimasi_nilai_investasi:"",
  kontak:"", deskripsi:"", catatan_ai:"", foto:[],
};

export default function FormTambahPotensi() {
  const [langkah, setLangkah] = useState<Langkah>(1);
  const [form, setForm]       = useState<FormData>(FORM_INIT);
  const [errors, setErrors]   = useState<Partial<Record<keyof FormData, string>>>({});
  const [aiLoading, setAiLoading] = useState(false);
  const [aiRingkasan, setAiRingkasan] = useState("");
  const [aiSektor, setAiSektor]       = useState("");
  const [aiSkor, setAiSkor]           = useState<number | null>(null);
  const [aiRincian, setAiRincian]     = useState<Record<string, number> | null>(null);
  const [submitted, setSubmitted]     = useState(false);
  const [submitting, setSubmitting]   = useState(false);
  const [sektorList, setSektorList]   = useState<SektorItem[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/referensi/sektor")
      .then(r => r.json())
      .then(d => setSektorList(d.data ?? []))
      .catch(() => {});
  }, []);

  /* ---- Helpers ---- */
  const set = (k: keyof FormData, v: string | string[]) =>
    setForm(f => ({ ...f, [k]: v }));

  const toggleInfra = (item: string) => {
    setForm(f => ({
      ...f,
      infrastruktur: f.infrastruktur.includes(item)
        ? f.infrastruktur.filter(x => x !== item)
        : [...f.infrastruktur, item],
    }));
  };

  const ambilGPS = () => {
    if (!navigator.geolocation) return alert("Browser tidak mendukung GPS.");
    navigator.geolocation.getCurrentPosition(
      pos => {
        set("latitude",  pos.coords.latitude.toFixed(7));
        set("longitude", pos.coords.longitude.toFixed(7));
      },
      () => alert("Gagal mengambil lokasi. Pastikan izin lokasi diaktifkan.")
    );
  };

  /* ---- Validasi Langkah 1 ---- */
  const validasiLangkah1 = (): boolean => {
    const e: typeof errors = {};
    if (!form.nama.trim())              e.nama              = "Nama wajib diisi";
    if (!form.sektor_id)                e.sektor_id         = "Sektor wajib dipilih";
    if (!form.distrik)                  e.distrik           = "Distrik wajib dipilih";
    if (!form.luas_kapasitas)           e.luas_kapasitas    = "Luas/kapasitas wajib diisi";
    if (!form.status_lahan)             e.status_lahan      = "Status lahan wajib dipilih";
    if (!form.estimasi_nilai_investasi) e.estimasi_nilai_investasi = "Estimasi nilai wajib diisi";
    if (!form.kontak.trim())            e.kontak            = "Kontak wajib diisi";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ---- Proses AI sebelum masuk langkah 2 ---- */
  const prosesAI = async () => {
    setAiLoading(true);
    try {
      // Paralel: ringkasan + skor
      const [resRingkasan, resSkor] = await Promise.all([
        fetch("/api/ai/ringkasan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nama: form.nama,
            catatan: form.catatan_ai || form.deskripsi,
            sektor_manual: sektorList.find(s => s.id.toString() === form.sektor_id)?.nama,
          }),
        }),
        fetch("/api/ai/skor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            infrastruktur_list: form.infrastruktur,
            status_lahan: form.status_lahan,
            estimasi_nilai_investasi: parseInt(form.estimasi_nilai_investasi.replace(/\D/g,"")) || 0,
            nama: form.nama,
            deskripsi: form.deskripsi,
            kontak: form.kontak,
            foto_count: form.foto.length,
          }),
        }),
      ]);

      const dataRingkasan = await resRingkasan.json() as { ringkasan?: string; sektor_saran?: string };
      const dataSkor      = await resSkor.json() as { skor_kelayakan?: number; rincian?: Record<string, number> };

      if (dataRingkasan.ringkasan)   setAiRingkasan(dataRingkasan.ringkasan);
      if (dataRingkasan.sektor_saran) setAiSektor(dataRingkasan.sektor_saran);
      if (dataSkor.skor_kelayakan != null) setAiSkor(dataSkor.skor_kelayakan);
      if (dataSkor.rincian)          setAiRincian(dataSkor.rincian);
    } catch {
      setAiRingkasan("Gagal menghubungi AI. Silakan isi ringkasan secara manual.");
    }
    setAiLoading(false);
  };

  const lanjutKeLangkah2 = async () => {
    if (!validasiLangkah1()) return;
    await prosesAI();
    setLangkah(2);
  };

  /* ---- Submit ---- */
  const handleSubmit = async (asDraft = false) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/potensi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: form.nama,
          sektor_id: form.sektor_id,
          distrik: form.distrik,
          kampung: form.kampung,
          latitude: form.latitude,
          longitude: form.longitude,
          luas_kapasitas: form.luas_kapasitas,
          satuan: form.satuan,
          status_lahan: form.status_lahan,
          infrastruktur: form.infrastruktur,
          estimasi_nilai_investasi: form.estimasi_nilai_investasi,
          kontak: form.kontak,
          deskripsi: form.deskripsi,
          ringkasan_ai: aiRingkasan,
          skor_kelayakan: aiSkor,
          skor_rincian: aiRincian,
          status: asDraft ? "draft" : "diajukan",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Gagal menyimpan.");
      setSubmitted(true);
    } catch (e) {
      alert(String(e));
    }
    setSubmitting(false);
  };

  if (submitted) return <SelesaiPanel nama={form.nama} skor={aiSkor ?? 0} />;

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-lg-8">
        {/* Header */}
        <div className="d-flex align-items-center gap-2 mb-4">
          <Link href="/admin/potensi" className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1">
            <i className="bi bi-arrow-left"></i>
          </Link>
          <div>
            <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 22 }}>Tambah Potensi</h1>
            <p className="text-muted small mb-0">Formulir pendataan potensi investasi lapangan</p>
          </div>
        </div>

        {/* Stepper */}
        <div className="form-stepper mb-4">
          <div className={`form-stepper-step ${langkah >= 1 ? (langkah > 1 ? "done" : "active") : ""}`}>
            <div className="d-flex align-items-center justify-content-center gap-2">
              <span className={`rounded-circle d-inline-flex align-items-center justify-content-center fw-bold`}
                style={{ width: 24, height: 24, fontSize: 12,
                  background: langkah > 1 ? "#2d7a50" : langkah === 1 ? "#1a5c38" : "#e2e8f0",
                  color: langkah >= 1 ? "#fff" : "#64748b" }}>
                {langkah > 1 ? <i className="bi bi-check-lg" style={{ fontSize: 11 }}></i> : "1"}
              </span>
              <span className="d-none d-sm-inline">Data Lapangan</span>
              <span className="d-sm-none">Langkah 1</span>
            </div>
          </div>
          <div className={`form-stepper-step ${langkah === 2 ? "active" : ""}`}>
            <div className="d-flex align-items-center justify-content-center gap-2">
              <span className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold"
                style={{ width: 24, height: 24, fontSize: 12,
                  background: langkah === 2 ? "#1a5c38" : "#e2e8f0",
                  color: langkah === 2 ? "#fff" : "#64748b" }}>
                2
              </span>
              <span className="d-none d-sm-inline">Tinjau &amp; Kirim</span>
              <span className="d-sm-none">Langkah 2</span>
            </div>
          </div>
        </div>

        {/* ==================== LANGKAH 1 ==================== */}
        {langkah === 1 && (
          <div className="card border-0 shadow-sm">
            <div className="card-header">
              <span className="fw-semibold d-flex align-items-center gap-2" style={{ fontSize: 15 }}>
                <i className="bi bi-clipboard2-data-fill text-success"></i> Data Lapangan
              </span>
            </div>
            <div className="card-body">
              {/* Nama */}
              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="nama">
                  Nama Potensi <span className="text-danger">*</span>
                </label>
                <input id="nama" type="text" className={`form-control ${errors.nama ? "is-invalid" : ""}`}
                  placeholder="cth: Perkebunan Kakao Sentani"
                  value={form.nama} onChange={e => set("nama", e.target.value)} />
                {errors.nama && <div className="invalid-feedback">{errors.nama}</div>}
              </div>

              {/* Sektor + Distrik */}
              <div className="row g-3 mb-3">
                <div className="col-sm-6">
                  <label className="form-label fw-semibold" htmlFor="sektor">
                    Sektor <span className="text-danger">*</span>
                  </label>
                  <select id="sektor" className={`form-select ${errors.sektor_id ? "is-invalid" : ""}`}
                    value={form.sektor_id} onChange={e => set("sektor_id", e.target.value)}>
                    <option value="">-- Pilih Sektor --</option>
                    {sektorList.map(s => (
                      <option key={s.id} value={s.id.toString()}>{s.nama}</option>
                    ))}
                  </select>
                  {errors.sektor_id && <div className="invalid-feedback">{errors.sektor_id}</div>}
                </div>
                <div className="col-sm-6">
                  <label className="form-label fw-semibold" htmlFor="distrik">
                    Distrik <span className="text-danger">*</span>
                  </label>
                  <select id="distrik" className={`form-select ${errors.distrik ? "is-invalid" : ""}`}
                    value={form.distrik} onChange={e => set("distrik", e.target.value)}>
                    <option value="">-- Pilih Distrik --</option>
                    {DISTRIK.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  {errors.distrik && <div className="invalid-feedback">{errors.distrik}</div>}
                </div>
              </div>

              {/* Kampung */}
              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="kampung">Nama Kampung</label>
                <input id="kampung" type="text" className="form-control"
                  placeholder="cth: Kampung Nolokla"
                  value={form.kampung} onChange={e => set("kampung", e.target.value)} />
              </div>

              {/* Koordinat */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Koordinat Lokasi
                  <span className="text-muted fw-normal ms-1" style={{ fontSize: 11 }}>(isi manual atau dari GPS)</span>
                </label>
                <div className="row g-2 align-items-end">
                  <div className="col">
                    <input type="text" className="form-control form-control-sm" placeholder="Latitude (mis. -2.595)"
                      value={form.latitude} onChange={e => set("latitude", e.target.value)} aria-label="Latitude" />
                  </div>
                  <div className="col">
                    <input type="text" className="form-control form-control-sm" placeholder="Longitude (mis. 140.510)"
                      value={form.longitude} onChange={e => set("longitude", e.target.value)} aria-label="Longitude" />
                  </div>
                  <div className="col-auto">
                    <button type="button" className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1" onClick={ambilGPS}>
                      <i className="bi bi-crosshair2"></i>
                      <span className="d-none d-sm-inline">GPS</span>
                    </button>
                  </div>
                </div>
                <div className="form-text">
                  <i className="bi bi-info-circle me-1"></i>
                  Koordinat digunakan untuk peta GIS. Contoh ilustratif OK untuk demo.
                </div>
              </div>

              {/* Luas + Satuan */}
              <div className="row g-3 mb-3">
                <div className="col-sm-7">
                  <label className="form-label fw-semibold" htmlFor="luas">
                    Luas / Kapasitas <span className="text-danger">*</span>
                  </label>
                  <input id="luas" type="number" min="0" step="0.01"
                    className={`form-control ${errors.luas_kapasitas ? "is-invalid" : ""}`}
                    placeholder="cth: 150"
                    value={form.luas_kapasitas} onChange={e => set("luas_kapasitas", e.target.value)} />
                  {errors.luas_kapasitas && <div className="invalid-feedback">{errors.luas_kapasitas}</div>}
                </div>
                <div className="col-sm-5">
                  <label className="form-label fw-semibold" htmlFor="satuan">Satuan</label>
                  <select id="satuan" className="form-select" value={form.satuan}
                    onChange={e => set("satuan", e.target.value)}>
                    {SATUAN_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              {/* Status Lahan */}
              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="status_lahan">
                  Status Lahan <span className="text-danger">*</span>
                </label>
                <select id="status_lahan" className={`form-select ${errors.status_lahan ? "is-invalid" : ""}`}
                  value={form.status_lahan} onChange={e => set("status_lahan", e.target.value)}>
                  <option value="">-- Pilih Status Lahan --</option>
                  {STATUS_LAHAN.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.status_lahan && <div className="invalid-feedback">{errors.status_lahan}</div>}
              </div>

              {/* Infrastruktur */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Infrastruktur Tersedia</label>
                <div className="d-flex flex-wrap gap-2">
                  {INFRASTRUKTUR.map(inf => (
                    <button key={inf} type="button"
                      onClick={() => toggleInfra(inf)}
                      className={`btn btn-sm d-flex align-items-center gap-1 ${
                        form.infrastruktur.includes(inf)
                          ? "btn-success"
                          : "btn-outline-secondary"
                      }`}
                      aria-pressed={form.infrastruktur.includes(inf)}
                    >
                      {form.infrastruktur.includes(inf)
                        ? <i className="bi bi-check-circle-fill"></i>
                        : <i className="bi bi-circle"></i>}
                      {inf}
                    </button>
                  ))}
                </div>
              </div>

              {/* Nilai Investasi */}
              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="nilai">
                  Estimasi Nilai Investasi (Rp) <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text">Rp</span>
                  <input id="nilai" type="number" min="0"
                    className={`form-control ${errors.estimasi_nilai_investasi ? "is-invalid" : ""}`}
                    placeholder="cth: 4500000000"
                    value={form.estimasi_nilai_investasi}
                    onChange={e => set("estimasi_nilai_investasi", e.target.value)} />
                  {errors.estimasi_nilai_investasi && (
                    <div className="invalid-feedback">{errors.estimasi_nilai_investasi}</div>
                  )}
                </div>
                {form.estimasi_nilai_investasi && (
                  <div className="form-text text-success fw-semibold">
                    = {formatRupiah(parseInt(form.estimasi_nilai_investasi) || 0)}
                  </div>
                )}
              </div>

              {/* Kontak */}
              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="kontak">
                  Kontak <span className="text-danger">*</span>
                  <span className="text-muted fw-normal ms-1" style={{ fontSize: 11 }}>(jabatan/instansi, bukan nama pribadi)</span>
                </label>
                <input id="kontak" type="text"
                  className={`form-control ${errors.kontak ? "is-invalid" : ""}`}
                  placeholder="cth: Kepala Distrik Sentani / Dinas Pertanian"
                  value={form.kontak} onChange={e => set("kontak", e.target.value)} />
                {errors.kontak && <div className="invalid-feedback">{errors.kontak}</div>}
              </div>

              {/* Deskripsi */}
              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="deskripsi">Deskripsi Potensi</label>
                <textarea id="deskripsi" rows={3} className="form-control"
                  placeholder="Deskripsikan potensi secara singkat..."
                  value={form.deskripsi} onChange={e => set("deskripsi", e.target.value)} />
              </div>

              {/* Catatan untuk AI */}
              <div className="mb-3 p-3 rounded-3 border border-success border-opacity-25 bg-success bg-opacity-10">
                <label className="form-label fw-semibold d-flex align-items-center gap-2" htmlFor="catatan_ai">
                  <i className="bi bi-cpu-fill text-success"></i>
                  Catatan Lapangan untuk AI
                  <span className="badge bg-success" style={{ fontSize: 9 }}>Fitur AI</span>
                </label>
                <textarea id="catatan_ai" rows={2} className="form-control"
                  placeholder="Catatan singkat yang akan diproses AI untuk menyusun ringkasan profil..."
                  value={form.catatan_ai} onChange={e => set("catatan_ai", e.target.value)} />
                <div className="form-text">
                  <i className="bi bi-lightbulb-fill text-warning me-1"></i>
                  AI akan menggunakan catatan ini untuk menyusun ringkasan profil dan mengklasifikasikan sektor secara otomatis.
                </div>
              </div>

              {/* Upload foto */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Foto Potensi</label>
                <div
                  className="border border-dashed rounded-3 p-4 text-center"
                  style={{ borderColor: "#cbd5e1", borderStyle: "dashed", cursor: "pointer", background: "#fafafa" }}
                  onClick={() => fileRef.current?.click()}
                  onKeyDown={e => e.key === "Enter" && fileRef.current?.click()}
                  role="button" tabIndex={0} aria-label="Unggah foto"
                >
                  <i className="bi bi-cloud-upload fs-2 text-muted d-block mb-2"></i>
                  <p className="mb-1 text-muted" style={{ fontSize: 13 }}>Klik atau seret foto ke sini</p>
                  <p className="text-muted" style={{ fontSize: 11 }}>JPG, PNG, WEBP — Maks 5 MB per foto</p>
                  <input ref={fileRef} type="file" accept="image/*" multiple className="d-none"
                    onChange={e => {
                      if (e.target.files) {
                        setForm(f => ({ ...f, foto: [...f.foto, ...Array.from(e.target.files!)] }));
                      }
                    }} />
                </div>
                {form.foto.length > 0 && (
                  <div className="d-flex flex-wrap gap-2 mt-2">
                    {form.foto.map((f, i) => (
                      <div key={i} className="position-relative">
                        <img src={URL.createObjectURL(f)} alt={`Foto ${i+1}`}
                          className="rounded-2 object-fit-cover"
                          style={{ width: 72, height: 72, objectFit: "cover" }} />
                        <button
                          type="button"
                          className="btn btn-danger btn-sm position-absolute top-0 end-0 rounded-circle p-0 d-flex align-items-center justify-content-center"
                          style={{ width: 20, height: 20, fontSize: 10, transform: "translate(30%,-30%)" }}
                          onClick={() => setForm(fr => ({ ...fr, foto: fr.foto.filter((_, j) => j !== i) }))}
                          aria-label={`Hapus foto ${i+1}`}
                        >
                          <i className="bi bi-x"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer form — sticky di mobile */}
            <div className="card-footer bg-white d-flex justify-content-between align-items-center gap-2 sticky-bottom">
              <Link href="/admin/potensi" className="btn btn-outline-secondary d-flex align-items-center gap-1">
                <i className="bi bi-arrow-left"></i> Batal
              </Link>
              <button onClick={lanjutKeLangkah2}
                disabled={aiLoading}
                className="btn btn-success d-flex align-items-center gap-2 px-4">
                {aiLoading ? (
                  <><div className="spinner-border spinner-border-sm" role="status"><span className="visually-hidden">Memproses...</span></div> AI sedang memproses...</>
                ) : (
                  <><i className="bi bi-cpu-fill"></i> Lanjut — Tinjau &amp; Proses AI</>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ==================== LANGKAH 2: TINJAU & KIRIM ==================== */}
        {langkah === 2 && (
          <>
            {/* Panel AI */}
            <div className="ai-panel mb-4">
              <span className="ai-badge">
                <i className="bi bi-cpu-fill me-1"></i> Hasil Analisis AI
              </span>
              <div className="row g-3">
                {/* Ringkasan */}
                <div className="col-md-8">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className="bi bi-pencil-square text-success"></i>
                    <span className="fw-semibold" style={{ fontSize: 13 }}>Ringkasan Profil (AI)</span>
                  </div>
                  <p className="mb-2" style={{ fontSize: 13, lineHeight: 1.6, color: "#374151" }}>
                    {aiRingkasan || "Ringkasan sedang disiapkan..."}
                  </p>
                  {aiSektor && (
                    <span className="badge bg-success-subtle text-success border border-success border-opacity-25 d-inline-flex align-items-center gap-1">
                      <i className="bi bi-check-circle-fill" style={{ fontSize: 10 }}></i>
                      Sektor disarankan: {aiSektor}
                    </span>
                  )}
                </div>
                {/* Skor */}
                <div className="col-md-4">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className="bi bi-bar-chart-line-fill text-success"></i>
                    <span className="fw-semibold" style={{ fontSize: 13 }}>Skor Kelayakan (AI)</span>
                  </div>
                  {aiSkor != null ? (
                    <>
                      <div className="d-flex align-items-baseline gap-1 mb-2">
                        <span className="fw-bold" style={{
                          fontSize: 36, fontFamily: "Plus Jakarta Sans",
                          color: aiSkor >= 80 ? "#16a34a" : aiSkor >= 65 ? "#d97706" : "#dc2626"
                        }}>{aiSkor}</span>
                        <span className="text-muted">/100</span>
                      </div>
                      <div className="skor-wrap mb-3">
                        <div className="skor-fill" style={{
                          width: `${aiSkor}%`,
                          backgroundColor: aiSkor >= 80 ? "#16a34a" : aiSkor >= 65 ? "#d97706" : "#dc2626"
                        }}></div>
                      </div>
                      {aiRincian && (
                        <div className="small">
                          {Object.entries(aiRincian).map(([k, v]) => {
                            const maks = k==="infrastruktur"?30:k==="kelengkapan_data"?20:25;
                            return (
                              <div key={k} className="d-flex justify-content-between text-muted mb-1" style={{ fontSize: 11 }}>
                                <span>{k.replace(/_/g," ")}</span>
                                <span className="fw-semibold text-dark">{v}/{maks}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-muted small">Menghitung skor...</div>
                  )}
                </div>
              </div>

              {/* Input → Proses → Hasil */}
              <div className="d-flex flex-wrap gap-2 mt-3 pt-3 border-top border-success border-opacity-25">
                {[
                  { label: "Input",  warna: "secondary", teks: "Catatan lapangan + data form" },
                  { label: "Proses", warna: "primary",   teks: "NLP + formula skor tertimbang" },
                  { label: "Hasil",  warna: "success",   teks: "Ringkasan + skor kelayakan" },
                ].map(({ label, warna, teks }) => (
                  <span key={label} className={`d-inline-flex align-items-center gap-1 px-2 py-1 rounded-2 bg-${warna} bg-opacity-10 text-${warna}`}
                    style={{ fontSize: 11 }}>
                    <span className="fw-bold">{label}:</span> {teks}
                  </span>
                ))}
              </div>
            </div>

            {/* Ringkasan data */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-header d-flex align-items-center gap-2">
                <i className="bi bi-eye-fill text-success"></i>
                <span className="fw-semibold" style={{ fontSize: 15 }}>Ringkasan Data</span>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  {[
                    { label: "Nama Potensi",           nilai: form.nama },
                    { label: "Sektor", nilai: sektorList.find(s=>s.id.toString()===form.sektor_id)?.nama ?? "-" },
                    { label: "Distrik",                 nilai: form.distrik },
                    { label: "Kampung",                 nilai: form.kampung || "-" },
                    { label: "Koordinat",               nilai: form.latitude && form.longitude ? `${form.latitude}, ${form.longitude}` : "Belum diisi" },
                    { label: "Luas/Kapasitas",          nilai: form.luas_kapasitas ? `${form.luas_kapasitas} ${form.satuan}` : "-" },
                    { label: "Status Lahan",            nilai: form.status_lahan },
                    { label: "Estimasi Nilai Investasi",nilai: formatRupiah(parseInt(form.estimasi_nilai_investasi)||0) },
                    { label: "Kontak",                  nilai: form.kontak },
                    { label: "Infrastruktur",           nilai: form.infrastruktur.length > 0 ? form.infrastruktur.join(", ") : "Tidak ada" },
                    { label: "Jumlah Foto",             nilai: `${form.foto.length} foto` },
                  ].map(({ label, nilai }) => (
                    <div key={label} className="col-sm-6">
                      <div className="text-muted" style={{ fontSize: 11 }}>{label}</div>
                      <div className="fw-medium" style={{ fontSize: 13 }}>{nilai}</div>
                    </div>
                  ))}
                </div>

                {form.deskripsi && (
                  <div className="mt-3 pt-3 border-top">
                    <div className="text-muted small mb-1">Deskripsi</div>
                    <p className="mb-0" style={{ fontSize: 13 }}>{form.deskripsi}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer — sticky mobile */}
            <div className="d-flex justify-content-between align-items-center gap-2 sticky-bottom bg-white py-3 border-top">
              <button onClick={() => setLangkah(1)} className="btn btn-outline-secondary d-flex align-items-center gap-1">
                <i className="bi bi-arrow-left"></i> Kembali
              </button>
              <div className="d-flex gap-2">
                <button
                  onClick={() => handleSubmit(true)}
                  disabled={submitting}
                  className="btn btn-outline-secondary d-flex align-items-center gap-1">
                  <i className="bi bi-floppy2"></i>
                  <span className="d-none d-sm-inline">Simpan Draft</span>
                  <span className="d-sm-none">Draft</span>
                </button>
                <button
                  onClick={() => handleSubmit(false)}
                  disabled={submitting}
                  className="btn btn-success d-flex align-items-center gap-2 px-4">
                  {submitting
                    ? <><div className="spinner-border spinner-border-sm" role="status"><span className="visually-hidden">Menyimpan...</span></div> Menyimpan...</>
                    : <><i className="bi bi-send-fill"></i> Kirim untuk Divalidasi</>
                  }
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function SelesaiPanel({ nama, skor }: { nama: string; skor: number }) {
  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-6">
        <div className="card border-0 shadow-sm text-center p-5">
          <div className="mb-4">
            <div className="rounded-circle d-inline-flex align-items-center justify-content-center bg-success text-white mb-3"
              style={{ width: 72, height: 72 }}>
              <i className="bi bi-check-lg fs-1"></i>
            </div>
            <h2 className="fw-bold" style={{ fontFamily: "Plus Jakarta Sans" }}>Data Berhasil Dikirim!</h2>
            <p className="text-muted">
              Potensi <strong>{nama}</strong> telah dikirim untuk divalidasi oleh Admin DPMPTSP.
            </p>
          </div>
          <div className="p-3 rounded-3 bg-success bg-opacity-10 border border-success border-opacity-25 mb-4">
            <div className="text-muted small mb-1">Skor Kelayakan AI</div>
            <div className="fw-bold" style={{ fontSize: 32, fontFamily: "Plus Jakarta Sans",
              color: skor >= 80 ? "#16a34a" : skor >= 65 ? "#d97706" : "#dc2626" }}>
              {skor}/100
            </div>
          </div>
          <div className="d-flex flex-column gap-2">
            <Link href="/admin/potensi/tambah" className="btn btn-success d-flex align-items-center justify-content-center gap-2">
              <i className="bi bi-plus-lg"></i> Tambah Potensi Lain
            </Link>
            <Link href="/admin/potensi" className="btn btn-outline-secondary d-flex align-items-center justify-content-center gap-2">
              <i className="bi bi-list-ul"></i> Lihat Daftar Potensi
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
