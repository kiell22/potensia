  -- =============================================
  -- POTENSIA – Seed Data Contoh
  -- Label: "Data contoh" – hanya untuk keperluan demo
  -- Koordinat bersifat ilustratif
  -- =============================================

  -- DISTRIK (19 distrik Kabupaten Jayapura)
  INSERT INTO distrik (nama) VALUES
    ('Airu'),('Demta'),('Depapre'),('Ebungfauw'),('Gresi Selatan'),
    ('Kaureh'),('Kemtuk'),('Kemtuk Gresi'),('Namblong'),('Nimboran'),
    ('Nimbokrang'),('Ravenirara'),('Sentani'),('Sentani Barat'),('Sentani Timur'),
    ('Unurum Guay'),('Waibu'),('Yapsi'),('Yokari')
  ON CONFLICT (nama) DO NOTHING;

  -- KAMPUNG (sample per distrik)
  INSERT INTO kampung (nama, distrik_id) VALUES
    ('Kampung Ebungfauw', (SELECT id FROM distrik WHERE nama='Ebungfauw')),
    ('Kampung Nolokla',   (SELECT id FROM distrik WHERE nama='Sentani')),
    ('Kampung Yobeh',     (SELECT id FROM distrik WHERE nama='Sentani')),
    ('Kampung Simporo',   (SELECT id FROM distrik WHERE nama='Sentani Barat')),
    ('Kampung Doyo Lama', (SELECT id FROM distrik WHERE nama='Waibu')),
    ('Kampung Doyo Baru', (SELECT id FROM distrik WHERE nama='Waibu')),
    ('Kampung Puay',      (SELECT id FROM distrik WHERE nama='Nimboran')),
    ('Kampung Nimboran',  (SELECT id FROM distrik WHERE nama='Nimboran')),
    ('Kampung Lereh',     (SELECT id FROM distrik WHERE nama='Kemtuk')),
    ('Kampung Kaureh',    (SELECT id FROM distrik WHERE nama='Kaureh')),
    ('Kampung Depapre',   (SELECT id FROM distrik WHERE nama='Depapre')),
    ('Kampung Tablasupa', (SELECT id FROM distrik WHERE nama='Depapre')),
    ('Kampung Demta',     (SELECT id FROM distrik WHERE nama='Demta')),
    ('Kampung Namblong',  (SELECT id FROM distrik WHERE nama='Namblong')),
    ('Kampung Yapsi',     (SELECT id FROM distrik WHERE nama='Yapsi')),
    ('Kampung Yokari',    (SELECT id FROM distrik WHERE nama='Yokari')),
    ('Kampung Gresi',     (SELECT id FROM distrik WHERE nama='Gresi Selatan')),
    ('Kampung Unurum',    (SELECT id FROM distrik WHERE nama='Unurum Guay')),
    ('Kampung Airu',      (SELECT id FROM distrik WHERE nama='Airu')),
    ('Kampung Nimbokrang',(SELECT id FROM distrik WHERE nama='Nimbokrang'))
  ON CONFLICT DO NOTHING;

  -- SEKTOR (7 sektor)
  INSERT INTO sektor (nama, warna, ikon) VALUES
    ('Pertanian/Perkebunan', '#2d7a50', 'bi-tree-fill'),
    ('Perikanan',            '#1a4a7a', 'bi-water'),
    ('Peternakan',           '#8b4513', 'bi-heart-pulse-fill'),
    ('Pariwisata',           '#c9a227', 'bi-binoculars-fill'),
    ('Perdagangan/Industri', '#6b21a8', 'bi-building-fill'),
    ('UMKM',                 '#ea580c', 'bi-shop-window'),
    ('SDA',                  '#374151', 'bi-gem')
  ON CONFLICT (nama) DO NOTHING;

  -- STATUS LAHAN
  INSERT INTO status_lahan (label) VALUES
    ('Tanah adat · siap kerja sama'),
    ('Tanah negara · tersedia'),
    ('Tanah adat · perlu negosiasi'),
    ('Hak Guna Usaha · aktif'),
    ('Kawasan hutan · perlu izin konversi'),
    ('Tanah desa · siap sewa')
  ON CONFLICT (label) DO NOTHING;

  -- INFRASTRUKTUR
  INSERT INTO infrastruktur (label, ikon) VALUES
    ('Jalan aspal',   'road'),
    ('Jalan tanah',   'dirt-road'),
    ('Listrik PLN',   'bolt'),
    ('Genset',        'generator'),
    ('Sinyal 4G',     'signal'),
    ('Sinyal 2G/3G',  'signal-low'),
    ('Air bersih',    'droplet'),
    ('Pelabuhan',     'anchor'),
    ('Bandara terdekat', 'plane'),
    ('Dermaga',       'dock')
  ON CONFLICT (label) DO NOTHING;

  -- =============================================
  -- DEMO USERS (akan dibuat via Supabase Auth)
  -- Profile dummy untuk demo tanpa auth
  -- =============================================
  -- Catatan: Profile demo diinsert secara manual di UI atau via service role.
  -- Lihat README untuk cara setup auth demo.

  -- =============================================
  -- POTENSI CONTOH (25 entri, 10+ distrik, 7 sektor)
  -- =============================================

  -- Helper: simpan UUID potensi untuk relasi
  DO $$
  DECLARE
    v_id UUID;
    -- Sektor IDs
    s_pertanian  INTEGER := (SELECT id FROM sektor WHERE nama='Pertanian/Perkebunan');
    s_perikanan  INTEGER := (SELECT id FROM sektor WHERE nama='Perikanan');
    s_peternakan INTEGER := (SELECT id FROM sektor WHERE nama='Peternakan');
    s_pariwisata INTEGER := (SELECT id FROM sektor WHERE nama='Pariwisata');
    s_dagang     INTEGER := (SELECT id FROM sektor WHERE nama='Perdagangan/Industri');
    s_umkm       INTEGER := (SELECT id FROM sektor WHERE nama='UMKM');
    s_sda        INTEGER := (SELECT id FROM sektor WHERE nama='SDA');
    -- Distrik IDs
    d_sentani     INTEGER := (SELECT id FROM distrik WHERE nama='Sentani');
    d_waibu       INTEGER := (SELECT id FROM distrik WHERE nama='Waibu');
    d_nimboran    INTEGER := (SELECT id FROM distrik WHERE nama='Nimboran');
    d_depapre     INTEGER := (SELECT id FROM distrik WHERE nama='Depapre');
    d_kaureh      INTEGER := (SELECT id FROM distrik WHERE nama='Kaureh');
    d_kemtuk      INTEGER := (SELECT id FROM distrik WHERE nama='Kemtuk');
    d_nimbokrang  INTEGER := (SELECT id FROM distrik WHERE nama='Nimbokrang');
    d_sentanibrt  INTEGER := (SELECT id FROM distrik WHERE nama='Sentani Barat');
    d_sentanitim  INTEGER := (SELECT id FROM distrik WHERE nama='Sentani Timur');
    d_yapsi       INTEGER := (SELECT id FROM distrik WHERE nama='Yapsi');
    d_yokari      INTEGER := (SELECT id FROM distrik WHERE nama='Yokari');
    d_demta       INTEGER := (SELECT id FROM distrik WHERE nama='Demta');
    d_namblong    INTEGER := (SELECT id FROM distrik WHERE nama='Namblong');
    d_gresi       INTEGER := (SELECT id FROM distrik WHERE nama='Gresi Selatan');
    -- Lahan IDs
    sl_adat_siap  INTEGER := (SELECT id FROM status_lahan WHERE label='Tanah adat · siap kerja sama');
    sl_neg        INTEGER := (SELECT id FROM status_lahan WHERE label='Tanah negara · tersedia');
    sl_hgu        INTEGER := (SELECT id FROM status_lahan WHERE label='Hak Guna Usaha · aktif');
    sl_adat_nego  INTEGER := (SELECT id FROM status_lahan WHERE label='Tanah adat · perlu negosiasi');
    sl_desa       INTEGER := (SELECT id FROM status_lahan WHERE label='Tanah desa · siap sewa');
    -- Infra IDs
    i_aspal   INTEGER := (SELECT id FROM infrastruktur WHERE label='Jalan aspal');
    i_tanah   INTEGER := (SELECT id FROM infrastruktur WHERE label='Jalan tanah');
    i_pln     INTEGER := (SELECT id FROM infrastruktur WHERE label='Listrik PLN');
    i_genset  INTEGER := (SELECT id FROM infrastruktur WHERE label='Genset');
    i_4g      INTEGER := (SELECT id FROM infrastruktur WHERE label='Sinyal 4G');
    i_2g      INTEGER := (SELECT id FROM infrastruktur WHERE label='Sinyal 2G/3G');
    i_air     INTEGER := (SELECT id FROM infrastruktur WHERE label='Air bersih');
    i_pelab   INTEGER := (SELECT id FROM infrastruktur WHERE label='Pelabuhan');
    i_dermaga INTEGER := (SELECT id FROM infrastruktur WHERE label='Dermaga');
  BEGIN

  -- 1. Perkebunan Kakao Sentani
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Perkebunan Kakao Sentani', s_pertanian, d_sentani,
    (SELECT id FROM kampung WHERE nama='Kampung Nolokla'),
    -2.5950000, 140.5100000, 150.00, 'Ha',
    sl_adat_siap, 4500000000,
    'Kepala Distrik Sentani / Dinas Pertanian',
    'Lahan perkebunan kakao seluas 150 Ha di dataran lembah Sentani. Tanah subur, irigasi alami dari aliran Cycloop. Produksi biji kakao kering ±60 ton/tahun. Potensi pengembangan menjadi pabrik pengolahan cokelat artisan.',
    'Potensi perkebunan kakao seluas 150 Ha di Distrik Sentani dengan tanah subur dan irigasi alami. Produksi eksisting 60 ton/tahun biji kering. Cocok untuk investasi pengolahan hilir (cokelat artisan) bernilai tambah tinggi.',
    82,
    '{"infrastruktur":25,"status_lahan":20,"nilai_investasi":15,"kelengkapan_data":22}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_pln),(v_id, i_4g),(v_id, i_air);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=800', 'foto', 0, NOW());
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1495592822108-9e6261896da8?w=800', 'foto', 1, NOW());

  -- 2. Kolam Budidaya Ikan Nila Waibu
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Kolam Budidaya Ikan Nila Waibu', s_perikanan, d_waibu,
    (SELECT id FROM kampung WHERE nama='Kampung Doyo Lama'),
    -2.6050000, 140.4300000, 8.50, 'Ha',
    sl_adat_siap, 1800000000,
    'Kepala Kampung Doyo Lama / Pokdakan',
    'Kawasan budidaya ikan nila di tepi Danau Sentani dengan 40 kolam aktif. Akses jalan aspal, listrik PLN, dan pasar langsung ke Sentani. Potensi ekspansi ke keramba jaring apung.',
    'Kawasan budidaya ikan nila 8,5 Ha di tepi Danau Sentani. 40 kolam aktif dengan produksi ±120 ton/tahun. Infrastruktur lengkap, pasar terdekat 15 km. Peluang ekspansi keramba jaring apung.',
    88,
    '{"infrastruktur":28,"status_lahan":20,"nilai_investasi":20,"kelengkapan_data":20}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_pln),(v_id, i_4g),(v_id, i_air),(v_id, i_dermaga);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=800', 'foto', 0, NOW());
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800', 'foto', 1, NOW());

  -- 3. Wisata Bahari Depapre
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Kawasan Wisata Bahari Depapre', s_pariwisata, d_depapre,
    (SELECT id FROM kampung WHERE nama='Kampung Tablasupa'),
    -2.3700000, 140.3800000, 25.00, 'Ha',
    sl_adat_siap, 8500000000,
    'Kepala Distrik Depapre / Dinas Pariwisata',
    'Pantai berpasir putih dengan terumbu karang alami di Teluk Yos Sudarso. Spot snorkeling dan diving kelas dunia, belum dikembangkan. Akses 45 menit dari Sentani melalui jalan aspal baru.',
    'Kawasan wisata bahari 25 Ha di Teluk Yos Sudarso dengan terumbu karang alami dan pasir putih. Potensi resort premium dan wisata selam. Akses baru 45 menit dari bandara Sentani.',
    79,
    '{"infrastruktur":20,"status_lahan":20,"nilai_investasi":18,"kelengkapan_data":21}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_genset),(v_id, i_4g),(v_id, i_pelab);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 'foto', 0, NOW());
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800', 'foto', 1, NOW());

  -- 4. Perkebunan Kelapa Sawit Kaureh
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Lahan Kelapa Sawit Kaureh', s_pertanian, d_kaureh,
    (SELECT id FROM kampung WHERE nama='Kampung Kaureh'),
    -3.0500000, 140.7800000, 500.00, 'Ha',
    sl_hgu, 25000000000,
    'Kepala Distrik Kaureh / BPN Kabupaten',
    'Lahan HGU aktif 500 Ha cocok untuk kelapa sawit. Tanah gambut drainase baik, akses jalan tanah (rencana aspal 2025). Dekat sungai untuk transportasi hasil.',
    'Lahan HGU 500 Ha di Distrik Kaureh cocok untuk kelapa sawit. Tanah gambut drainase baik, dekat sungai. Jalan tanah dalam rencana peningkatan. Potensi CPO skala menengah.',
    65,
    '{"infrastruktur":12,"status_lahan":22,"nilai_investasi":10,"kelengkapan_data":21}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800', 'foto', 0, NOW());

  -- 5. Peternakan Sapi Nimboran
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Kawasan Peternakan Sapi Nimboran', s_peternakan, d_nimboran,
    (SELECT id FROM kampung WHERE nama='Kampung Nimboran'),
    -2.7200000, 140.6500000, 75.00, 'Ha',
    sl_adat_siap, 3200000000,
    'Kepala Distrik Nimboran / Dinas Peternakan',
    'Padang rumput alami 75 Ha dengan kapasitas tampung 300 ekor sapi. Sudah ada 80 ekor sapi lokal. Air minum dari mata air Cycloop. Jalan aspal sampai desa.',
    'Padang rumput 75 Ha di kaki Pegunungan Cycloop, kapasitas 300 ekor sapi. Eksisting 80 ekor, mata air alami tersedia. Potensi pengembangan rumah potong hewan dan distribusi daging.',
    80,
    '{"infrastruktur":22,"status_lahan":20,"nilai_investasi":17,"kelengkapan_data":21}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_pln),(v_id, i_4g),(v_id, i_air);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800', 'foto', 0, NOW());

  -- 6. Wisata Danau Sentani
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Wisata Budaya Danau Sentani', s_pariwisata, d_sentani,
    (SELECT id FROM kampung WHERE nama='Kampung Yobeh'),
    -2.5720000, 140.4980000, 12.00, 'Ha',
    sl_adat_siap, 6000000000,
    'Kepala Kampung Yobeh / Dinas Pariwisata',
    'Kawasan wisata budaya di tepi Danau Sentani dengan pertunjukan tari tradisional, kerajinan kulit kayu Kamoro, dan wisata perahu klotok. Festival Danau Sentani tahunan menarik ribuan wisatawan.',
    'Kawasan wisata budaya 12 Ha tepi Danau Sentani. Atraksi: tari tradisional Sentani, kerajinan kulit kayu, perahu klotok. Festival tahunan 10.000+ pengunjung. Potensi resort glamping premium.',
    85,
    '{"infrastruktur":25,"status_lahan":20,"nilai_investasi":18,"kelengkapan_data":22}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_pln),(v_id, i_4g),(v_id, i_air),(v_id, i_dermaga);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800', 'foto', 0, NOW());
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=800', 'foto', 1, NOW());

  -- 7. Pasar Modern Sentani Timur
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Kawasan Pasar Modern Sentani Timur', s_dagang, d_sentanitim,
    NULL,
    -2.5950000, 140.5600000, 2.50, 'Ha',
    sl_neg, 12000000000,
    'Dinas Perdagangan Kabupaten / BPKAD',
    'Lahan 2,5 Ha milik pemda di pusat Sentani Timur. Rencana pembangunan pasar modern 3 lantai dengan 200 kios, food court, dan area parkir. Dekat jalur Trans Papua.',
    'Lahan 2,5 Ha milik pemda di pusat Sentani Timur untuk pasar modern 3 lantai (200 kios). Dekat jalur Trans Papua, lalu lintas harian tinggi. Skema investasi BOT atau KPS tersedia.',
    78,
    '{"infrastruktur":26,"status_lahan":18,"nilai_investasi":12,"kelengkapan_data":22}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_pln),(v_id, i_4g),(v_id, i_air);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800', 'foto', 0, NOW());

  -- 8. Tambak Udang Yokari
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Tambak Udang Vaname Yokari', s_perikanan, d_yokari,
    (SELECT id FROM kampung WHERE nama='Kampung Yokari'),
    -2.4500000, 140.5200000, 20.00, 'Ha',
    sl_adat_siap, 5500000000,
    'Kepala Kampung Yokari / Dinas Kelautan',
    'Kawasan mangrove terbuka untuk budidaya udang vaname 20 Ha. Air laut berkualitas, jauh dari pencemaran industri. Potensi sertifikasi organik ASC.',
    'Kawasan 20 Ha mangrove terbuka di pesisir Yokari untuk budidaya udang vaname. Kualitas air laut optimal, jauh dari industri. Potensi sertifikasi ASC untuk ekspor premium.',
    76,
    '{"infrastruktur":18,"status_lahan":20,"nilai_investasi":17,"kelengkapan_data":21}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g),(v_id, i_pelab);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=800', 'foto', 0, NOW());

  -- 9. UMKM Kerajinan Sentani Barat
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Pusat UMKM Kerajinan Sentani Barat', s_umkm, d_sentanibrt,
    (SELECT id FROM kampung WHERE nama='Kampung Simporo'),
    -2.6100000, 140.4600000, 0.80, 'Ha',
    sl_desa, 850000000,
    'Kepala Kampung Simporo / Dinkop UKM',
    '45 pengrajin aktif membuat noken, gelang manik, dan ukiran kayu cenderawasih. Produksi sudah diekspor ke Jawa dan Bali. Butuh pusat produksi terpadu dan galeri showroom.',
    '45 pengrajin noken, manik, dan ukiran cenderawasih di Kampung Simporo. Sudah ekspor ke Jawa-Bali. Butuh pusat produksi terpadu (0,8 Ha) dan galeri. Peluang investasi skala kecil-menengah.',
    73,
    '{"infrastruktur":20,"status_lahan":18,"nilai_investasi":20,"kelengkapan_data":15}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_pln),(v_id, i_4g);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', 'foto', 0, NOW());

  -- 10. Tambang Pasir Silika Nimbokrang
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Deposit Pasir Silika Nimbokrang', s_sda, d_nimbokrang,
    (SELECT id FROM kampung WHERE nama='Kampung Nimbokrang'),
    -2.6700000, 140.6900000, 200.00, 'Ha',
    sl_adat_nego, 35000000000,
    'Kepala Distrik Nimbokrang / Dinas ESDM',
    'Deposit pasir silika kemurnian tinggi (SiO₂ >95%) di lembah sungai Nimbokrang, volume estimasi 10 juta m³. Potensi bahan baku kaca, keramik, dan semikonduktor.',
    'Deposit pasir silika 200 Ha dengan kemurnian SiO₂ >95%, volume ±10 juta m³. Cocok untuk bahan baku kaca dan semikonduktor. Status lahan perlu negosiasi adat; akses jalan tanah.',
    60,
    '{"infrastruktur":10,"status_lahan":12,"nilai_investasi":8,"kelengkapan_data":30}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800', 'foto', 0, NOW());

  -- 11. Perkebunan Kopi Arabika Kemtuk
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Kebun Kopi Arabika Kemtuk Gresi', s_pertanian, d_kemtuk,
    (SELECT id FROM kampung WHERE nama='Kampung Lereh'),
    -2.8300000, 140.5700000, 60.00, 'Ha',
    sl_adat_siap, 2200000000,
    'Kepala Distrik Kemtuk / Kelompok Tani Lereh',
    'Perkebunan kopi arabika 60 Ha di ketinggian 900–1200 mdpl. Varietas Kartika dan Linie S795. Panen setahun dua kali, citarasa coklat-manis khas Papua. Sudah ada offtaker Jakarta.',
    'Kebun kopi arabika 60 Ha di ketinggian 900-1200 mdpl, varietas Papua pilih. Dua kali panen/tahun, citarasa khas coklat-manis. Offtaker Jakarta sudah ada. Peluang pengembangan specialty coffee.',
    83,
    '{"infrastruktur":20,"status_lahan":20,"nilai_investasi":20,"kelengkapan_data":23}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g),(v_id, i_air);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800', 'foto', 0, NOW());
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800', 'foto', 1, NOW());

  -- 12. Cold Storage Sentani
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Kawasan Cold Storage Sentani', s_dagang, d_sentani,
    NULL,
    -2.5820000, 140.5090000, 1.20, 'Ha',
    sl_neg, 7000000000,
    'Dinas Perdagangan / Dinas Kelautan',
    'Lahan 1,2 Ha milik pemda dekat pasar ikan Sentani. Sangat dibutuhkan untuk cold storage ikan 500 ton kapasitas, mengurangi losses pasca-panen hingga 40%.',
    'Lahan 1,2 Ha milik pemda dekat pasar ikan Sentani untuk cold storage 500 ton. Mengurangi losses pascapanen 40%. Sangat dibutuhkan nelayan Danau Sentani dan pesisir.',
    85,
    '{"infrastruktur":28,"status_lahan":20,"nilai_investasi":15,"kelengkapan_data":22}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_pln),(v_id, i_4g),(v_id, i_air);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1486946255434-2466348c2166?w=800', 'foto', 0, NOW());

  -- 13. Eco-Lodge Gresi Selatan
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Eco-Lodge Hutan Gresi Selatan', s_pariwisata, d_gresi,
    (SELECT id FROM kampung WHERE nama='Kampung Gresi'),
    -2.7800000, 140.3600000, 15.00, 'Ha',
    sl_adat_siap, 4000000000,
    'Kepala Distrik Gresi Selatan / Pokdarwis',
    'Kawasan hutan primer 15 Ha di kaki Pegunungan Cycloop. Habitat cenderawasih dan kanguru pohon. Cocok untuk eco-lodge premium birdwatching. Trek hutan terawat sepanjang 8 km.',
    'Hutan primer 15 Ha di Cycloop, habitat cenderawasih dan kanguru pohon. Trek 8 km terawat. Cocok eco-lodge premium birdwatching internasional. Sudah ada 3 homestay lokal.',
    70,
    '{"infrastruktur":14,"status_lahan":20,"nilai_investasi":16,"kelengkapan_data":20}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g),(v_id, i_air);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800', 'foto', 0, NOW());

  -- 14. Budidaya Mutiara Demta
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Budidaya Mutiara Laut Demta', s_perikanan, d_demta,
    (SELECT id FROM kampung WHERE nama='Kampung Demta'),
    -2.3300000, 140.1900000, 5.00, 'Ha',
    sl_adat_siap, 3800000000,
    'Kepala Kampung Demta / Dinas Kelautan',
    'Teluk Demta dengan kecerahan air >15 m, suhu stabil 27–29°C, cocok untuk budidaya mutiara air laut jenis Pinctada maxima. Potensi 50.000 mutiara/siklus.',
    'Teluk Demta kecerahan >15 m, suhu 27-29°C ideal untuk mutiara Pinctada maxima. Potensi 50.000 mutiara/siklus. Pasar ekspor Jepang dan Eropa. Lahan adat siap kerja sama.',
    74,
    '{"infrastruktur":16,"status_lahan":20,"nilai_investasi":18,"kelengkapan_data":20}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g),(v_id, i_pelab);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1559628377-5f2b9d998494?w=800', 'foto', 0, NOW());

  -- 15. Pabrik Pengolahan Kelapa Namblong
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Pabrik Pengolahan Kelapa Namblong', s_pertanian, d_namblong,
    (SELECT id FROM kampung WHERE nama='Kampung Namblong'),
    -2.9000000, 140.6000000, 3.00, 'Ha',
    sl_neg, 9500000000,
    'Kepala Distrik Namblong / Dinas Perindustrian',
    'Lahan 3 Ha milik pemda, dikelilingi kebun kelapa rakyat 1.200 Ha. Rencana pabrik VCO (minyak kelapa murni) dan santan UHT kapasitas 5 ton/hari.',
    'Lahan 3 Ha pemda dikelilingi kebun kelapa rakyat 1.200 Ha. Pabrik VCO dan santan UHT 5 ton/hari, bahan baku terjamin. Dekat Trans Papua. Potensi ekspor VCO premium.',
    77,
    '{"infrastruktur":22,"status_lahan":18,"nilai_investasi":14,"kelengkapan_data":23}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=800', 'foto', 0, NOW());

  -- 16. Sentra UMKM Kuliner Sentani
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Sentra Kuliner Tradisional Sentani', s_umkm, d_sentani,
    NULL,
    -2.5900000, 140.5160000, 0.50, 'Ha',
    sl_desa, 1200000000,
    'Lurah Sentani / Dinkop UKM',
    '60 pedagang kuliner tradisional Papua (papeda, ikan kuah kuning, sagu lempeng) di kawasan 0,5 Ha. Ramai dikunjungi wisatawan domestik. Butuh revitalisasi dan branding.',
    '60 pedagang kuliner Papua tradisional (papeda, ikan kuah kuning, sagu lempeng). Pengunjung harian 300+. Revitalisasi dan branding untuk menjadi ikon wisata kuliner Sentani.',
    72,
    '{"infrastruktur":22,"status_lahan":16,"nilai_investasi":20,"kelengkapan_data":14}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_pln),(v_id, i_4g);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800', 'foto', 0, NOW());

  -- 17. Kayu Merbau Yapsi
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Hutan Produksi Kayu Merbau Yapsi', s_sda, d_yapsi,
    (SELECT id FROM kampung WHERE nama='Kampung Yapsi'),
    -3.1500000, 140.5500000, 1200.00, 'Ha',
    sl_adat_nego, 50000000000,
    'Kepala Distrik Yapsi / Dinas Kehutanan',
    'Kawasan hutan produksi 1.200 Ha dengan tegakan merbau (Intsia bijuga) bernilai tinggi. Jatah tebang legal tersedia. Memerlukan investasi pengolahan kayu dan sistem SVLK.',
    'Hutan produksi 1.200 Ha dengan merbau (Intsia bijuga) bernilai tinggi. Jatah tebang tersedia, perlu investasi sawmill dan SVLK. Skema IPPKH tersedia. Nilai kayu estimasi Rp 50 M.',
    55,
    '{"infrastruktur":8,"status_lahan":10,"nilai_investasi":8,"kelengkapan_data":29}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800', 'foto', 0, NOW());

  -- 18. Budidaya Rumput Laut Ravenirara
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Budidaya Rumput Laut Ravenirara', s_perikanan, d_sentanitim,
    NULL,
    -2.5200000, 140.6200000, 10.00, 'Ha',
    sl_adat_siap, 1500000000,
    'Kepala Distrik Sentani Timur / Poklasar',
    'Perairan pesisir 10 Ha cocok untuk Eucheuma cottonii. Panen setiap 45 hari, rendemen karagenan tinggi. Sudah ada 15 pembudidaya aktif. Potensi 60 ton kering/tahun.',
    'Perairan 10 Ha ideal Eucheuma cottonii, panen 45 hari, 60 ton kering/tahun. 15 pembudidaya aktif. Potensi pengolahan karagenan lokal untuk industri pangan.',
    78,
    '{"infrastruktur":16,"status_lahan":20,"nilai_investasi":20,"kelengkapan_data":22}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_4g),(v_id, i_dermaga);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=800', 'foto', 0, NOW());

  -- 19. Koperasi Sagu Unurum Guay
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Koperasi Olahan Sagu Unurum Guay', s_umkm, d_sentanibrt,
    NULL,
    -2.6500000, 140.4000000, 30.00, 'Ha',
    sl_adat_siap, 980000000,
    'Kepala Distrik Sentani Barat / Koperasi Sagu Mandiri',
    'Hutan sagu 30 Ha milik masyarakat adat. Produksi tepung sagu 20 ton/bulan. Butuh pabrik pengolahan sagu modern dan pengemasan untuk pasar modern.',
    'Hutan sagu 30 Ha komunal, produksi 20 ton tepung/bulan. Butuh pabrik modern dan kemasan. Peluang produk sagu instan dan mie sagu premium untuk pasar luar Papua.',
    68,
    '{"infrastruktur":16,"status_lahan":20,"nilai_investasi":20,"kelengkapan_data":12}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g),(v_id, i_air);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1584736286279-5d85e4042c3a?w=800', 'foto', 0, NOW());

  -- 20. Hotel Butik Sentani
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Lahan Hotel Butik Sentani', s_pariwisata, d_sentani,
    NULL,
    -2.5760000, 140.5140000, 1.50, 'Ha',
    sl_neg, 15000000000,
    'BPKAD Kabupaten Jayapura',
    'Lahan 1,5 Ha milik pemda di pusat kota Sentani, 10 menit dari bandara. Rencana hotel butik 60 kamar bertemakan budaya Papua. Sudah ada FS dan master plan.',
    'Lahan 1,5 Ha milik pemda, 10 menit bandara Sentani. Hotel butik 60 kamar tema Papua. Feasibility study dan masterplan tersedia. Skema KPS/BOT tersedia.',
    88,
    '{"infrastruktur":28,"status_lahan":20,"nilai_investasi":15,"kelengkapan_data":25}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_pln),(v_id, i_4g),(v_id, i_air);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800', 'foto', 0, NOW());

  -- 21. Pembangkit Mikro Hidro Airu
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'PLTMH Sungai Airu', s_sda, d_sentanibrt,
    NULL,
    -2.6800000, 140.3200000, 5.00, 'Ha',
    sl_adat_siap, 18000000000,
    'Kepala Distrik Sentani Barat / PLN ULP',
    'Aliran sungai dengan debit 8 m³/detik dan head 45 m, cocok PLTMH 2 MW. Dapat listriki 1.200 KK. Izin lokasi sudah diterbitkan.',
    'Aliran sungai 8 m³/dtk, head 45 m, potensi PLTMH 2 MW untuk 1.200 KK. Izin lokasi sudah terbit. Skema BOOT dengan PLN tersedia.',
    82,
    '{"infrastruktur":20,"status_lahan":20,"nilai_investasi":14,"kelengkapan_data":28}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g),(v_id, i_air);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800', 'foto', 0, NOW());

  -- 22. Balai Latihan Kerja Nimboran
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Balai Latihan Kerja Nimboran', s_dagang, d_nimboran,
    NULL,
    -2.7100000, 140.6600000, 1.00, 'Ha',
    sl_neg, 4500000000,
    'Dinas Tenaga Kerja Kabupaten',
    'Lahan 1 Ha milik dinas untuk BLK vokasional (mekanik, las, tata boga, kerajinan). Merespons kebutuhan tenaga terampil proyek trans Papua dan pertambangan.',
    'Lahan 1 Ha milik pemda untuk BLK vokasional. Merespons kebutuhan tenaga terampil Trans Papua. 4 jurusan: mekanik, las, boga, kerajinan. Potensi kerja sama BUMN/swasta.',
    75,
    '{"infrastruktur":24,"status_lahan":20,"nilai_investasi":16,"kelengkapan_data":15}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_pln),(v_id, i_4g);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800', 'foto', 0, NOW());

  -- 23. Budidaya Lebah Trigona Kemtuk Gresi
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Budidaya Madu Trigona Kemtuk Gresi', s_pertanian, d_kemtuk,
    NULL,
    -2.8100000, 140.5500000, 5.00, 'Ha',
    sl_adat_siap, 650000000,
    'Kelompok Tani Madu Cycloop',
    '200 stup lebah trigona aktif di kawasan hutan campuran 5 Ha. Produksi 400 liter madu/tahun, harga Rp 350.000/botol 250ml. Potensi ekspansi 10x dengan dukungan modal.',
    '200 stup trigona, 400 liter/tahun, harga Rp 350.000/250ml. Pasar online Shopee dan Tokopedia sudah ada. Potensi ekspansi 10x dengan modal Rp 650 juta. ROI estimasi 36 bulan.',
    70,
    '{"infrastruktur":16,"status_lahan":20,"nilai_investasi":20,"kelengkapan_data":14}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800', 'foto', 0, NOW());

  -- 24. Wisata Arung Jeram Nimbokrang
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Wisata Arung Jeram Sungai Nimbokrang', s_pariwisata, d_nimbokrang,
    NULL,
    -2.6600000, 140.7200000, 8.00, 'Ha',
    sl_adat_siap, 2500000000,
    'Kepala Distrik Nimbokrang / Pokdarwis',
    'Jeram kelas III–IV sepanjang 12 km di Sungai Nimbokrang, sudah diuji tim arung jeram. Potensi wisata petualangan premium. Butuh operator dan fasilitas camp.',
    'Jeram kelas III-IV 12 km, sudah diuji tim profesional. 8 Ha tepian sungai untuk basecamp. Potensi 50 wisatawan/hari. Butuh investor operator dan sarana keselamatan.',
    72,
    '{"infrastruktur":14,"status_lahan":20,"nilai_investasi":18,"kelengkapan_data":20}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_tanah),(v_id, i_genset),(v_id, i_2g),(v_id, i_air);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800', 'foto', 0, NOW());

  -- 25. Sentra Produksi Ikan Asap Sentani
  v_id := uuid_generate_v4();
  INSERT INTO potensi (
    id, nama, sektor_id, distrik_id, kampung_id,
    latitude, longitude, luas_kapasitas, satuan,
    status_lahan_id, estimasi_nilai_investasi, kontak,
    deskripsi, ringkasan_ai, skor_kelayakan, skor_rincian,
    status, created_by, validated_by, created_at, updated_at, is_contoh
  ) VALUES (
    v_id, 'Sentra Ikan Asap Danau Sentani', s_umkm, d_sentani,
    NULL,
    -2.5850000, 140.4900000, 0.30, 'Ha',
    sl_desa, 750000000,
    'Lurah Sentani / Kelompok Pengolah Ikan',
    '35 pengolah ikan asap tradisional di tepi danau. Produksi 500 kg/hari dengan citarasa khas arang kayu mangrove. Sudah dijual ke supermarket Jayapura dan Sorong.',
    '35 pengolah ikan asap, 500 kg/hari, citarasa mangrove khas. Sudah masuk supermarket Jayapura dan Sorong. Butuh fasilitas produksi higienis BPOM dan kemasan vakum.',
    69,
    '{"infrastruktur":20,"status_lahan":14,"nilai_investasi":20,"kelengkapan_data":15}',
    'dipublikasikan', NULL, NULL, NOW(), NOW(), TRUE
  );
  INSERT INTO potensi_infrastruktur VALUES (v_id, i_aspal),(v_id, i_pln),(v_id, i_4g),(v_id, i_dermaga);
  INSERT INTO potensi_file VALUES (uuid_generate_v4(), v_id, 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800', 'foto', 0, NOW());

  END $$;
