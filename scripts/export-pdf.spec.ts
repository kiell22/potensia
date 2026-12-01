/**
 * POTENSIA – Export PDF via Playwright
 * Menangkap semua layar utama (desktop + mobile) dan menyimpan sebagai PDF.
 *
 * Jalankan:
 *   npm run dev          (terminal 1 — dev server harus aktif)
 *   npm run export:pdf   (terminal 2)
 *
 * Output: docs/screenshots/potensia-export.pdf
 */

import { test, expect, Page } from "@playwright/test";
import * as path from "path";
import * as fs from "fs";

const BASE = "http://localhost:3000";

// Semua layar yang akan di-capture
const LAYAR = [
  // ---- Publik ----
  { url: "/",                        judul: "Beranda",                  viewport: { width: 1280, height: 800 } },
  { url: "/peluang",                 judul: "Peluang Investasi",        viewport: { width: 1280, height: 800 } },
  { url: "/peluang/p-001",           judul: "Detail Potensi",           viewport: { width: 1280, height: 800 } },
  { url: "/peluang/bandingkan?ids=p-001,p-002,p-003", judul: "Bandingkan Peluang", viewport: { width: 1280, height: 800 } },
  { url: "/peta",                    judul: "Peta GIS",                 viewport: { width: 1280, height: 800 } },
  { url: "/chatbot",                 judul: "Chatbot AI",               viewport: { width: 1280, height: 800 } },
  { url: "/login",                   judul: "Login",                    viewport: { width: 1280, height: 800 } },
  { url: "/alur",                    judul: "Alur Sistem",              viewport: { width: 1280, height: 800 } },
  { url: "/tentang",                 judul: "Tentang Prototipe",        viewport: { width: 1280, height: 800 } },
  { url: "/design-system",           judul: "Design System",            viewport: { width: 1280, height: 800 } },
  // ---- Mobile ----
  { url: "/",                        judul: "Beranda (Mobile)",         viewport: { width: 390, height: 844 } },
  { url: "/peluang",                 judul: "Peluang (Mobile)",         viewport: { width: 390, height: 844 } },
  { url: "/admin/potensi/tambah",    judul: "Form Tambah (Mobile)",     viewport: { width: 390, height: 844 }, needsLogin: true },
];

/** Setup demo session di localStorage sebelum navigasi */
async function setupDemoSession(page: Page) {
  await page.goto(BASE);
  await page.evaluate(() => {
    localStorage.setItem("potensia_demo_session", JSON.stringify({
      role: "admin",
      nama: "Ahmad Yusuf (Demo Admin)",
    }));
  });
}

test.describe("POTENSIA – Export PDF", () => {
  const pdfPages: Buffer[] = [];
  const outDir = path.join(process.cwd(), "docs", "screenshots");

  test.beforeAll(async () => {
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  });

  for (const layar of LAYAR) {
    test(`Capture: ${layar.judul}`, async ({ page }) => {
      // Set viewport
      await page.setViewportSize(layar.viewport);

      // Setup demo session jika perlu login
      if (layar.needsLogin) {
        await setupDemoSession(page);
      }

      // Navigasi
      await page.goto(`${BASE}${layar.url}`, { waitUntil: "networkidle", timeout: 30000 });

      // Tunggu konten utama
      await page.waitForTimeout(1500);

      // Scroll ke bawah untuk load lazy images
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(500);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);

      // Screenshot
      const screenshotPath = path.join(outDir, `${layar.judul.replace(/[^a-zA-Z0-9]/g, "-")}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });

      console.log(`✓ ${layar.judul} → ${screenshotPath}`);
    });
  }

  // Admin halaman (perlu login dulu)
  const ADMIN_LAYAR = [
    { url: "/admin",                  judul: "Dashboard Admin" },
    { url: "/admin/potensi",          judul: "Daftar Potensi Admin" },
    { url: "/admin/potensi/tambah",   judul: "Form Tambah Potensi" },
    { url: "/admin/validasi",         judul: "Validasi Potensi" },
    { url: "/admin/users",            judul: "Manajemen Users" },
  ];

  for (const layar of ADMIN_LAYAR) {
    test(`Admin – ${layar.judul}`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 });
      await setupDemoSession(page);
      await page.goto(`${BASE}${layar.url}`, { waitUntil: "networkidle", timeout: 30000 });
      await page.waitForTimeout(2000);

      const screenshotPath = path.join(outDir, `Admin-${layar.judul.replace(/[^a-zA-Z0-9]/g, "-")}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`✓ ${layar.judul} → ${screenshotPath}`);
    });
  }

  test("Gabungkan semua screenshot menjadi PDF", async ({ page }) => {
    // Buat halaman HTML yang memuat semua screenshot
    const files = fs.readdirSync(outDir)
      .filter(f => f.endsWith(".png"))
      .sort();

    if (files.length === 0) {
      console.log("Tidak ada screenshot. Pastikan tes di atas berhasil.");
      return;
    }

    const imgTags = files.map(f => {
      const abs = path.join(outDir, f).replace(/\\/g, "/");
      const judul = f.replace(".png", "").replace(/-/g, " ");
      return `
        <div class="page">
          <h2>${judul}</h2>
          <img src="file:///${abs}" />
        </div>`;
    }).join("\n");

    const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>POTENSIA – Export Layar</title>
<style>
  body { margin: 0; font-family: sans-serif; background: #f4f6f9; }
  .cover { page-break-after: always; display: flex; flex-direction: column;
    align-items: center; justify-content: center; height: 100vh;
    background: linear-gradient(135deg, #0f3d25, #1a5c38); color: white; }
  .cover h1 { font-size: 48px; margin-bottom: 8px; }
  .cover p  { font-size: 18px; opacity: 0.8; }
  .page { page-break-after: always; padding: 20px; background: white;
    display: flex; flex-direction: column; align-items: center; }
  .page h2 { font-size: 16px; color: #1a5c38; margin-bottom: 12px;
    padding-bottom: 8px; border-bottom: 2px solid #1a5c38; width: 100%; }
  .page img { max-width: 100%; border: 1px solid #e2e8f0; border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
  .footer { font-size: 11px; color: #94a3b8; text-align: center;
    padding: 20px; page-break-before: always; }
</style>
</head>
<body>
<div class="cover">
  <h1>POTENSIA</h1>
  <p>Satu Data, Satu Aplikasi, Sejuta Peluang Investasi</p>
  <p style="margin-top:24px;font-size:14px;">Prototipe Lomba Inovasi Teknologi 2026</p>
  <p style="font-size:14px;">DPMPTSP Kabupaten Jayapura</p>
  <p style="margin-top:16px;font-size:12px;opacity:0.5;">Ekspor: ${new Date().toLocaleDateString("id-ID")}</p>
</div>
${imgTags}
<div class="footer">
  POTENSIA v0.1.0 · Prototipe · Data contoh bersifat ilustratif
</div>
</body>
</html>`;

    // Tulis HTML sementara
    const htmlPath = path.join(outDir, "_export.html");
    fs.writeFileSync(htmlPath, html, "utf-8");

    // Buka dan cetak ke PDF
    await page.goto(`file:///${htmlPath.replace(/\\/g, "/")}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(2000);

    const pdfPath = path.join(outDir, "potensia-export.pdf");
    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });

    // Hapus HTML sementara
    fs.unlinkSync(htmlPath);

    console.log(`\n✅ PDF tersimpan: ${pdfPath}`);
    expect(fs.existsSync(pdfPath)).toBeTruthy();
  });
});
