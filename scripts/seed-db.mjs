import { readFileSync } from 'fs';
import { createClient } from '@supabase/supabase-js';

const URL = 'https://tqrtqebwragkdwdqefrk.supabase.co';
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxcnRxZWJ3cmFna2R3ZHFlZnJrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5NTg3NDg2MSwiZXhwIjoyMTExNDUwODYxfQ.Ei25hib_Dly_nfH_LsseUAHHvmjfoH3jKs9CPMzqy9U';

const sb = createClient(URL, KEY, { auth: { autoRefreshToken: false, persistSession: false } });

async function runSQL(label, sql) {
  const { error } = await sb.rpc('exec_sql', { sql });
  if (error) {
    console.error(`❌ ${label}:`, error.message);
    return false;
  }
  console.log(`✅ ${label} berhasil`);
  return true;
}

const schema = readFileSync('supabase/migrations/001_schema.sql', 'utf8');
const seed   = readFileSync('supabase/migrations/002_seed.sql', 'utf8');

console.log('▶ Schema...');
await runSQL('Schema', schema);

console.log('▶ Seed...');
await runSQL('Seed', seed);

const [d, s, p] = await Promise.all([
  sb.from('distrik').select('id', { count: 'exact', head: true }),
  sb.from('sektor').select('id', { count: 'exact', head: true }),
  sb.from('potensi').select('id', { count: 'exact', head: true }),
]);
console.log('\n📊 distrik:', d.count, '| sektor:', s.count, '| potensi:', p.count);
