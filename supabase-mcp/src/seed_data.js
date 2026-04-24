import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

const initialServices = [
  { name: 'Lavagem Básica', price_small: 50, price_large: 80 },
  { name: 'Lavagem Golden', price_small: 70, price_large: 150 },
  { name: 'Moto', price_small: 30, price_large: 60 }
];

const initialClients = [
  { first_name: 'João', last_name: 'Silva', whatsapp: '82999990000', vehicle_type: 'Corolla' },
  { first_name: 'Maria', last_name: 'Santos', whatsapp: '82988881111', vehicle_type: 'Hilux' }
];

async function seed() {
  console.log('Populando dados iniciais...');
  
  // Inserir Servios
  const { data: sData, error: sError } = await supabase.from('services').insert(initialServices).select();
  if (sError) console.error('Erro nos servios:', sError.message);
  else console.log('Servios inseridos!');

  // Inserir Clientes
  const { data: cData, error: cError } = await supabase.from('clients').insert(initialClients).select();
  if (cError) console.error('Erro nos clientes:', cError.message);
  else console.log('Clientes inseridos!');

  // Nota: Agendamentos dependem dos IDs gerados, por isso no vou inserir agora para evitar complexidade.
  // O usuário poderá agendar novos pelo app.
}

seed();
