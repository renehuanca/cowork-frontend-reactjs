import type { Client, Reservation, Space, User, UserSession } from '../types';
import { api } from './http';

export interface CreateReservationPayload {
  clientId?: string;
  name: string;
  email: string;
  phone: string;
  spaceId: string;
  date: string;
  startTime: string;
  endTime: string;
  guests: number;
  notes?: string;
}

export interface LookupItem {
  reservation: Reservation;
  space: Space;
}

export interface LoginResponse {
  accessToken: string;
  user: UserSession & { id: string };
}

export interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  role: User['role'];
}

export interface UpdateUserPayload {
  name?: string;
  email?: string;
  password?: string;
  role?: User['role'];
}

export interface AccessLog {
  id: string;
  userId: string | null;
  email: string;
  ip: string;
  event: 'INGRESO' | 'SALIDA' | 'FALLIDO';
  userAgent: string;
  createdAt: string;
}

export const coworkApi = {
  getSpaces: () => api<Space[]>('/spaces'),
  createSpace: (data: Omit<Space, 'id'>) =>
    api<Space>('/spaces', { method: 'POST', body: JSON.stringify(data) }),
  updateSpace: (id: string, data: Partial<Omit<Space, 'id'>>) =>
    api<Space>(`/spaces/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteSpace: (id: string) =>
    api<{ deleted: boolean }>(`/spaces/${id}`, { method: 'DELETE' }),
  uploadSpaceImage: (file: File) => {
    const body = new FormData();
    body.append('file', file);
    return api<{ url: string }>('/spaces/image', { method: 'POST', body });
  },

  getClients: () => api<Client[]>('/clients'),
  createClient: (data: Omit<Client, 'id' | 'avatar'>) =>
    api<Client>('/clients', { method: 'POST', body: JSON.stringify(data) }),
  updateClient: (id: string, data: Partial<Omit<Client, 'id' | 'avatar'>>) =>
    api<Client>(`/clients/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteClient: (id: string) =>
    api<{ deleted: boolean }>(`/clients/${id}`, { method: 'DELETE' }),

  getReservations: () => api<Reservation[]>('/reservations'),
  createReservation: (data: CreateReservationPayload) =>
    api<Reservation>('/reservations', { method: 'POST', body: JSON.stringify(data) }),
  updateReservation: (id: string, data: Partial<Reservation>) =>
    api<Reservation>(`/reservations/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteReservation: (id: string) =>
    api<{ deleted: boolean }>(`/reservations/${id}`, { method: 'DELETE' }),
  lookupReservations: (email: string) =>
    api<LookupItem[]>(`/reservations/lookup?email=${encodeURIComponent(email)}`),

  login: (email: string, password: string, captchaToken: string) =>
    api<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, captchaToken }),
    }),
  forgotPassword: (email: string, captchaToken: string) =>
    api<{ message: string }>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email, captchaToken }),
    }),
  resetPassword: (token: string, newPassword: string, captchaToken: string) =>
    api<{ message: string }>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword, captchaToken }),
    }),
  logout: () => api<{ message: string }>('/auth/logout', { method: 'POST' }),
  getAccessLogs: () => api<AccessLog[]>('/auth/access-logs'),

  getUsers: () => api<User[]>('/users'),
  createUser: (data: CreateUserPayload) =>
    api<User>('/users', { method: 'POST', body: JSON.stringify(data) }),
  updateUser: (id: string, data: UpdateUserPayload) =>
    api<User>(`/users/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteUser: (id: string) =>
    api<{ deleted: boolean }>(`/users/${id}`, { method: 'DELETE' }),
};
