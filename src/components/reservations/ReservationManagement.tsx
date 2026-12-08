import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useCoworkData } from '../../store/CoworkDataContext';
import type { Reservation } from '../../types';
import { Button } from '../ui/Button';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { StatusBadge } from '../ui/StatusBadge';
import { formatMoney } from '../../utils/formatters';
import { ReservationFormModal } from './ReservationFormModal';

export function ReservationManagement() {
  const { reservations, getClient, getSpace, saveReservation, deleteReservation } = useCoworkData();
  const [formReservation, setFormReservation] = useState<Reservation | undefined>();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [reservationToDelete, setReservationToDelete] = useState<Reservation | undefined>();
  const [error, setError] = useState('');

  const removeReservation = async () => {
    if (!reservationToDelete) return;
    try {
      setError('');
      await deleteReservation(reservationToDelete.id);
      setReservationToDelete(undefined);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo eliminar la reserva.');
    }
  };

  return (
    <>
      <div className="mb-5 flex justify-end">
        <Button onClick={() => { setFormReservation(undefined); setIsFormOpen(true); }}>
          <Plus size={17} /> Nueva reserva
        </Button>
      </div>
      {error && <p className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-ink/5 text-xs uppercase tracking-wider text-ink/45">
            <tr>
              <th className="p-5">Cliente</th>
              <th>Espacio</th>
              <th>Fecha</th>
              <th>Importe</th>
              <th>Estado</th>
              <th className="pr-5">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((reservation) => {
              const client = getClient(reservation.clientId);
              const space = getSpace(reservation.spaceId);
              if (!client || !space) return null;
              return (
                <tr key={reservation.id} className="border-b border-ink/5 last:border-0">
                  <td className="p-5">
                    <b className="block">{client.name}</b>
                  </td>
                  <td>{space.name}</td>
                  <td>
                    {reservation.date}
                    <small className="block text-ink/50">{reservation.startTime} – {reservation.endTime}</small>
                  </td>
                  <td className="font-bold">{formatMoney(reservation.total)}</td>
                  <td><StatusBadge status={reservation.status} /></td>
                  <td className="pr-5">
                    <div className="flex gap-2">
                      <button type="button" onClick={() => { setFormReservation(reservation); setIsFormOpen(true); }} className="rounded-lg p-2 text-forest" aria-label="Editar reserva">
                        <Pencil size={17} />
                      </button>
                      <button type="button" onClick={() => setReservationToDelete(reservation)} className="rounded-lg p-2 text-rose-700" aria-label="Eliminar reserva">
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <ReservationFormModal isOpen={isFormOpen} reservation={formReservation} onClose={() => setIsFormOpen(false)} onSave={saveReservation} />
      <ConfirmDialog isOpen={Boolean(reservationToDelete)} title="Eliminar reserva" description={`Esta acción eliminará la reserva ${reservationToDelete?.id ?? ''}. No se puede deshacer.`} onClose={() => setReservationToDelete(undefined)} onConfirm={() => void removeReservation()} />
    </>
  );
}
