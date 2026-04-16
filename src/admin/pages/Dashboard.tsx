import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  DollarSign, 
  CreditCard, 
  BarChart3, 
  ArrowUpRight, 
  Calendar as CalendarIcon 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useAdminStore } from '../../stores/useAdminStore';

export default function Dashboard() {
  const { history, expenses } = useAdminStore();
  
  const totalRevenue = history.reduce((acc, curr) => acc + curr.totalValue, 0);
  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.value, 0);
  const realProfit = totalRevenue - totalExpenses;

  const data = [
    { name: 'Seg', faturamento: 450, despesas: 150, lucro: 300 },
    { name: 'Ter', faturamento: 600, despesas: 180, lucro: 420 },
    { name: 'Qua', faturamento: 300, despesas: 90, lucro: 210 },
    { name: 'Qui', faturamento: 800, despesas: 240, lucro: 560 },
    { name: 'Sex', faturamento: 950, despesas: 290, lucro: 660 },
    { name: 'Sáb', faturamento: 1100, despesas: 330, lucro: 770 },
  ];
  
  const stats = [
    { 
      label: 'Faturamento Bruto', 
      value: `R$ ${totalRevenue.toLocaleString('pt-BR')}`, 
      change: '+12%', 
      icon: DollarSign,
      color: 'bg-emerald-50 text-emerald-600'
    },
    { 
      label: 'Lucro Real', 
      value: `R$ ${realProfit.toLocaleString('pt-BR')}`, 
      change: '+8%', 
      icon: TrendingUp,
      color: 'bg-blue-50 text-blue-600'
    },
    { 
      label: 'Total Despesas', 
      value: `R$ ${totalExpenses.toLocaleString('pt-BR')}`, 
      change: '+15%', 
      icon: BarChart3,
      color: 'bg-rose-50 text-rose-600'
    },
    { 
      label: 'Ticket Médio', 
      value: `R$ ${history.length > 0 ? (totalRevenue / history.length).toFixed(2) : '0,00'}`, 
      change: '+2%', 
      icon: CreditCard,
      color: 'bg-orange-50 text-orange-600'
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header com Filtros */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-outfit font-bold text-slate-900">Visão Geral</h1>
          <p className="text-slate-500 mt-1">Acompanhe a saúde financeira real da Lumer Car.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white p-1 rounded-2xl shadow-sm border border-slate-200">
          {['Hoje', '7 dias', '30 dias', 'Este Mês'].map((label) => (
            <button 
              key={label}
              className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all ${
                label === '7 dias' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
          <button className="p-2 ml-2 hover:bg-slate-50 rounded-lg text-slate-400">
            <CalendarIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Grid de Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center`}>
                <item.icon className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg text-xs font-bold">
                <ArrowUpRight className="w-3 h-3" />
                {item.change}
              </div>
            </div>
            <p className="text-slate-500 text-sm font-medium">{item.label}</p>
            <h3 className="text-2xl font-outfit font-bold text-slate-900 mt-1">{item.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Main Chart Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-outfit font-bold text-slate-900">Desempenho Financeiro</h2>
            <p className="text-slate-500 text-sm">Análise detalhada de entradas vs saídas.</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-900" />
              <span className="text-xs font-bold text-slate-600">Faturamento</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="text-xs font-bold text-slate-600">Despesas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-xs font-bold text-slate-600">Lucro</span>
            </div>
          </div>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorFat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0f172a" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#0f172a" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorLuc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#eab308" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                dy={15}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
              />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '24px', 
                  border: 'none', 
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                  padding: '20px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="faturamento" 
                stroke="#0f172a" 
                strokeWidth={4}
                fillOpacity={1} 
                fill="url(#colorFat)" 
              />
              <Area 
                type="monotone" 
                dataKey="despesas" 
                stroke="#f43f5e" 
                strokeWidth={3}
                strokeDasharray="5 5"
                fillOpacity={1} 
                fill="url(#colorExp)" 
              />
              <Area 
                type="monotone" 
                dataKey="lucro" 
                stroke="#eab308" 
                strokeWidth={4}
                fillOpacity={1} 
                fill="url(#colorLuc)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}
