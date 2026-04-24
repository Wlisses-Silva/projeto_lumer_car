import { useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, History, Users, Settings, LogOut, Receipt } from 'lucide-react';
import { useAdminStore } from '../../stores/useAdminStore';

export default function AdminLayout() {
  const location = useLocation();
  const fetchInitialData = useAdminStore((state) => state.fetchInitialData);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);
  
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
    { icon: Calendar, label: 'Agendamentos', href: '/admin/appointments' },
    { icon: History, label: 'Histórico', href: '/admin/history' },
    { icon: Users, label: 'Clientes', href: '/admin/clients' },
    { icon: Receipt, label: 'Despesas', href: '/admin/expenses' },
    { icon: Settings, label: 'Serviços', href: '/admin/services' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar - Dark Mode baseada nas cores da Logo */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0">
        <div className="p-8">
          <img src="/image/logo.webp" alt="Lumer Car" className="h-12 w-auto" />
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary text-background font-bold' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors">
            <LogOut className="w-5 h-5" />
            Sair do Painel
          </Link>
        </div>
      </aside>

      {/* Main Content Area - Light Mode Produtivo */}
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
