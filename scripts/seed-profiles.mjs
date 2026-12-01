import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  'https://tqrtqebwragkdwdqefrk.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxcnRxZWJ3cmFna2R3ZHFlZnJrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5NTg3NDg2MSwiZXhwIjoyMTExNDUwODYxfQ.Ei25hib_Dly_nfH_LsseUAHHvmjfoH3jKs9CPMzqy9U',
  { auth: { autoRefreshToken: false, persistSession: false } }
);

// Verifikasi tabel ada
const { count, error: chk } = await sb.from('distrik').select('id', { count: 'exact', head: true });
console.log('distrik response:', JSON.stringify({ count, error: chk }));
if (chk) {
  console.error('❌ Error:', JSON.stringify(chk));
  process.exit(1);
}
console.log('✅ Tabel distrik ditemukan, count:', count);

// Insert profile admin
const ADMIN_ID = '92a89c6f-1964-4bfb-be27-144492f30e58';
const { error } = await sb.from('profiles').upsert({
  id: ADMIN_ID,
  nama_lengkap: 'Administrator DPMPTSP',
  peran: 'admin',
}, { onConflict: 'id' });

if (error) console.error('❌ Profile admin:', error.message);
else console.log('✅ Profile admin berhasil diinsert');

// Verifikasi data seed
const [d, s, p] = await Promise.all([
  sb.from('distrik').select('id', { count: 'exact', head: true }),
  sb.from('sektor').select('id', { count: 'exact', head: true }),
  sb.from('potensi').select('id', { count: 'exact', head: true }),
]);
console.log('\n📊 Hasil seed:');
console.log('  distrik :', d.count);
console.log('  sektor  :', s.count);
console.log('  potensi :', p.count);
