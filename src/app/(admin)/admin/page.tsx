"use client";
import AdminShell from "@/components/admin/AdminShell";
import { POTENSI_DATA, STATS, formatRupiah } from "@/lib/data/mock-data";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { getDemoSession } from "@/lib/auth/demo-auth";

// Status distribusi simulasi
const STATUS_DIST = [
  { label: "Draft", jumlah: 3, warna: "#6b7280", badge: "badge-draft" },
  { label: "Diajukan", jumlah: 4, warna: "#d97706", badge: "badge-diajukan" },
  { label: "Tervalidasi", jumlah: 3, warna: "#0284c7", badge: "badge-tervalidasi" },
  { label: "Dipublikasikan", jumlah: POTENSI_DATA.length, warna: "#16a34a", badge: "badge-dipublikasikan" },
];

function GrafikSektor() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let chart: import("chart.js").Chart | null = null;
    async function init() {
      const { Chart, registerables } = await import("chart.js");
      Chart.register(...registerables);
      if (!ref.current) return;
      Chart.getChart(ref.current)?.destroy();
      chart = new Chart(ref.current, {
        type: "doughnut",
        data: {
          labels: STATS.per_sektor.map(s => s.nama),
          datasets: [{
            data: STATS.per_sektor.map(s => s.jumlah),
            backgroundColor: STATS.per_sektor.map(s => s.warna),
            borderWidth: 2,
            borderColor: "#fff",
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: "bottom", labels: { font: { size: 11 }, padding: 12 } } },
        },
      });
    }
    init();
    return () => { chart?.destroy(); };
  }, []);
  return <canvas ref={ref} />;
}

function GrafikDistrik() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let chart: import("chart.js").Chart | null = null;
    async function init() {
      const { Chart, registerables } = await import("chart.js");
      Chart.register(...registerables);
      if (!ref.current) return;
      Chart.getChart(ref.current)?.destroy();
      const data = STATS.per_distrik.sort((a, b) => b.jumlah - a.jumlah);
      chart = new Chart(ref.current, {
        type: "bar",
        data: {
          labels: data.map(d => d.nama),
          datasets: [{
            label: "Jumlah Potensi",
            data: data.map(d => d.jumlah),
            backgroundColor: "#1a5c38",
            borderRadius: 6,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { stepSize: 1, font: { size: 11 } } },
            x: { ticks: { font: { size: 10 } } },
          },
        },
      });
    }
    init();
    return () => { chart?.destroy(); };
  }, []);
  return <canvas ref={ref} />;
}

export default function DashboardPage() {
  const session = typeof window !== "undefined" ? getDemoSession() : null;
  const terbaru = [...POTENSI_DATA].sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()).slice(0, 5);

  return (
    <AdminShell>
      {/* Page header */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 22 }}>Dashboard</h1>
          <p className="text-muted mb-0" style={{ fontSize: 13 }}>Ringkasan data potensi investasi Kabupaten Jayapura</p>
        </div>
        <Link href="/admin/potensi/tambah" className="btn btn-sm d-flex align-items-center gap-1" style={{ background: "#1a5c38", color: "#fff", fontSize: 13 }}>
          <i className="bi bi-plus-lg" /> Tambah Potensi
        </Link>
      </div>

      {/* Stat cards */}
      <div className="row g-3 mb-4">
        {[
          { label: "Total Potensi", nilai: STATS.total_potensi, ikon: "bi-geo-alt-fill", bg: "#1a5c38", sub: "data terdata" },
          { label: "Total Nilai Investasi", nilai: formatRupiah(STATS.total_nilai), ikon: "bi-currency-dollar", bg: "#c9a227", sub: "estimasi keseluruhan" },
          { label: "Distrik Tercakup", nilai: STATS.total_distrik, ikon: "bi-map-fill", bg: "#1a4a7a", sub: "dari 19 distrik" },
          { label: "Dipublikasikan", nilai: POTENSI_DATA.length, ikon: "bi-check-circle-fill", bg: "#16a34a", sub: "siap untuk investor" },
        ].map(({ label, nilai, ikon, bg, sub }) => (
          <div key={label} className="col-6 col-xl-3">
            <div className="card stat-card h-100" style={{ background: bg }}>
              <div className="card-body p-3 text-white">
                <div className="d-flex align-items-start justify-content-between">
                  <div>
                    <div style={{ fontSize: 11, opacity: 0.8, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
                    <div className="fw-bold mt-1" style={{ fontSize: 22, fontFamily: "Plus Jakarta Sans" }}>{nilai}</div>
                    <div style={{ fontSize: 11, opacity: 0.7 }}>{sub}</div>
                  </div>
                  <i className={`bi ${ikon}`} style={{ fontSize: 28, opacity: 0.3 }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Status alur */}
      <div className="card mb-4">
        <div className="card-header d-flex align-items-center justify-content-between">
          <span className="fw-semibold" style={{ fontSize: 14 }}>Status Alur Validasi</span>
        </div>
        <div className="card-body">
          <div className="row g-3">
            {STATUS_DIST.map(s => (
              <div key={s.label} className="col-6 col-md-3">
                <div className="text-center p-3 rounded-3" style={{ background: `${s.warna}15` }}>
                  <div className="fw-bold" style={{ fontSize: 28, color: s.warna }}>{s.jumlah}</div>
                  <span className={`badge ${s.badge} mt-1`} style={{ fontSize: 11 }}>{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grafik */}
      <div className="row g-3 mb-4">
        <div className="col-md-5">
          <div className="card h-100">
            <div className="card-header">
              <span className="fw-semibold" style={{ fontSize: 14 }}>Sebaran per Sektor</span>
            </div>
            <div className="card-body" style={{ height: 260 }}>
              <GrafikSektor />
            </div>
          </div>
        </div>
        <div className="col-md-7">
          <div className="card h-100">
            <div className="card-header">
              <span className="fw-semibold" style={{ fontSize: 14 }}>Sebaran per Distrik</span>
            </div>
            <div className="card-body" style={{ height: 260 }}>
              <GrafikDistrik />
            </div>
          </div>
        </div>
      </div>

      {/* Tabel terbaru */}
      <div className="card">
        <div className="card-header d-flex align-items-center justify-content-between">
          <span className="fw-semibold" style={{ fontSize: 14 }}>Potensi Terbaru</span>
          <Link href="/admin/potensi" className="btn btn-sm btn-outline-secondary" style={{ fontSize: 12 }}>Lihat Semua</Link>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-potensi table-hover mb-0">
              <thead>
                <tr>
                  <th>Nama Potensi</th>
                  <th>Sektor</th>
                  <th>Distrik</th>
                  <th>Nilai Investasi</th>
                  <th>Skor</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {terbaru.map(p => (
                  <tr key={p.id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img src={p.foto_utama} alt="" className="rounded" style={{ width: 36, height: 36, objectFit: "cover" }} />
                        <span style={{ fontSize: 13, fontWeight: 500 }}>{p.nama}</span>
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
                      <span className="fw-bold" style={{ fontSize: 13, color: p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626" }}>
                        {p.skor_kelayakan}
                      </span>
                    </td>
                    <td><span className="badge badge-dipublikasikan" style={{ fontSize: 11 }}>Dipublikasikan</span></td>
                    <td>
                      <Link href={`/admin/potensi/${p.id}`} className="btn btn-sm btn-outline-secondary" style={{ fontSize: 11 }}>
                        <i className="bi bi-pencil" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
