-- =============================================
-- POTENSIA – Schema Supabase
-- Lomba Inovasi Teknologi 2026 DPMPTSP Kab. Jayapura
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- TABEL REFERENSI
-- =============================================

CREATE TABLE IF NOT EXISTS distrik (
  id   SERIAL PRIMARY KEY,
  nama VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS kampung (
  id        SERIAL PRIMARY KEY,
  nama      VARCHAR(150) NOT NULL,
  distrik_id INTEGER NOT NULL REFERENCES distrik(id) ON DELETE CASCADE,
  UNIQUE (nama, distrik_id)
);

CREATE TABLE IF NOT EXISTS sektor (
  id    SERIAL PRIMARY KEY,
  nama  VARCHAR(100) NOT NULL UNIQUE,
  warna VARCHAR(7)   NOT NULL DEFAULT '#1a5c38',  -- hex untuk peta
  ikon  VARCHAR(50)  NOT NULL DEFAULT 'leaf'
);

CREATE TABLE IF NOT EXISTS status_lahan (
  id    SERIAL PRIMARY KEY,
  label VARCHAR(150) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS infrastruktur (
  id    SERIAL PRIMARY KEY,
  label VARCHAR(100) NOT NULL UNIQUE,
  ikon  VARCHAR(50)  NOT NULL DEFAULT 'check'
);

-- =============================================
-- PROFIL PENGGUNA (extends auth.users)
-- =============================================

CREATE TABLE IF NOT EXISTS profiles (
  id         UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nama_lengkap VARCHAR(200),
  peran      VARCHAR(20) NOT NULL DEFAULT 'pendata' CHECK (peran IN ('admin','pendata')),
  distrik_id INTEGER REFERENCES distrik(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================
-- TABEL UTAMA: POTENSI
-- =============================================

CREATE TABLE IF NOT EXISTS potensi (
  id                     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama                   VARCHAR(300) NOT NULL,
  sektor_id              INTEGER NOT NULL REFERENCES sektor(id),
  distrik_id             INTEGER NOT NULL REFERENCES distrik(id),
  kampung_id             INTEGER REFERENCES kampung(id),
  latitude               DECIMAL(10,7),
  longitude              DECIMAL(10,7),
  luas_kapasitas         DECIMAL(14,2),
  satuan                 VARCHAR(50),
  status_lahan_id        INTEGER REFERENCES status_lahan(id),
  estimasi_nilai_investasi BIGINT,              -- dalam rupiah
  kontak                 VARCHAR(300),          -- jabatan/instansi
  deskripsi              TEXT,
  ringkasan_ai           TEXT,
  skor_kelayakan         SMALLINT CHECK (skor_kelayakan BETWEEN 0 AND 100),
  skor_rincian           JSONB,                 -- detail komponen skor
  status                 VARCHAR(20) NOT NULL DEFAULT 'draft'
                           CHECK (status IN ('draft','diajukan','tervalidasi','dipublikasikan')),
  created_by             UUID REFERENCES profiles(id),
  validated_by           UUID REFERENCES profiles(id),
  published_at           TIMESTAMPTZ,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  is_contoh              BOOLEAN NOT NULL DEFAULT FALSE
);

-- Trigger updated_at
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS potensi_updated_at ON potensi;
CREATE TRIGGER potensi_updated_at
  BEFORE UPDATE ON potensi
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- =============================================
-- RELASI POTENSI ↔ INFRASTRUKTUR
-- =============================================

CREATE TABLE IF NOT EXISTS potensi_infrastruktur (
  potensi_id       UUID NOT NULL REFERENCES potensi(id) ON DELETE CASCADE,
  infrastruktur_id INTEGER NOT NULL REFERENCES infrastruktur(id),
  PRIMARY KEY (potensi_id, infrastruktur_id)
);

-- =============================================
-- FILE / FOTO
-- =============================================

CREATE TABLE IF NOT EXISTS potensi_file (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  potensi_id  UUID NOT NULL REFERENCES potensi(id) ON DELETE CASCADE,
  url         TEXT NOT NULL,
  tipe        VARCHAR(20) NOT NULL DEFAULT 'foto' CHECK (tipe IN ('foto','dokumen')),
  urutan      SMALLINT NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================
-- ROW LEVEL SECURITY
-- =============================================

ALTER TABLE potensi              ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles             ENABLE ROW LEVEL SECURITY;
ALTER TABLE potensi_infrastruktur ENABLE ROW LEVEL SECURITY;
ALTER TABLE potensi_file         ENABLE ROW LEVEL SECURITY;

-- Publik: hanya baca potensi dipublikasikan
DROP POLICY IF EXISTS "publik_baca_dipublikasikan" ON potensi;
CREATE POLICY "publik_baca_dipublikasikan" ON potensi
  FOR SELECT USING (status = 'dipublikasikan');

-- Pendata: baca semua miliknya; tulis miliknya
DROP POLICY IF EXISTS "pendata_kelola_milik" ON potensi;
CREATE POLICY "pendata_kelola_milik" ON potensi
  FOR ALL USING (
    auth.uid() = created_by
    OR EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid() AND p.peran = 'admin'
    )
  );

-- Admin: akses penuh
DROP POLICY IF EXISTS "admin_akses_penuh" ON potensi;
CREATE POLICY "admin_akses_penuh" ON potensi
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.peran = 'admin')
  );

-- Profil: baca sendiri
DROP POLICY IF EXISTS "profil_baca_sendiri" ON profiles;
CREATE POLICY "profil_baca_sendiri" ON profiles
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "profil_update_sendiri" ON profiles;
CREATE POLICY "profil_update_sendiri" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- File: ikuti kebijakan potensi induknya
DROP POLICY IF EXISTS "file_publik_baca" ON potensi_file;
CREATE POLICY "file_publik_baca" ON potensi_file
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM potensi pt WHERE pt.id = potensi_id AND pt.status = 'dipublikasikan')
    OR EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.peran IN ('admin','pendata'))
  );

