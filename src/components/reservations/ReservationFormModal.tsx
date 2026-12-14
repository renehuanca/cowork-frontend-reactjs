import { useEffect, useState } from 'react';
import { useCoworkData } from '../../store/CoworkDataContext';
import type { Reservation, ReservationStatus } from '../../types';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { TextField } from '../ui/TextField';

interface ReservationFormModalProps {
  isOpen: boolean;
  reservation?: Reservation;
  onClose: () => void;
  onSave: (reservation: Reservation) => Promise<unknown> | void;
}

const emptyReservation: Reservation = {
  id: 0,
  clientId: 0,
  spaceId: 0,
  date: '',
  startTime: '09:00',
  endTime: '10:00',
  guests: 1,
  total: 0,
  status: 'Pendiente',
  createdAt: '',
};

const OPENING_TIME = '08:30';
const CLOSING_TIME = '18:30';

export function ReservationFormModal({ isOpen, reservation, onClose, onSave }: ReservationFormModalProps) {
  const { clients, spaces } = useCoworkData();
  const [form, setForm] = useState<Reservation>(emptyReservation);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(
      reservation ?? {
        ...emptyReservation,
        clientId: clients[0]?.id ?? 0,
        spaceId: spaces[0]?.id ?? 0,
      },
    );
    setError('');
  }, [reservation, isOpen, clients, spaces]);

  const update = <K extends keyof Reservation>(key: K, value: Reservation[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const submit = async () => {
    if (!form.clientId || !form.spaceId || !form.date) {
      setError('Completa cliente, espacio y fecha.');
      return;
    }
    if (form.startTime < OPENING_TIME || form.endTime > CLOSING_TIME) {
      setError(`El horario de reserva es de ${OPENING_TIME} a ${CLOSING_TIME}.`);
      return;
    }
    if (form.endTime <= form.startTime) {
      setError('La hora de fin debe ser mayor a la hora de inicio.');
      return;
    }
    try {
      setSaving(true);
      setError('');
      await onSave(form);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar la reserva.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      title={reservation ? 'Editar reserva' : 'Nueva reserva'}
      description="Completa los datos de la solicitud."
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button onClick={() => void submit()} disabled={saving}>{saving ? 'Guardando...' : reservation ? 'Guardar cambios' : 'Crear reserva'}</Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-bold">Cliente
          <select value={form.clientId || ''} onChange={(e) => update('clientId', Number(e.target.value))} className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none">
            <option value="">Selecciona un cliente</option>
            {clients.map((client) => <option key={client.id} value={client.id}>{client.name}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold">Espacio
          <select value={form.spaceId || ''} onChange={(e) => update('spaceId', Number(e.target.value))} className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none">
            <option value="">Selecciona un espacio</option>
            {spaces.map((space) => <option key={space.id} value={space.id}>{space.name}</option>)}
          </select>
        </label>
        <TextField label="Fecha" type="date" value={form.date} onChange={(e) => update('date', e.target.value)} />
        <TextField label="Asistentes" type="number" min="1" value={form.guests} onChange={(e) => update('guests', Number(e.target.value))} />
        <TextField label="Hora de inicio" type="time" min={OPENING_TIME} max={CLOSING_TIME} value={form.startTime} onChange={(e) => update('startTime', e.target.value)} />
        <TextField label="Hora de fin" type="time" min={OPENING_TIME} max={CLOSING_TIME} value={form.endTime} onChange={(e) => update('endTime', e.target.value)} />
        <label className="text-sm font-bold sm:col-span-2">Estado
          <select value={form.status} onChange={(e) => update('status', e.target.value as ReservationStatus)} className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none">
            <option>Pendiente</option>
            <option>Confirmada</option>
            <option>Cancelada</option>
          </select>
        </label>
      </div>
      {error && <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
    </Modal>
  );
}
