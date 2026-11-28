import { test } from "@playwright/test";
import path from "path";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const HALAMAN_DESKTOP = [
  { url: "/", nama: "01-beranda" },
  { url: "/peluang", nama: "02-peluang" },
  { url: "/peluang/p-001", nama: "03-detail-peluang" },
  { url: "/peluang/bandingkan?ids=p-001,p-002,p-003", nama: "04-bandingkan" },
  { url: "/peta", nama: "05-peta" },
  { url: "/chatbot", nama: "06-chatbot" },
  { url: "/alur", nama: "07-alur" },
  { url: "/tentang", nama: "08-tentang" },
  { url: "/design-system", nama: "09-design-system" },
  { url: "/login", nama: "10-login" },
];

const HALAMAN_ADMIN = [
  { url: "/admin", nama: "11-admin-dashboard" },
  { url: "/admin/potensi", nama: "12-admin-potensi" },
  { url: "/admin/potensi/tambah", nama: "13-admin-tambah" },
  { url: "/admin/validasi", nama: "14-admin-validasi" },
];

test("ekspor semua layar ke PDF", async ({ browser }) => {
  const outDir = path.join(process.cwd(), "docs", "screenshots");

  // ===== Desktop (1280px) =====
  const ctxDesktop = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const pageDesktop = await ctxDesktop.newPage();

  for (const h of HALAMAN_DESKTOP) {
    await pageDesktop.goto(`${BASE}${h.url}`, { waitUntil: "networkidle", timeout: 15000 });
    await pageDesktop.waitForTimeout(1000);
    await pageDesktop.screenshot({
      path: path.join(outDir, `${h.nama}-desktop.png`),
      fullPage: true,
    });
  }
  await ctxDesktop.close();

  // ===== Mobile (390px) =====
  const ctxMobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const pageMobile = await ctxMobile.newPage();

  for (const h of [...HALAMAN_DESKTOP.slice(0, 6)]) {
    await pageMobile.goto(`${BASE}${h.url}`, { waitUntil: "networkidle", timeout: 15000 });
    await pageMobile.waitForTimeout(800);
    await pageMobile.screenshot({
      path: path.join(outDir, `${h.nama}-mobile.png`),
      fullPage: true,
    });
  }
  await ctxMobile.close();

  // ===== Admin (login demo dulu) =====
  const ctxAdmin = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const pageAdmin = await ctxAdmin.newPage();

  // Set demo session via localStorage
  await pageAdmin.goto(`${BASE}/login`, { waitUntil: "networkidle" });
  await pageAdmin.evaluate(() => {
    localStorage.setItem(
      "potensia_demo_session",
      JSON.stringify({ role: "admin", nama: "Ahmad Yusuf (Demo Admin)" })
    );
  });

  for (const h of HALAMAN_ADMIN) {
    await pageAdmin.goto(`${BASE}${h.url}`, { waitUntil: "networkidle", timeout: 15000 });
    await pageAdmin.waitForTimeout(1200);
    await pageAdmin.screenshot({
      path: path.join(outDir, `${h.nama}-desktop.png`),
      fullPage: true,
    });
  }
  await ctxAdmin.close();
});
