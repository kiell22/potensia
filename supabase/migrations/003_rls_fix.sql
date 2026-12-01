-- Hapus FORCE RLS yang memblokir service role (service role seharusnya bypass RLS by default)
ALTER TABLE distrik             NO FORCE ROW LEVEL SECURITY;
ALTER TABLE kampung              NO FORCE ROW LEVEL SECURITY;
ALTER TABLE sektor               NO FORCE ROW LEVEL SECURITY;
ALTER TABLE status_lahan         NO FORCE ROW LEVEL SECURITY;
ALTER TABLE infrastruktur        NO FORCE ROW LEVEL SECURITY;
ALTER TABLE potensi              NO FORCE ROW LEVEL SECURITY;
ALTER TABLE potensi_infrastruktur NO FORCE ROW LEVEL SECURITY;
ALTER TABLE potensi_file         NO FORCE ROW LEVEL SECURITY;
ALTER TABLE profiles             NO FORCE ROW LEVEL SECURITY;

-- Hapus policy service_role yang tidak diperlukan
DROP POLICY IF EXISTS "service_role_all" ON distrik;
DROP POLICY IF EXISTS "service_role_all" ON kampung;
DROP POLICY IF EXISTS "service_role_all" ON sektor;
DROP POLICY IF EXISTS "service_role_all" ON status_lahan;
DROP POLICY IF EXISTS "service_role_all" ON infrastruktur;
DROP POLICY IF EXISTS "service_role_all" ON potensi;
DROP POLICY IF EXISTS "service_role_all" ON potensi_infrastruktur;
DROP POLICY IF EXISTS "service_role_all" ON potensi_file;
DROP POLICY IF EXISTS "service_role_all" ON profiles;

-- Insert profile admin
INSERT INTO profiles (id, nama_lengkap, peran)
VALUES ('92a89c6f-1964-4bfb-be27-144492f30e58', 'Administrator DPMPTSP', 'admin')
ON CONFLICT (id) DO UPDATE SET nama_lengkap = EXCLUDED.nama_lengkap, peran = EXCLUDED.peran;

-- Verifikasi
SELECT 'distrik' AS tabel, COUNT(*) FROM distrik
UNION ALL SELECT 'sektor', COUNT(*) FROM sektor
UNION ALL SELECT 'potensi', COUNT(*) FROM potensi
UNION ALL SELECT 'profiles', COUNT(*) FROM profiles;
