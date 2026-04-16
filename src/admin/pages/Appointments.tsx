import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  CheckCircle2, 
  Clock, 
  PlayCircle,
  AlertCircle
} from 'lucide-react';
import { useAdminStore, type AppointmentStatus } from '../../stores/useAdminStore';

export default function Appointments() {
  const { appointments, clients, services, updateAppointmentStatus, finishAppointment, deleteAppointment } = useAdminStore();
  const [filter, setFilter] = useState('');
  
  const statusColors: Record<AppointmentStatus, string> = {
    'Agendado': 'bg-blue-100 text-blue-700 border-blue-200',
    'Em Andamento': 'bg-amber-100 text-amber-700 border-amber-200',
    'Finalizado': 'bg-emerald-100 text-emerald-700 border-emerald-200'
  };

  const statusIcons: Record<AppointmentStatus, any> = {
    'Agendado': Clock,
    'Em Andamento': PlayCircle,
    'Finalizado': CheckCircle2
  };

  const filteredAppointments = appointments.filter(app => {
    const client = clients.find(c => c.id === app.clientId);
    const searchTerm = filter.toLowerCase();
    return (
      client?.firstName.toLowerCase().includes(searchTerm) ||
      client?.lastName.toLowerCase().includes(searchTerm) ||
      app.status.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-outfit font-bold text-slate-900">Agendamentos do Dia</h1>
          <p className="text-slate-500 mt-1">Gerencie os serviços ativos e as próximas chegadas.</p>
        </div>
        
        <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10">
          <Plus className="w-5 h-5" />
          Novo Agendamento
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text"
            placeholder="Buscar por cliente ou status..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary transition-colors text-sm"
          />
        </div>
        <div className="h-8 w-px bg-slate-200 mx-2" />
        <button className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
          Filtros Avançados
        </button>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Cliente / Veículo</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Serviço</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Horário</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Status</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Valor</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-400">
                      <AlertCircle className="w-12 h-12 opacity-20" />
                      <p className="font-medium">Nenhum agendamento encontrado para hoje.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((app) => {
                  const client = clients.find(c => c.id === app.clientId);
                  const service = services.find(s => s.id === app.serviceId);
                  const StatusIcon = statusIcons[app.status];
                  
                  return (
                    <motion.tr 
                      key={app.id} 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-slate-50/50 transition-colors group"
                    >
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-sm">
                            {client?.firstName[0]}{client?.lastName[0]}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{client?.firstName} {client?.lastName}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{client?.vehicleType} · {app.vehicleSize}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-medium text-slate-700">{service?.name}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                          <Clock className="w-4 h-4 text-slate-400" />
                          {app.time}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <button 
                          onClick={() => {
                            const nextStatus: Record<AppointmentStatus, AppointmentStatus> = {
                              'Agendado': 'Em Andamento',
                              'Em Andamento': 'Finalizado',
                              'Finalizado': 'Finalizado'
                            };
                            if (app.status === 'Em Andamento') {
                              finishAppointment(app.id);
                            } else {
                              updateAppointmentStatus(app.id, nextStatus[app.status]);
                            }
                          }}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-all hover:scale-105 active:scale-95 ${statusColors[app.status]}`}
                        >
                          <StatusIcon className="w-3.5 h-3.5" />
                          {app.status}
                        </button>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-bold text-slate-900">R$ {app.totalValue}</span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => deleteAppointment(app.id)}
                            className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                          >
                            <MoreVertical className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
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
