import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type VehicleSize = 'Pequeno' | 'Grande';
export type AppointmentStatus = 'Agendado' | 'Em Andamento' | 'Finalizado';

export interface Service {
  id: string;
  name: string;
  prices: {
    Pequeno: number;
    Grande: number;
  };
}

export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  whatsapp: string;
  vehicleType: string;
}

export interface Appointment {
  id: string;
  clientId: string;
  serviceId: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  vehicleSize: VehicleSize;
  totalValue: number;
}

export type ExpenseCategory = 'Produtos' | 'Aluguel' | 'Salário' | 'Outros';

export interface Expense {
  id: string;
  description: string;
  value: number;
  category: ExpenseCategory;
  date: string;
}

interface AdminState {
  services: Service[];
  clients: Client[];
  appointments: Appointment[];
  history: Appointment[];
  expenses: Expense[];
  
  // Actions
  addService: (service: Service) => void;
  updateService: (id: string, service: Partial<Service>) => void;
  deleteService: (id: string) => void;
  
  addClient: (client: Client) => void;
  updateClient: (id: string, client: Partial<Client>) => void;
  
  addAppointment: (appointment: Appointment) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  deleteAppointment: (id: string) => void;
  
  finishAppointment: (id: string) => void;

  addExpense: (expense: Expense) => void;
  deleteExpense: (id: string) => void;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      services: [
        { id: '1', name: 'Lavagem Básica', prices: { Pequeno: 50, Grande: 80 } },
        { id: '2', name: 'Lavagem Golden', prices: { Pequeno: 70, Grande: 150 } },
        { id: '3', name: 'Moto', prices: { Pequeno: 30, Grande: 60 } }
      ],
      clients: [
        { id: 'c1', firstName: 'João', lastName: 'Silva', whatsapp: '82999990000', vehicleType: 'Corolla' },
        { id: 'c2', firstName: 'Maria', lastName: 'Santos', whatsapp: '82988881111', vehicleType: 'Hilux' }
      ],
      appointments: [
        { 
          id: 'a1', 
          clientId: 'c1', 
          serviceId: '1', 
          date: new Date().toLocaleDateString('pt-BR'), 
          time: '14:00', 
          status: 'Agendado', 
          vehicleSize: 'Pequeno',
          totalValue: 50
        },
        { 
          id: 'a2', 
          clientId: 'c2', 
          serviceId: '2', 
          date: new Date().toLocaleDateString('pt-BR'), 
          time: '15:30', 
          status: 'Em Andamento', 
          vehicleSize: 'Grande',
          totalValue: 150
        }
      ],
      history: [
        { 
          id: 'h1', 
          clientId: 'c1', 
          serviceId: '2', 
          date: '15/04/2026', 
          time: '10:00', 
          status: 'Finalizado', 
          vehicleSize: 'Pequeno',
          totalValue: 70
        }
      ],
      expenses: [],

      addService: (service) => set((state) => ({ services: [...state.services, service] })),
      updateService: (id, updatedService) => set((state) => ({
        services: state.services.map(s => s.id === id ? { ...s, ...updatedService } : s)
      })),
      deleteService: (id) => set((state) => ({
        services: state.services.filter(s => s.id !== id)
      })),

      addClient: (client) => set((state) => ({ clients: [...state.clients, client] })),
      updateClient: (id, updatedClient) => set((state) => ({
        clients: state.clients.map(c => c.id === id ? { ...c, ...updatedClient } : c)
      })),

      addAppointment: (appointment) => set((state) => ({
        appointments: [...state.appointments, appointment]
      })),
      updateAppointmentStatus: (id, status) => set((state) => ({
        appointments: state.appointments.map(a => a.id === id ? { ...a, status } : a)
      })),
      deleteAppointment: (id) => set((state) => ({
        appointments: state.appointments.filter(a => a.id !== id)
      })),

      finishAppointment: (id) => set((state) => {
        const appointment = state.appointments.find(a => a.id === id);
        if (!appointment) return state;
        
        return {
          appointments: state.appointments.filter(a => a.id !== id),
          history: [...state.history, { ...appointment, status: 'Finalizado' }]
        };
      }),

      addExpense: (expense) => set((state) => ({
        expenses: [...state.expenses, expense]
      })),
      deleteExpense: (id) => set((state) => ({
        expenses: state.expenses.filter(e => e.id !== id)
      }))
    }),
    {
      name: 'lumer-car-admin-storage'
    }
  )
);
