import { createContext, useContext } from 'react';
import type { Client, Reservation, Space } from '../types';

export interface CoworkData {
  clients: Client[];
  spaces: Space[];
  reservations: Reservation[];
}

export interface NewReservation
  extends Omit<Reservation, 'id' | 'createdAt' | 'status' | 'total'> {
  status?: Reservation['status'];
}

export interface CoworkDataContextValue extends CoworkData {
  loading: boolean;
  error: string;
  refresh: () => Promise<void>;
  addClient: (client: Omit<Client, 'id' | 'avatar'>) => Promise<Client>;
  updateClient: (id: number, client: Partial<Omit<Client, 'id' | 'avatar'>>) => Promise<Client>;
  deleteClient: (id: number) => Promise<void>;
  addSpace: (space: Omit<Space, 'id'>) => Promise<Space>;
  updateSpace: (id: number, space: Partial<Omit<Space, 'id'>>) => Promise<Space>;
  deleteSpace: (id: number) => Promise<void>;
  createReservation: (reservation: NewReservation) => Promise<Reservation>;
  saveReservation: (reservation: Reservation) => Promise<void>;
  deleteReservation: (id: number) => Promise<void>;
  getClient: (id: number) => Client | undefined;
  getSpace: (id?: number) => Space | undefined;
}

export const CoworkDataContext = createContext<CoworkDataContextValue | null>(
  null,
);

export function useCoworkData() {
  const context = useContext(CoworkDataContext);
  if (!context) {
    throw new Error('useCoworkData debe usarse dentro de CoworkDataProvider');
  }
  return context;
}
