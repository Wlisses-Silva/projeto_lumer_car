import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  User, 
  MessageCircle, 
  CarFront, 
  Search,
  MoreHorizontal
} from 'lucide-react';
import { useAdminStore } from '../../stores/useAdminStore';

export default function Clients() {
  const { clients, addClient } = useAdminStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = clients.filter(c => 
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.whatsapp.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-outfit font-bold text-slate-900">Base de Clientes</h1>
          <p className="text-slate-500 mt-1">Gerencie as informações de contato e preferências de seus clientes.</p>
        </div>
        
        <button 
          onClick={() => {
            const id = Math.random().toString(36).substr(2, 9);
            addClient({ 
              id, 
              firstName: 'Novo', 
              lastName: 'Cliente', 
              whatsapp: '82000000000', 
              vehicleType: 'Carro' 
            });
          }}
          className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
        >
          <Plus className="w-5 h-5" />
          Novo Cliente
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text"
            placeholder="Buscar por nome ou WhatsApp..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary transition-colors text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.length === 0 ? (
          <div className="lg:col-span-3 py-20 bg-white rounded-[2.5rem] border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
            <User className="w-12 h-12 opacity-10 mb-4" />
            <p className="font-medium">Nenhum cliente cadastrado ainda.</p>
          </div>
        ) : (
          filteredClients.map((client) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center font-outfit font-bold text-slate-600 text-xl">
                  {client.firstName[0]}{client.lastName[0]}
                </div>
                <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-xl font-outfit font-bold text-slate-900">{client.firstName} {client.lastName}</h3>
              
              <div className="mt-6 space-y-4">
                <a 
                  href={`https://wa.me/55${client.whatsapp}`}
                  className="flex items-center gap-3 text-slate-600 hover:text-emerald-600 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">{client.whatsapp}</span>
                </a>
                
                <div className="flex items-center gap-3 text-slate-600">
                  <CarFront className="w-4 h-4" />
                  <span className="text-sm font-medium">{client.vehicleType}</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase rounded-lg">
                  Ativo
                </span>
                <button className="text-xs font-bold text-primary hover:underline">
                  Ver Histórico
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
