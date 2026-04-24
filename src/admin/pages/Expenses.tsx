import { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Receipt, 
  Search,
  Filter,
  DollarSign,
  Edit2
} from 'lucide-react';
import { useAdminStore, type Expense } from '../../stores/useAdminStore';
import type { ExpenseCategory } from '../../stores/useAdminStore';
import Modal from '../../components/Modal';

export default function Expenses() {
  const { expenses, addExpense, deleteExpense, updateExpense } = useAdminStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const categories: ExpenseCategory[] = ['Produtos', 'Aluguel', 'Salário', 'Outros'];

  // Form State
  const [formData, setFormData] = useState({
    description: '',
    value: 0,
    category: 'Outros' as ExpenseCategory,
    date: new Date().toISOString().split('T')[0]
  });

  const filteredExpenses = expenses.filter(e => 
    e.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.value, 0);

  const categoryColors: Record<ExpenseCategory, string> = {
    'Produtos': 'bg-blue-100 text-blue-700',
    'Aluguel': 'bg-rose-100 text-rose-700',
    'Salário': 'bg-amber-100 text-amber-700',
    'Outros': 'bg-slate-100 text-slate-700'
  };

  const handleOpenModal = (expense?: Expense) => {
    if (expense) {
      setEditingExpense(expense);
      setFormData({
        description: expense.description,
        value: expense.value,
        category: expense.category,
        date: expense.date.includes('/') ? expense.date.split('/').reverse().join('-') : expense.date
      });
    } else {
      setEditingExpense(null);
      setFormData({
        description: '',
        value: 0,
        category: 'Outros',
        date: new Date().toISOString().split('T')[0]
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingExpense) {
      await updateExpense(editingExpense.id, formData);
    } else {
      await addExpense(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Deseja realmente excluir esta despesa?')) {
      await deleteExpense(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-outfit font-bold text-slate-900">Gestão de Despesas</h1>
          <p className="text-slate-500 mt-1">Controle os gastos operacionais para calcular seu lucro real.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="bg-rose-50 px-4 py-2 rounded-xl border border-rose-100 flex items-center gap-3">
            <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">Total Saídas</p>
              <p className="text-sm font-bold text-rose-700">R$ {totalExpenses.toLocaleString('pt-BR')}</p>
            </div>
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
          >
            <Plus className="w-5 h-5" />
            Nova Despesa
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text"
            placeholder="Buscar despesa por descrição..."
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
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Descrição</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Categoria</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Data</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider">Valor</th>
                <th className="px-8 py-5 text-xs uppercase font-bold text-slate-500 tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-32 text-center text-slate-400">
                    <Receipt className="w-12 h-12 opacity-10 mx-auto mb-4" />
                    <p className="font-medium">Nenhuma despesa cadastrada.</p>
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((expense) => (
                  <tr key={expense.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <span className="text-sm font-bold text-slate-900">{expense.description}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase ${categoryColors[expense.category]}`}>
                        {expense.category}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-sm text-slate-500 font-medium">{expense.date}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-sm font-bold text-rose-600">R$ {expense.value.toLocaleString('pt-BR')}</span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleOpenModal(expense)}
                          className="p-2 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-lg transition-all"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleDelete(expense.id)}
                          className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-all"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingExpense ? 'Editar Despesa' : 'Nova Despesa'}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Descrição</label>
            <input
              required
              type="text"
              placeholder="Ex: Compra de Shampoo Automotivo"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Valor (R$)</label>
              <input
                required
                type="number"
                step="0.01"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Data</label>
              <input
                required
                type="date"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Categoria</label>
            <select
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as ExpenseCategory })}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 mt-4"
          >
            {editingExpense ? 'Salvar Alterações' : 'Registrar Despesa'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
