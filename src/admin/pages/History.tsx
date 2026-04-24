import { useState } from 'react';
import { 
  Search, 
  Calendar as CalendarIcon, 
  Download, 
  Filter,
  Trash2
} from 'lucide-react';
import { useAdminStore } from '../../stores/useAdminStore';

export default function History() {
  const { history, clients, services, deleteAppointment } = useAdminStore();
  const [searchTerm, setSearchTerm] = useState('');

  const statusColors: Record<string, string> = {
    'Finalizado': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Serviço Finalizado': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Cancelado': 'bg-rose-100 text-rose-700 border-rose-200'
  };

  const filteredHistory = history
    .filter(h => {
      const client = clients.find(c => c.id === h.clientId);
      const service = services.find(s => s.id === h.serviceId);
      return (
        client?.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service?.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    })
    .sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time}`);
      const dateB = new Date(`${b.date}T${b.time}`);
      return dateB.getTime() - dateA.getTime();
    });

  const totalRevenue = filteredHistory.reduce((acc, curr) => acc + curr.totalValue, 0);

  const handleDelete = async (id: string) => {
    if (confirm('Deseja excluir permanentemente este registro do histórico?')) {
      await deleteAppointment(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-outfit font-bold text-slate-900">Histórico de Serviços</h1>
          <p className="text-slate-500 mt-1">Consulte todos os serviços finalizados e faturamento acumulado.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Download className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Total Acumulado</p>
              <p className="text-sm font-bold text-emerald-700">R$ {totalRevenue.toLocaleString('pt-BR')}</p>
            </div>
          </div>
          <button className="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
            Exportar CSV
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text"
            placeholder="Buscar por cliente ou serviço..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary transition-colors text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="p-3 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Data / Hora</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Cliente</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Serviço</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Veículo</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Valor</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredHistory.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-8 py-32 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-400">
                      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-2">
                        <CalendarIcon className="w-8 h-8 opacity-20" />
                      </div>
                      <p className="font-medium">Nenhum registro no histórico ainda.</p>
                      <p className="text-sm">Os serviços aparecerão aqui após serem finalizados.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredHistory.map((entry) => {
                  const client = clients.find(c => c.id === entry.clientId);
                  const service = services.find(s => s.id === entry.serviceId);
                  
                  return (
                    <tr key={entry.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-900">{entry.date}</span>
                          <span className="text-xs text-slate-500">{entry.time}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-[10px]">
                            {client?.firstName[0]}{client?.lastName[0]}
                          </div>
                          <span className="text-sm font-medium text-slate-700">{client?.firstName} {client?.lastName}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-medium text-slate-700">{service?.name}</span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                          {entry.vehicleSize}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-bold text-slate-900">R$ {entry.totalValue}</span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusColors[entry.status] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                          {entry.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
