import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  'https://tqrtqebwragkdwdqefrk.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxcnRxZWJ3cmFna2R3ZHFlZnJrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5NTg3NDg2MSwiZXhwIjoyMTExNDUwODYxfQ.Ei25hib_Dly_nfH_LsseUAHHvmjfoH3jKs9CPMzqy9U',
  { auth: { autoRefreshToken: false, persistSession: false } }
);

async function ins(table, rows, conflict = 'nama') {
  const { error } = await sb.from(table).upsert(rows, { onConflict: conflict, ignoreDuplicates: true });
  if (error) console.error(`❌ ${table}:`, error.message);
  else console.log(`✅ ${table}: ${rows.length} baris`);
}

// DISTRIK
await ins('distrik', [
  'Airu','Demta','Depapre','Ebungfauw','Gresi Selatan',
  'Kaureh','Kemtuk','Kemtuk Gresi','Namblong','Nimboran',
  'Nimbokrang','Ravenirara','Sentani','Sentani Barat','Sentani Timur',
  'Unurum Guay','Waibu','Yapsi','Yokari'
].map(nama => ({ nama })));

// SEKTOR
await ins('sektor', [
  { nama: 'Pertanian/Perkebunan', warna: '#2d7a50', ikon: 'bi-tree-fill' },
  { nama: 'Perikanan',            warna: '#1a4a7a', ikon: 'bi-water' },
  { nama: 'Peternakan',           warna: '#8b4513', ikon: 'bi-heart-pulse-fill' },
  { nama: 'Pariwisata',           warna: '#c9a227', ikon: 'bi-binoculars-fill' },
  { nama: 'Perdagangan/Industri', warna: '#6b21a8', ikon: 'bi-building-fill' },
  { nama: 'UMKM',                 warna: '#ea580c', ikon: 'bi-shop-window' },
  { nama: 'SDA',                  warna: '#374151', ikon: 'bi-gem' },
]);

// STATUS LAHAN
await ins('status_lahan', [
  { label: 'Tanah adat · siap kerja sama' },
  { label: 'Tanah negara · tersedia' },
  { label: 'Tanah adat · perlu negosiasi' },
  { label: 'Hak Guna Usaha · aktif' },
  { label: 'Kawasan hutan · perlu izin konversi' },
  { label: 'Tanah desa · siap sewa' },
], 'label');

// INFRASTRUKTUR
await ins('infrastruktur', [
  { label: 'Jalan aspal',      ikon: 'road' },
  { label: 'Jalan tanah',      ikon: 'dirt-road' },
  { label: 'Listrik PLN',      ikon: 'bolt' },
  { label: 'Genset',           ikon: 'generator' },
  { label: 'Sinyal 4G',        ikon: 'signal' },
  { label: 'Sinyal 2G/3G',     ikon: 'signal-low' },
  { label: 'Air bersih',       ikon: 'droplet' },
  { label: 'Pelabuhan',        ikon: 'anchor' },
  { label: 'Bandara terdekat', ikon: 'plane' },
  { label: 'Dermaga',          ikon: 'dock' },
], 'label');

// KAMPUNG — perlu distrik_id
const { data: distrik } = await sb.from('distrik').select('id,nama');
const d = Object.fromEntries(distrik.map(x => [x.nama, x.id]));

await ins('kampung', [
  { nama: 'Kampung Ebungfauw', distrik_id: d['Ebungfauw'] },
  { nama: 'Kampung Nolokla',   distrik_id: d['Sentani'] },
  { nama: 'Kampung Yobeh',     distrik_id: d['Sentani'] },
  { nama: 'Kampung Simporo',   distrik_id: d['Sentani Barat'] },
  { nama: 'Kampung Doyo Lama', distrik_id: d['Waibu'] },
  { nama: 'Kampung Doyo Baru', distrik_id: d['Waibu'] },
  { nama: 'Kampung Puay',      distrik_id: d['Nimboran'] },
  { nama: 'Kampung Nimboran',  distrik_id: d['Nimboran'] },
  { nama: 'Kampung Lereh',     distrik_id: d['Kemtuk'] },
  { nama: 'Kampung Kaureh',    distrik_id: d['Kaureh'] },
  { nama: 'Kampung Depapre',   distrik_id: d['Depapre'] },
  { nama: 'Kampung Tablasupa', distrik_id: d['Depapre'] },
  { nama: 'Kampung Demta',     distrik_id: d['Demta'] },
  { nama: 'Kampung Namblong',  distrik_id: d['Namblong'] },
  { nama: 'Kampung Yapsi',     distrik_id: d['Yapsi'] },
  { nama: 'Kampung Yokari',    distrik_id: d['Yokari'] },
  { nama: 'Kampung Gresi',     distrik_id: d['Gresi Selatan'] },
  { nama: 'Kampung Unurum',    distrik_id: d['Unurum Guay'] },
  { nama: 'Kampung Airu',      distrik_id: d['Airu'] },
  { nama: 'Kampung Nimbokrang', distrik_id: d['Nimbokrang'] },
], 'nama');

console.log('\nDone. Jalankan seed-potensi.mjs berikutnya.');
