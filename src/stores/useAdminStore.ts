import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export type VehicleSize = 'Pequeno' | 'Grande';
export type AppointmentStatus = 'Agendado' | 'Em Andamento' | 'Cancelado' | 'Serviço Finalizado' | 'Finalizado';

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
  isLoading: boolean;
  
  // Actions
  fetchInitialData: () => Promise<void>;
  
  addService: (service: Omit<Service, 'id'>) => Promise<void>;
  updateService: (id: string, service: Partial<Service>) => Promise<void>;
  deleteService: (id: string) => Promise<void>;
  
  addClient: (client: Omit<Client, 'id'>) => Promise<string | undefined>;
  updateClient: (id: string, client: Partial<Client>) => Promise<void>;
  deleteClient: (id: string) => Promise<void>;
  
  addAppointment: (appointment: Omit<Appointment, 'id'>) => Promise<void>;
  updateAppointment: (id: string, appointment: Partial<Appointment>) => Promise<void>;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
  
  finishAppointment: (id: string) => Promise<void>;

  addExpense: (expense: Omit<Expense, 'id'>) => Promise<void>;
  updateExpense: (id: string, expense: Partial<Expense>) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
}

export const useAdminStore = create<AdminState>((set, get) => ({
  services: [],
  clients: [],
  appointments: [],
  history: [],
  expenses: [],
  isLoading: false,

  fetchInitialData: async () => {
    set({ isLoading: true });
    try {
      const [
        { data: services },
        { data: clients },
        { data: appointments },
        { data: expenses }
      ] = await Promise.all([
        supabase.from('services').select('*'),
        supabase.from('clients').select('*'),
        supabase.from('appointments').select('*'),
        supabase.from('expenses').select('*')
      ]);

      set({
        services: (services || []).map(s => ({
          id: s.id,
          name: s.name,
          prices: { Pequeno: s.price_small, Grande: s.price_large }
        })),
        clients: (clients || []).map(c => ({
          id: c.id,
          firstName: c.first_name,
          lastName: c.last_name,
          whatsapp: c.whatsapp,
          vehicleType: c.vehicle_type
        })),
        appointments: (appointments || []).filter(a => a.status !== 'Finalizado' && a.status !== 'Serviço Finalizado' && a.status !== 'Cancelado').map(a => ({
          id: a.id,
          clientId: a.client_id,
          serviceId: a.service_id,
          date: a.date,
          time: a.time,
          status: a.status as AppointmentStatus,
          vehicleSize: a.vehicle_size as VehicleSize,
          totalValue: a.total_value
        })),
        history: (appointments || []).filter(a => a.status === 'Finalizado' || a.status === 'Serviço Finalizado' || a.status === 'Cancelado').map(a => ({
          id: a.id,
          clientId: a.client_id,
          serviceId: a.service_id,
          date: a.date,
          time: a.time,
          status: a.status as AppointmentStatus,
          vehicleSize: a.vehicle_size as VehicleSize,
          totalValue: a.total_value
        })),
        expenses: (expenses || []).map(e => ({
          id: e.id,
          description: e.description,
          value: e.value,
          category: e.category as ExpenseCategory,
          date: e.date
        }))
      });
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  addService: async (service) => {
    const { data, error } = await supabase.from('services').insert({
      name: service.name,
      price_small: service.prices.Pequeno,
      price_large: service.prices.Grande
    }).select().single();
    
    if (!error && data) {
      set((state) => ({ 
        services: [...state.services, { id: data.id, name: data.name, prices: { Pequeno: data.price_small, Grande: data.price_large } }] 
      }));
    }
  },

  updateService: async (id, updatedService) => {
    const payload: any = {};
    if (updatedService.name) payload.name = updatedService.name;
    if (updatedService.prices) {
      payload.price_small = updatedService.prices.Pequeno;
      payload.price_large = updatedService.prices.Grande;
    }

    const { error } = await supabase.from('services').update(payload).eq('id', id);
    if (!error) {
      set((state) => ({
        services: state.services.map(s => s.id === id ? { ...s, ...updatedService } : s)
      }));
    }
  },

  deleteService: async (id) => {
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (!error) {
      set((state) => ({
        services: state.services.filter(s => s.id !== id)
      }));
    }
  },

  addClient: async (client) => {
    const { data, error } = await supabase.from('clients').insert({
      first_name: client.firstName,
      last_name: client.lastName,
      whatsapp: client.whatsapp,
      vehicle_type: client.vehicleType
    }).select().single();
 
    if (!error && data) {
      set((state) => ({ 
        clients: [...state.clients, { 
          id: data.id, 
          firstName: data.first_name, 
          lastName: data.last_name, 
          whatsapp: data.whatsapp, 
          vehicleType: data.vehicle_type 
        }] 
      }));
      return data.id;
    }
    return undefined;
  },

  updateClient: async (id, updatedClient) => {
    const payload: any = {};
    if (updatedClient.firstName) payload.first_name = updatedClient.firstName;
    if (updatedClient.lastName) payload.last_name = updatedClient.lastName;
    if (updatedClient.whatsapp) payload.whatsapp = updatedClient.whatsapp;
    if (updatedClient.vehicleType) payload.vehicle_type = updatedClient.vehicleType;

    const { error } = await supabase.from('clients').update(payload).eq('id', id);
    if (!error) {
      set((state) => ({
        clients: state.clients.map(c => c.id === id ? { ...c, ...updatedClient } : c)
      }));
    }
  },

  deleteClient: async (id) => {
    const { error } = await supabase.from('clients').delete().eq('id', id);
    if (!error) {
      set((state) => ({
        clients: state.clients.filter(c => c.id !== id)
      }));
    }
  },

  addAppointment: async (appointment) => {
    const { data, error } = await supabase.from('appointments').insert({
      client_id: appointment.clientId,
      service_id: appointment.serviceId,
      date: appointment.date,
      time: appointment.time,
      status: appointment.status,
      vehicle_size: appointment.vehicleSize,
      total_value: appointment.totalValue
    }).select().single();

    if (!error && data) {
      set((state) => ({
        appointments: [...state.appointments, { ...appointment, id: data.id }]
      }));
    }
  },

  updateAppointment: async (id, updatedAppointment) => {
    const payload: any = {};
    if (updatedAppointment.clientId) payload.client_id = updatedAppointment.clientId;
    if (updatedAppointment.serviceId) payload.service_id = updatedAppointment.serviceId;
    if (updatedAppointment.date) payload.date = updatedAppointment.date;
    if (updatedAppointment.time) payload.time = updatedAppointment.time;
    if (updatedAppointment.status) payload.status = updatedAppointment.status;
    if (updatedAppointment.vehicleSize) payload.vehicle_size = updatedAppointment.vehicleSize;
    if (updatedAppointment.totalValue) payload.total_value = updatedAppointment.totalValue;
 
    const { error } = await supabase.from('appointments').update(payload).eq('id', id);
    if (!error) {
      const state = get();
      const appointment = state.appointments.find(a => a.id === id);
      const updated = { ...appointment, ...updatedAppointment } as Appointment;
      
      if (updated.status === 'Serviço Finalizado' || updated.status === 'Cancelado' || updated.status === 'Finalizado') {
        set({
          appointments: state.appointments.filter(a => a.id !== id),
          history: [...state.history, updated]
        });
      } else {
        set({
          appointments: state.appointments.map(a => a.id === id ? updated : a)
        });
      }
    }
  },
 
  updateAppointmentStatus: async (id, status) => {
    const { error } = await supabase.from('appointments').update({ status }).eq('id', id);
    if (!error) {
      const state = get();
      const appointment = state.appointments.find(a => a.id === id);
      
      if (status === 'Serviço Finalizado' || status === 'Cancelado' || status === 'Finalizado') {
        if (appointment) {
          set({
            appointments: state.appointments.filter(a => a.id !== id),
            history: [...state.history, { ...appointment, status }]
          });
        }
      } else {
        set((state) => ({
          appointments: state.appointments.map(a => a.id === id ? { ...a, status } : a)
        }));
      }
    }
  },

  deleteAppointment: async (id) => {
    const { error } = await supabase.from('appointments').delete().eq('id', id);
    if (!error) {
      set((state) => ({
        appointments: state.appointments.filter(a => a.id !== id)
      }));
    }
  },

  finishAppointment: async (id) => {
    const { error } = await supabase.from('appointments').update({ status: 'Serviço Finalizado' }).eq('id', id);
    if (!error) {
      const state = get();
      const appointment = state.appointments.find(a => a.id === id);
      if (appointment) {
        set({
          appointments: state.appointments.filter(a => a.id !== id),
          history: [...state.history, { ...appointment, status: 'Serviço Finalizado' }]
        });
      }
    }
  },

  addExpense: async (expense) => {
    const { data, error } = await supabase.from('expenses').insert({
      description: expense.description,
      value: expense.value,
      category: expense.category,
      date: expense.date
    }).select().single();

    if (!error && data) {
      set((state) => ({
        expenses: [...state.expenses, { ...expense, id: data.id }]
      }));
    }
  },

  updateExpense: async (id, updatedExpense) => {
    const { error } = await supabase.from('expenses').update(updatedExpense).eq('id', id);
    if (!error) {
      set((state) => ({
        expenses: state.expenses.map(e => e.id === id ? { ...e, ...updatedExpense } : e)
      }));
    }
  },

  deleteExpense: async (id) => {
    const { error } = await supabase.from('expenses').delete().eq('id', id);
    if (!error) {
      set((state) => ({
        expenses: state.expenses.filter(e => e.id !== id)
      }))
    }
  }
}));

