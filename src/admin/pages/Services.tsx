import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Car, 
  Info,
  Check
} from 'lucide-react';
import { useAdminStore } from '../../stores/useAdminStore';
import Modal from '../../components/Modal';

export default function Services() {
  const { services, updateService, addService, deleteService } = useAdminStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State for New Service
  const [newService, setNewService] = useState({
    name: '',
    prices: { Pequeno: 0, Grande: 0 }
  });

  const handlePriceChange = async (id: string, size: 'Pequeno' | 'Grande', value: string) => {
    const numValue = parseInt(value) || 0;
    const service = services.find(s => s.id === id);
    if (!service) return;

    await updateService(id, { 
      prices: { 
        ...service.prices, 
        [size]: numValue 
      } 
    });
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    await addService(newService);
    setIsModalOpen(false);
    setNewService({ name: '', prices: { Pequeno: 0, Grande: 0 } });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este serviço?')) {
      await deleteService(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-outfit font-bold text-slate-900">Gerenciar Serviços</h1>
          <p className="text-slate-500 mt-1">Configure os tipos de lavagem e seus respectivos valores.</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
        >
          <Plus className="w-5 h-5" />
          Adicionar Serviço
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.length === 0 ? (
          <div className="lg:col-span-3 py-20 bg-white rounded-[2.5rem] border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
            <Car className="w-12 h-12 opacity-10 mb-4" />
            <p className="font-medium">Nenhum serviço cadastrado.</p>
          </div>
        ) : (
          services.map((service) => (
            <motion.div
              key={service.id}
              layout
              className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm group hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Car className="w-6 h-6 text-primary" />
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => setEditingId(editingId === service.id ? null : service.id)}
                    className="p-2 hover:bg-slate-50 text-slate-400 hover:text-slate-900 rounded-lg transition-colors"
                  >
                    {editingId === service.id ? <Check className="w-5 h-5 text-emerald-500" /> : <Edit2 className="w-5 h-5" />}
                  </button>
                  <button 
                    onClick={() => handleDelete(service.id)}
                    className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {editingId === service.id ? (
                <input 
                  autoFocus
                  className="text-xl font-outfit font-bold text-slate-900 bg-slate-50 border-b-2 border-primary outline-none w-full mb-4 px-2 py-1"
                  value={service.name}
                  onChange={(e) => updateService(service.id, { name: e.target.value })}
                />
              ) : (
                <h3 className="text-xl font-outfit font-bold text-slate-900 mb-4">{service.name}</h3>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-slate-400" />
                    <span className="text-sm font-medium text-slate-600">Carro Pequeno</span>
                  </div>
                  {editingId === service.id ? (
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 text-xs font-bold font-sans">R$</span>
                      <input 
                        type="number"
                        className="w-16 bg-white border border-slate-200 rounded-lg px-2 py-1 text-right font-bold text-slate-900 focus:border-primary outline-none"
                        value={service.prices.Pequeno}
                        onChange={(e) => handlePriceChange(service.id, 'Pequeno', e.target.value)}
                      />
                    </div>
                  ) : (
                    <span className="font-bold text-slate-900">R$ {service.prices.Pequeno}</span>
                  )}
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-slate-600" />
                    <span className="text-sm font-medium text-slate-600">Carro Grande</span>
                  </div>
                  {editingId === service.id ? (
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 text-xs font-bold font-sans">R$</span>
                      <input 
                        type="number"
                        className="w-16 bg-white border border-slate-200 rounded-lg px-2 py-1 text-right font-bold text-slate-900 focus:border-primary outline-none"
                        value={service.prices.Grande}
                        onChange={(e) => handlePriceChange(service.id, 'Grande', e.target.value)}
                      />
                    </div>
                  ) : (
                    <span className="font-bold text-slate-900">R$ {service.prices.Grande}</span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <Info className="w-3 h-3" />
                Valores sujeitos a alteração técnica
              </div>
            </motion.div>
          ))
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Novo Serviço"
      >
        <form onSubmit={handleAddService} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Nome do Serviço</label>
            <input
              required
              type="text"
              placeholder="Ex: Lavagem Ecológica"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary"
              value={newService.name}
              onChange={(e) => setNewService({ ...newService, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Preço Pequeno (R$)</label>
              <input
                required
                type="number"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary"
                value={newService.prices.Pequeno}
                onChange={(e) => setNewService({ 
                  ...newService, 
                  prices: { ...newService.prices, Pequeno: parseInt(e.target.value) || 0 } 
                })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Preço Grande (R$)</label>
              <input
                required
                type="number"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary"
                value={newService.prices.Grande}
                onChange={(e) => setNewService({ 
                  ...newService, 
                  prices: { ...newService.prices, Grande: parseInt(e.target.value) || 0 } 
                })}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 mt-4"
          >
            Cadastrar Serviço
          </button>
        </form>
      </Modal>
    </div>
  );
}
