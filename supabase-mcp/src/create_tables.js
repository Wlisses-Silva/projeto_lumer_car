import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

const tables = [
  `CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    price_small NUMERIC NOT NULL,
    price_large NUMERIC NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );`,
  `CREATE TABLE IF NOT EXISTS clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    vehicle_type TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );`,
  `CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
    service_id UUID REFERENCES services(id),
    date DATE NOT NULL,
    time TIME NOT NULL,
    status TEXT DEFAULT 'Agendado',
    vehicle_size TEXT NOT NULL,
    total_value NUMERIC NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );`,
  `CREATE TABLE IF NOT EXISTS expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    description TEXT NOT NULL,
    value NUMERIC NOT NULL,
    category TEXT NOT NULL,
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );`
];

async function run() {
  console.log('Criando tabelas uma por uma...');
  for (const sql of tables) {
    const tableName = sql.match(/IF NOT EXISTS (\w+)/)?.[1];
    console.log(`Criando tabela: ${tableName}...`);
    
    // Note: Since exec_sql wraps in SELECT, we might need a simpler RPC for DDL.
    // However, let's try a trick: append a dummy select at the end.
    const ddlWithDummy = `${sql} SELECT 'ok' as status;`;
    
    const { data, error } = await supabase.rpc('exec_sql', { sql_query: ddlWithDummy });
    if (error) {
      console.error(`Erro na tabela ${tableName}:`, error.message);
    } else {
      console.log(`Tabela ${tableName} criada!`);
    }
  }
}

run();
