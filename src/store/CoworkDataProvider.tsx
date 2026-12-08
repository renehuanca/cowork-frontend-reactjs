import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { coworkApi } from '../api/coworkApi';
import { getAuthToken } from '../api/http';
import type { Client, Reservation, Space } from '../types';
import { CoworkDataContext } from './CoworkDataContext';
import type { CoworkData, NewReservation } from './CoworkDataContext';

const emptyData: CoworkData = {
  clients: [],
  spaces: [],
  reservations: [],
};

export function CoworkDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<CoworkData>(emptyData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const spaces = await coworkApi.getSpaces();
      const token = getAuthToken();
      const [clients, reservations] = token
        ? await Promise.all([coworkApi.getClients(), coworkApi.getReservations()])
        : [[], []];
      setData({ spaces, clients, reservations });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error cargando datos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const addClient = async (client: Omit<Client, 'id' | 'avatar'>) => {
    const created = await coworkApi.createClient(client);
    setData((current) => ({ ...current, clients: [created, ...current.clients] }));
    return created;
  };

  const updateClient = async (id: string, client: Partial<Omit<Client, 'id' | 'avatar'>>) => {
    const updated = await coworkApi.updateClient(id, client);
    setData((current) => ({
      ...current,
      clients: current.clients.map((item) => (item.id === updated.id ? updated : item)),
    }));
    return updated;
  };

  const deleteClient = async (id: string) => {
    await coworkApi.deleteClient(id);
    setData((current) => ({
      ...current,
      clients: current.clients.filter((item) => item.id !== id),
    }));
  };

  const addSpace = async (space: Omit<Space, 'id'>) => {
    const created = await coworkApi.createSpace(space);
    setData((current) => ({ ...current, spaces: [created, ...current.spaces] }));
    return created;
  };

  const updateSpace = async (id: string, space: Partial<Omit<Space, 'id'>>) => {
    const updated = await coworkApi.updateSpace(id, space);
    setData((current) => ({
      ...current,
      spaces: current.spaces.map((item) => (item.id === updated.id ? updated : item)),
    }));
    return updated;
  };

  const deleteSpace = async (id: string) => {
    await coworkApi.deleteSpace(id);
    setData((current) => ({
      ...current,
      spaces: current.spaces.filter((item) => item.id !== id),
    }));
  };

  const createReservation = async (reservation: NewReservation) => {
    const client = data.clients.find((item) => item.id === reservation.clientId);
    if (!client) throw new Error('Cliente no encontrado');

    const created = await coworkApi.createReservation({
      clientId: client.id,
      name: client.name,
      email: client.email,
      phone: client.phone,
      spaceId: reservation.spaceId,
      date: reservation.date,
      startTime: reservation.startTime,
      endTime: reservation.endTime,
      guests: reservation.guests,
      notes: reservation.notes,
    });
    setData((current) => ({ ...current, reservations: [created, ...current.reservations] }));
    return created;
  };

  const saveReservation = async (reservation: Reservation) => {
    const exists = data.reservations.some((item) => item.id === reservation.id);
    if (exists) {
      const updated = await coworkApi.updateReservation(reservation.id, {
        date: reservation.date,
        startTime: reservation.startTime,
        endTime: reservation.endTime,
        guests: reservation.guests,
        status: reservation.status,
        notes: reservation.notes,
      });
      setData((current) => ({
        ...current,
        reservations: current.reservations.map((item) =>
          item.id === updated.id ? updated : item,
        ),
      }));
      return;
    }

    const client = data.clients.find((item) => item.id === reservation.clientId);
    if (!client) throw new Error('Cliente no encontrado');
    const created = await coworkApi.createReservation({
      clientId: client.id,
      name: client.name,
      email: client.email,
      phone: client.phone,
      spaceId: reservation.spaceId,
      date: reservation.date,
      startTime: reservation.startTime,
      endTime: reservation.endTime,
      guests: reservation.guests,
      notes: reservation.notes,
    });
    setData((current) => ({ ...current, reservations: [created, ...current.reservations] }));
  };

  const deleteReservation = async (id: string) => {
    await coworkApi.deleteReservation(id);
    setData((current) => ({
      ...current,
      reservations: current.reservations.filter((item) => item.id !== id),
    }));
  };

  const getClient = (id: string) => data.clients.find((client) => client.id === id);
  const getSpace = (id?: string) => data.spaces.find((space) => space.id === id);

  return (
    <CoworkDataContext.Provider
      value={{
        ...data,
        loading,
        error,
        refresh,
        addClient,
        updateClient,
        deleteClient,
        addSpace,
        updateSpace,
        deleteSpace,
        createReservation,
        saveReservation,
        deleteReservation,
        getClient,
        getSpace,
      }}
    >
      {children}
    </CoworkDataContext.Provider>
  );
}
