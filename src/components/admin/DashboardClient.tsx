"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { SEKTOR, formatRupiah } from "@/lib/data/mock-data";
import type { PotensiItem } from "@/lib/data/mock-data";

export default function DashboardClient() {
  const [data, setData] = useState<PotensiItem[]>([]);
  const [loading, setLoading] = useState(true);
  const refDonat  = useRef<HTMLCanvasElement>(null);
  const refBatang = useRef<HTMLCanvasElement>(null);
  const chartDonat  = useRef<import("chart.js").Chart | null>(null);
  const chartBatang = useRef<import("chart.js").Chart | null>(null);

  useEffect(() => {
    fetch("/api/potensi").then(r => r.json()).then(d => { setData(d.data ?? []); setLoading(false); });
  }, []);

  useEffect(() => {
    if (loading || !data.length) return;
    (async () => {
      const { Chart, registerables } = await import("chart.js");
      Chart.register(...registerables);

      const perSektor = SEKTOR.map(s => ({
        nama: s.nama, warna: s.warna,
        jumlah: data.filter(p => p.sektor === s.nama).length,
      })).filter(s => s.jumlah > 0);

      const perDistrik = Array.from(
        data.reduce((m, p) => { m.set(p.distrik, (m.get(p.distrik) ?? 0) + 1); return m; }, new Map<string, number>()),
        ([nama, jumlah]) => ({ nama, jumlah })
      ).sort((a, b) => b.jumlah - a.jumlah).slice(0, 8);

      if (refDonat.current) {
        chartDonat.current?.destroy();
        chartDonat.current = new Chart(refDonat.current, {
          type: "doughnut",
          data: {
            labels: perSektor.map(s => s.nama),
            datasets: [{ data: perSektor.map(s => s.jumlah), backgroundColor: perSektor.map(s => s.warna), borderWidth: 2, borderColor: "#fff" }],
          },
          options: { responsive: true, plugins: { legend: { position: "bottom", labels: { font: { size: 11 }, padding: 12 } } }, cutout: "65%" },
        });
      }

      if (refBatang.current) {
        chartBatang.current?.destroy();
        chartBatang.current = new Chart(refBatang.current, {
          type: "bar",
          data: {
            labels: perDistrik.map(d => d.nama),
            datasets: [{ label: "Jumlah Potensi", data: perDistrik.map(d => d.jumlah), backgroundColor: "#1a5c38", borderRadius: 6, borderSkipped: false }],
          },
          options: {
            responsive: true,
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: "#f1f5f9" } }, x: { ticks: { font: { size: 11 } }, grid: { display: false } } },
            plugins: { legend: { display: false } },
          },
        });
      }
    })();
    return () => { chartDonat.current?.destroy(); chartBatang.current?.destroy(); };
  }, [data, loading]);

  const totalNilai = data.reduce((s, p) => s + (p.estimasi_nilai_investasi ?? 0), 0);
  const rataScore  = data.length ? Math.round(data.reduce((s, p) => s + (p.skor_kelayakan ?? 0), 0) / data.length) : 0;
  const distrikSet = new Set(data.map(p => p.distrik)).size;
  const terbaru    = [...data].sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()).slice(0, 5);
  const perSektor  = SEKTOR.map(s => ({ ...s, jumlah: data.filter(p => p.sektor === s.nama).length })).filter(s => s.jumlah > 0);

  const statCards = [
    { label: "Total Potensi",        nilai: data.length,              ikon: "bi-clipboard-data-fill", bg: "#1a5c38", sub: "data terdata" },
    { label: "Total Estimasi Nilai", nilai: formatRupiah(totalNilai), ikon: "bi-cash-stack",           bg: "#1a4a7a", sub: "nilai investasi" },
    { label: "Distrik Tercakup",     nilai: `${distrikSet}/19`,       ikon: "bi-pin-map-fill",         bg: "#b45309", sub: "dari 19 distrik" },
    { label: "Rata-rata Skor",       nilai: rataScore,                ikon: "bi-star-fill",            bg: "#7c3aed", sub: "skor kelayakan" },
  ];

  return (
    <>
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <h1 className="fw-bold mb-0" style={{ fontFamily: "Plus Jakarta Sans", fontSize: 22 }}>Dashboard</h1>
          <p className="text-muted small mb-0">Ringkasan data potensi investasi Kabupaten Jayapura</p>
        </div>
        <div className="d-flex gap-2">
          <Link href="/admin/validasi" className="btn btn-outline-warning btn-sm d-flex align-items-center gap-1">
            <i className="bi bi-check2-square"></i> Validasi
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-success" role="status" /></div>
      ) : (
        <>
          {/* Stat cards */}
          <div className="row g-3 mb-4">
            {statCards.map(({ label, nilai, ikon, bg, sub }) => (
              <div key={label} className="col-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100" style={{ background: bg }}>
                  <div className="card-body d-flex align-items-center gap-3">
                    <div className="rounded-3 d-flex align-items-center justify-content-center"
                      style={{ width: 48, height: 48, background: "rgba(255,255,255,0.15)", flexShrink: 0 }}>
                      <i className={`bi ${ikon} fs-4 text-white`}></i>
                    </div>
                    <div>
                      <div className="text-white fw-bold" style={{ fontSize: 20, fontFamily: "Plus Jakarta Sans" }}>{nilai}</div>
                      <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>{label}</div>
                      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10 }}>{sub}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Grafik */}
          <div className="row g-3 mb-4">
            <div className="col-md-5">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-header d-flex align-items-center gap-2">
                  <i className="bi bi-pie-chart-fill text-success"></i>
                  <span className="fw-semibold" style={{ fontSize: 14 }}>Sebaran per Sektor</span>
                </div>
                <div className="card-body d-flex align-items-center justify-content-center" style={{ minHeight: 280 }}>
                  <canvas ref={refDonat} style={{ maxHeight: 260 }}></canvas>
                </div>
              </div>
            </div>
            <div className="col-md-7">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-header d-flex align-items-center gap-2">
                  <i className="bi bi-bar-chart-fill text-success"></i>
                  <span className="fw-semibold" style={{ fontSize: 14 }}>Potensi per Distrik (Top 8)</span>
                </div>
                <div className="card-body" style={{ minHeight: 280 }}>
                  <canvas ref={refBatang} style={{ maxHeight: 260 }}></canvas>
                </div>
              </div>
            </div>
          </div>

          {/* Tabel terbaru + sebaran sektor */}
          <div className="row g-3">
            <div className="col-lg-8">
              <div className="card border-0 shadow-sm">
                <div className="card-header d-flex align-items-center justify-content-between">
                  <span className="fw-semibold d-flex align-items-center gap-2" style={{ fontSize: 14 }}>
                    <i className="bi bi-clock-history text-success"></i> Potensi Terbaru
                  </span>
                  <Link href="/admin/potensi" className="btn btn-sm btn-outline-success" style={{ fontSize: 11 }}>Lihat semua</Link>
                </div>
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-hover mb-0 table-potensi">
                      <thead>
                        <tr>
                          <th className="ps-3">Nama Potensi</th>
                          <th>Sektor</th>
                          <th>Distrik</th>
                          <th>Skor</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {terbaru.map(p => (
                          <tr key={p.id}>
                            <td className="ps-3">
                              <Link href={`/admin/potensi/${p.id}`} className="text-decoration-none text-dark fw-medium" style={{ fontSize: 13 }}>
                                {p.nama}
                              </Link>
                            </td>
                            <td>
                              <span className="badge" style={{ backgroundColor: p.sektor_warna, fontSize: 10 }}>
                                <i className={`bi ${p.sektor_ikon} me-1`}></i>{p.sektor}
                              </span>
                            </td>
                            <td><span className="text-muted" style={{ fontSize: 12 }}>{p.distrik}</span></td>
                            <td>
                              <span className="fw-bold" style={{ fontSize: 13, color: p.skor_kelayakan >= 80 ? "#16a34a" : p.skor_kelayakan >= 65 ? "#d97706" : "#dc2626" }}>
                                {p.skor_kelayakan}
                              </span>
                            </td>
                            <td><span className={`badge badge-${p.status}`} style={{ fontSize: 10 }}>{p.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-header d-flex align-items-center gap-2">
                  <i className="bi bi-funnel-fill text-success"></i>
                  <span className="fw-semibold" style={{ fontSize: 14 }}>Sebaran per Sektor</span>
                </div>
                <div className="card-body">
                  {perSektor.map(s => (
                    <div key={s.nama} className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="d-flex align-items-center gap-1" style={{ fontSize: 12 }}>
                          <span className="rounded-circle d-inline-block" style={{ width: 10, height: 10, backgroundColor: s.warna }}></span>
                          {s.nama}
                        </span>
                        <span className="fw-semibold" style={{ fontSize: 12 }}>{s.jumlah}</span>
                      </div>
                      <div className="skor-wrap">
                        <div className="skor-fill" style={{ width: `${(s.jumlah / data.length) * 100}%`, backgroundColor: s.warna }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
