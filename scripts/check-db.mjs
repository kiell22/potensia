import { createClient } from '@supabase/supabase-js';
const sb = createClient(
  'https://tqrtqebwragkdwdqefrk.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxcnRxZWJ3cmFna2R3ZHFlZnJrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5NTg3NDg2MSwiZXhwIjoyMTExNDUwODYxfQ.Ei25hib_Dly_nfH_LsseUAHHvmjfoH3jKs9CPMzqy9U',
  { auth: { autoRefreshToken: false, persistSession: false } }
);
const r = await sb.from('distrik').select('id', { count: 'exact', head: true });
console.log('distrik count:', r.count, '| error:', r.error?.message ?? 'none');
const p = await sb.from('potensi').select('id', { count: 'exact', head: true });
console.log('potensi count:', p.count, '| error:', p.error?.message ?? 'none');
