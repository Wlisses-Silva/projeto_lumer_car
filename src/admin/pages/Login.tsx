import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Em mock, apenas redireciona
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-slate-50 to-slate-100">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 max-w-md w-full border border-white"
      >
        <div className="text-center mb-10">
          <img src="/image/logo.webp" alt="Lumer Car" className="h-20 mx-auto mb-6 drop-shadow-sm" />
          <h1 className="text-2xl font-outfit font-bold text-slate-900">Portal Administrativo</h1>
          <p className="text-slate-500 text-sm mt-2">Entre com suas credenciais para gerenciar o negócio</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">E-mail</label>
            <input 
              type="email" 
              defaultValue="admin@lumercar.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
              placeholder="seu@email.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">Senha</label>
            <input 
              type="password" 
              defaultValue="••••••••"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
              placeholder="Sua senha secreta"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-slate-900 text-white font-bold py-5 rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2 group"
          >
            Acessar Painel
            <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => navigate('/')}
            className="text-slate-400 text-sm hover:text-slate-600 transition-colors"
          >
            Voltar para o site público
          </button>
        </div>
      </motion.div>
    </div>
  );
}
