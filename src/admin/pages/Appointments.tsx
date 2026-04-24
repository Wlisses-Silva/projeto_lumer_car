import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  CheckCircle2, 
  Clock, 
  PlayCircle,
  AlertCircle,
  Trash2,
  Calendar as CalendarIcon,
  User as UserIcon,
  Car,
  Pencil,
  XCircle,
  Activity
} from 'lucide-react';
import { useAdminStore, type AppointmentStatus } from '../../stores/useAdminStore';
import Modal from '../../components/Modal';

export default function Appointments() {
  const { 
    appointments, 
    clients, 
    services, 
    updateAppointmentStatus, 
    finishAppointment, 
    deleteAppointment,
    addAppointment 
  } = useAdminStore();
  
  const [filter, setFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [clientSearch, setClientSearch] = useState('');
  const [showClientResults, setShowClientResults] = useState(false);

  const [formData, setFormData] = useState<{
    clientId: string;
    serviceId: string;
    date: string;
    time: string;
    vehicleSize: 'Pequeno' | 'Grande';
    status: AppointmentStatus;
  }>({
    clientId: '',
    serviceId: '',
    date: new Date().toISOString().split('T')[0],
    time: '08:00',
    vehicleSize: 'Pequeno',
    status: 'Agendado'
  });
 
  const isEditing = !!editingId;
 
  const [newClientData, setNewClientData] = useState({
    firstName: '',
    lastName: '',
    whatsapp: '',
    vehicleType: ''
  });
 
  const isNewClient = formData.clientId === 'new';

  const statusColors: Record<AppointmentStatus, string> = {
    'Agendado': 'bg-blue-100 text-blue-700 border-blue-200',
    'Em Andamento': 'bg-amber-100 text-amber-700 border-amber-200',
    'Finalizado': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Serviço Finalizado': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Cancelado': 'bg-rose-100 text-rose-700 border-rose-200'
  };

  const statusIcons: Record<AppointmentStatus, any> = {
    'Agendado': Clock,
    'Em Andamento': PlayCircle,
    'Finalizado': CheckCircle2,
    'Serviço Finalizado': CheckCircle2,
    'Cancelado': XCircle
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const service = services.find(s => s.id === formData.serviceId);
    if (!service) return;
 
    const totalValue = service.prices[formData.vehicleSize];
    let clientId = formData.clientId;
 
    if (isNewClient) {
      const newId = await useAdminStore.getState().addClient(newClientData);
      if (newId) {
        clientId = newId;
      } else {
        alert('Erro ao cadastrar cliente');
        return;
      }
    }
 
    if (isEditing && editingId) {
      await useAdminStore.getState().updateAppointment(editingId, {
        ...formData,
        clientId,
        totalValue
      });
    } else {
      await addAppointment({
        ...formData,
        clientId,
        status: 'Agendado',
        totalValue
      });
    }
    
    closeModal();
  };
 
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setClientSearch('');
    setFormData({
      clientId: '',
      serviceId: '',
      date: new Date().toISOString().split('T')[0],
      time: '08:00',
      vehicleSize: 'Pequeno',
      status: 'Agendado'
    });
    setNewClientData({
      firstName: '',
      lastName: '',
      whatsapp: '',
      vehicleType: ''
    });
  };
 
  const handleWhatsappChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length > 2) value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    if (value.length > 10) value = `${value.slice(0, 10)}-${value.slice(10)}`;
    setNewClientData({ ...newClientData, whatsapp: value });
  };
 
  const handleEdit = (app: any) => {
    const client = clients.find(c => c.id === app.clientId);
    setEditingId(app.id);
    setFormData({
      clientId: app.clientId,
      serviceId: app.serviceId,
      date: app.date,
      time: app.time,
      vehicleSize: app.vehicleSize,
      status: app.status
    });
    setClientSearch(client ? `${client.firstName} ${client.lastName}` : '');
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Deseja excluir este agendamento?')) {
      await deleteAppointment(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-outfit font-bold text-slate-900">Agendamentos do Dia</h1>
          <p className="text-slate-500 mt-1">Gerencie os serviços ativos e as próximas chegadas.</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
        >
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
                        <div className={`relative inline-flex items-center gap-2 pl-3 pr-8 py-1.5 rounded-full text-xs font-bold border transition-all ${statusColors[app.status]}`}>
                          <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                          <select
                            value={app.status}
                            onChange={async (e) => {
                              const newStatus = e.target.value as AppointmentStatus;
                              await updateAppointmentStatus(app.id, newStatus);
                            }}
                            className="bg-transparent outline-none appearance-none cursor-pointer font-bold w-full"
                          >
                            <option value="Agendado" className="text-slate-900 bg-white">Agendado</option>
                            <option value="Em Andamento" className="text-slate-900 bg-white">Em Andamento</option>
                            <option value="Serviço Finalizado" className="text-slate-900 bg-white">Serviço Finalizado</option>
                            <option value="Cancelado" className="text-slate-900 bg-white">Cancelado</option>
                          </select>
                          <div className="absolute right-2.5 pointer-events-none flex items-center h-full top-0">
                            <svg className="w-3 h-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path></svg>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-bold text-slate-900">R$ {app.totalValue}</span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleEdit(app)}
                            className="p-2 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-lg transition-colors"
                          >
                            <Pencil className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleDelete(app.id)}
                            className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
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

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={isEditing ? 'Editar Agendamento' : 'Novo Agendamento'}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2 relative">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
              <UserIcon className="w-4 h-4 text-blue-600" /> Cliente
            </label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Pesquise o nome do cliente..."
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                value={clientSearch}
                onChange={(e) => {
                  setClientSearch(e.target.value);
                  setShowClientResults(true);
                  if (formData.clientId !== 'new') {
                    setFormData({ ...formData, clientId: '' });
                  }
                }}
                onFocus={() => setShowClientResults(true)}
              />
              
              {showClientResults && (
                <div className="absolute z-50 left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl max-h-60 overflow-y-auto overflow-x-hidden">
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({ ...formData, clientId: 'new' });
                      setClientSearch('+ NOVO CLIENTE (CADASTRAR AGORA)');
                      setShowClientResults(false);
                    }}
                    className="w-full px-6 py-4 text-left hover:bg-blue-50 transition-colors border-b border-slate-50 flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <Plus className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-blue-600">+ Cadastrar Novo Cliente</p>
                      <p className="text-xs text-blue-400">Adicionar dados agora</p>
                    </div>
                  </button>
 
                  {clients
                    .filter(c => 
                      `${c.firstName} ${c.lastName}`.toLowerCase().includes(clientSearch.toLowerCase())
                    )
                    .map(client => (
                      <button
                        key={client.id}
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, clientId: client.id });
                          setClientSearch(`${client.firstName} ${client.lastName}`);
                          setShowClientResults(false);
                        }}
                        className="w-full px-6 py-4 text-left hover:bg-slate-50 transition-colors flex items-center gap-3 border-b border-slate-50 last:border-0"
                      >
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                          {client.firstName[0]}{client.lastName[0]}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{client.firstName} {client.lastName}</p>
                          <p className="text-xs text-slate-500">{client.vehicleType}</p>
                        </div>
                      </button>
                    ))}
                  
                  {clients.filter(c => 
                    `${c.firstName} ${c.lastName}`.toLowerCase().includes(clientSearch.toLowerCase())
                  ).length === 0 && clientSearch !== '' && (
                    <div className="px-6 py-8 text-center text-slate-400">
                      <p className="text-sm font-medium">Nenhum cliente encontrado.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
            {showClientResults && (
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowClientResults(false)}
              />
            )}
          </div>
 
          {isNewClient && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-blue-50/50 rounded-[2rem] border-2 border-blue-100 space-y-4"
            >
              <p className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-2">
                <Plus className="w-3 h-3" /> Dados do Novo Cliente
              </p>
              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="Nome"
                  className="w-full px-4 py-3 bg-white border border-blue-100 rounded-xl outline-none focus:border-blue-400 text-slate-900 text-sm"
                  value={newClientData.firstName}
                  onChange={(e) => setNewClientData({ ...newClientData, firstName: e.target.value })}
                  required={isNewClient}
                />
                <input
                  placeholder="Sobrenome"
                  className="w-full px-4 py-3 bg-white border border-blue-100 rounded-xl outline-none focus:border-blue-400 text-slate-900 text-sm"
                  value={newClientData.lastName}
                  onChange={(e) => setNewClientData({ ...newClientData, lastName: e.target.value })}
                  required={isNewClient}
                />
              </div>
              <input
                placeholder="WhatsApp (Ex: (82) 99999-0000)"
                className="w-full px-4 py-3 bg-white border border-blue-100 rounded-xl outline-none focus:border-blue-400 text-slate-900 text-sm"
                value={newClientData.whatsapp}
                onChange={handleWhatsappChange}
                required={isNewClient}
              />
              <input
                placeholder="Modelo do Veículo (Ex: Corolla, Hilux)"
                className="w-full px-4 py-3 bg-white border border-blue-100 rounded-xl outline-none focus:border-blue-400 text-slate-900 text-sm"
                value={newClientData.vehicleType}
                onChange={(e) => setNewClientData({ ...newClientData, vehicleType: e.target.value })}
                required={isNewClient}
              />
            </motion.div>
          )}
 
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
              <Car className="w-4 h-4 text-blue-600" /> Serviço
            </label>
            <select
              required
              className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
              value={`${formData.serviceId}|${formData.vehicleSize}`}
              onChange={(e) => {
                const [serviceId, vehicleSize] = e.target.value.split('|');
                setFormData({ ...formData, serviceId, vehicleSize: vehicleSize as 'Pequeno' | 'Grande' });
              }}
            >
              <option value="|Pequeno" className="text-slate-400" disabled>Selecione um serviço...</option>
              {services.flatMap(service => [
                <option key={`${service.id}|Pequeno`} value={`${service.id}|Pequeno`} className="text-slate-900">
                  {service.name} (Pequeno) - R$ {service.prices.Pequeno}
                </option>,
                <option key={`${service.id}|Grande`} value={`${service.id}|Grande`} className="text-slate-900">
                  {service.name} (Grande) - R$ {service.prices.Grande}
                </option>
              ])}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
                <CalendarIcon className="w-4 h-4 text-blue-600" /> Data
              </label>
              <input
                required
                type="date"
                className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
                <Clock className="w-4 h-4 text-blue-600" /> Horário
              </label>
              <select
                required
                className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              >
                {Array.from({ length: 11 }, (_, i) => {
                  const hour = 8 + i;
                  const time = `${hour.toString().padStart(2, '0')}:00`;
                  const isBusy = appointments.some(app => 
                    app.id !== editingId && 
                    app.date === formData.date && 
                    app.time === time && 
                    app.status !== 'Finalizado' && 
                    app.status !== 'Cancelado' && 
                    app.status !== 'Serviço Finalizado'
                  );
                  return (
                    <option 
                      key={time} 
                      value={time} 
                      disabled={isBusy}
                      className={isBusy ? 'text-slate-300' : 'text-slate-900'}
                    >
                      {time} {isBusy ? '(Ocupado)' : ''}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

 
          {isEditing && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
                <Activity className="w-4 h-4 text-blue-600" /> Status do Serviço
              </label>
              <select
                required
                className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as AppointmentStatus })}
              >
                <option value="Agendado">Agendado</option>
                <option value="Em Andamento">Em Andamento</option>
                <option value="Serviço Finalizado">Serviço Finalizado</option>
                <option value="Cancelado">Cancelado</option>
              </select>
            </div>
          )}
 
          <button
            type="submit"
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 mt-4"
          >
            Confirmar Agendamento
          </button>
        </form>
      </Modal>
    </div>
  );
}
