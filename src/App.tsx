import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './admin/pages/Login';
import AdminLayout from './admin/layouts/AdminLayout';
import Dashboard from './admin/pages/Dashboard';
import Appointments from './admin/pages/Appointments';
import History from './admin/pages/History';
import Clients from './admin/pages/Clients';
import AdminServices from './admin/pages/Services';
import Expenses from './admin/pages/Expenses';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Site Público */}
        <Route path="/" element={<Landing />} />
        
        {/* Autenticação */}
        <Route path="/login" element={<Login />} />
        
        {/* Painel Administrativo */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="history" element={<History />} />
          <Route path="clients" element={<Clients />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="expenses" element={<Expenses />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