-- Infrastruktur join: baca publik
DROP POLICY IF EXISTS "infra_publik_baca" ON potensi_infrastruktur;
CREATE POLICY "infra_publik_baca" ON potensi_infrastruktur
  FOR SELECT USING (TRUE);

-- Tabel referensi boleh dibaca semua
ALTER TABLE distrik           ENABLE ROW LEVEL SECURITY;
ALTER TABLE kampung            ENABLE ROW LEVEL SECURITY;
ALTER TABLE sektor             ENABLE ROW LEVEL SECURITY;
ALTER TABLE status_lahan       ENABLE ROW LEVEL SECURITY;
ALTER TABLE infrastruktur      ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "ref_publik_baca" ON distrik;
DROP POLICY IF EXISTS "ref_publik_baca" ON kampung;
DROP POLICY IF EXISTS "ref_publik_baca" ON sektor;
DROP POLICY IF EXISTS "ref_publik_baca" ON status_lahan;
DROP POLICY IF EXISTS "ref_publik_baca" ON infrastruktur;
CREATE POLICY "ref_publik_baca" ON distrik           FOR SELECT USING (TRUE);
CREATE POLICY "ref_publik_baca" ON kampung            FOR SELECT USING (TRUE);
CREATE POLICY "ref_publik_baca" ON sektor             FOR SELECT USING (TRUE);
CREATE POLICY "ref_publik_baca" ON status_lahan       FOR SELECT USING (TRUE);
CREATE POLICY "ref_publik_baca" ON infrastruktur      FOR SELECT USING (TRUE);

-- =============================================
-- VIEW PUBLIK (untuk query cepat di halaman publik)
-- =============================================

CREATE OR REPLACE VIEW v_potensi_publik AS
SELECT
  p.id,
  p.nama,
  s.nama        AS sektor,
  s.warna       AS sektor_warna,
  s.ikon        AS sektor_ikon,
  d.nama        AS distrik,
  k.nama        AS kampung,
  p.latitude,
  p.longitude,
  p.luas_kapasitas,
  p.satuan,
  sl.label      AS status_lahan,
  p.estimasi_nilai_investasi,
  p.kontak,
  p.deskripsi,
  p.ringkasan_ai,
  p.skor_kelayakan,
  p.skor_rincian,
  p.published_at,
  p.is_contoh,
  (SELECT pf.url FROM potensi_file pf WHERE pf.potensi_id = p.id AND pf.tipe = 'foto' ORDER BY pf.urutan LIMIT 1) AS foto_utama,
  (SELECT array_agg(pf.url ORDER BY pf.urutan) FROM potensi_file pf WHERE pf.potensi_id = p.id AND pf.tipe = 'foto') AS semua_foto,
  (SELECT array_agg(i.label) FROM potensi_infrastruktur pi JOIN infrastruktur i ON i.id = pi.infrastruktur_id WHERE pi.potensi_id = p.id) AS infrastruktur_list
FROM potensi p
JOIN sektor s ON s.id = p.sektor_id
JOIN distrik d ON d.id = p.distrik_id
LEFT JOIN kampung k ON k.id = p.kampung_id
LEFT JOIN status_lahan sl ON sl.id = p.status_lahan_id
WHERE p.status = 'dipublikasikan';
