import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { coworkApi } from '../api/coworkApi';
import { useCoworkData } from '../store/CoworkDataContext';
import { Button, formatMoney } from '../components/ui';
import type { Reservation } from '../types';

const OPENING_TIME = '08:30';
const CLOSING_TIME = '18:30';

export function BookingPage() {
  const { id } = useParams();
  const { getSpace } = useCoworkData();
  const space = getSpace(id ? Number(id) : undefined);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState<Reservation | null>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    if (!space) return;
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim().toLowerCase();
    const phone = String(formData.get('phone') ?? '').trim();
    const date = String(formData.get('date') ?? '');
    const startTime = String(formData.get('startTime') ?? '');
    const endTime = String(formData.get('endTime') ?? '');
    const guests = Number(formData.get('guests') ?? 0);
    const notes = String(formData.get('notes') ?? '').trim();

    if (!name || !email || !phone || !date || !startTime || !endTime) {
      setError('Completa nombre, correo, teléfono, fecha y horario.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Ingresa un correo válido.');
      return;
    }
    if (guests < 1 || guests > space.capacity) {
      setError(`El espacio admite entre 1 y ${space.capacity} personas.`);
      return;
    }
    if (startTime < OPENING_TIME || endTime > CLOSING_TIME) {
      setError(`El horario de reserva es de ${OPENING_TIME} a ${CLOSING_TIME}.`);
      return;
    }
    if (endTime <= startTime) {
      setError('La hora de fin debe ser mayor a la hora de inicio.');
      return;
    }

    try {
      setSubmitting(true);
      const reservation = await coworkApi.createReservation({
        name,
        email,
        phone,
        spaceId: space.id,
        date,
        startTime,
        endTime,
        guests,
        notes: notes || undefined,
      });
      setCreated(reservation);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo crear la reserva.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!space) return null;

  if (done && created)
    return (
      <section className="mx-auto max-w-xl px-5 py-24 text-center">
        <CheckCircle2 size={58} className="mx-auto text-forest" />
        <h1 className="mt-5 font-display text-4xl">¡Solicitud enviada!</h1>
        <p className="mt-3 leading-7 text-ink/60">
          Recibimos tu reserva {created.id} para {space.name}. Consulta su
          estado con el correo que registraste.
        </p>
        <Link
          to="/consultar-reserva"
          className="mt-8 inline-block rounded-full bg-forest px-6 py-3 font-bold text-white"
        >
          Consultar reserva
        </Link>
      </section>
    );

  if (!space.available)
    return (
      <section className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-4xl">Espacio no disponible</h1>
        <p className="mt-3 leading-7 text-ink/60">
          {space.name} no está disponible para reservas en este momento.
        </p>
        <Link
          to="/espacios"
          className="mt-8 inline-block rounded-full bg-forest px-6 py-3 font-bold text-white"
        >
          Ver otros espacios
        </Link>
      </section>
    );

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 lg:px-8">
      <p className="text-xs font-bold tracking-[.2em] text-clay">NUEVA RESERVA</p>
      <h1 className="mt-3 font-display text-4xl">Reserva tu espacio.</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_330px]">
        <form onSubmit={submit} className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl">Cuéntanos un poco más</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {[
              { name: 'name', label: 'Nombre completo', type: 'text' },
              { name: 'email', label: 'Correo electrónico', type: 'email' },
              { name: 'phone', label: 'Teléfono', type: 'tel' },
              { name: 'date', label: 'Fecha', type: 'date', min: new Date().toISOString().slice(0, 10) },
              { name: 'startTime', label: 'Hora de inicio', type: 'time', min: OPENING_TIME, max: CLOSING_TIME, defaultValue: '09:00' },
              { name: 'endTime', label: 'Hora de fin', type: 'time', min: OPENING_TIME, max: CLOSING_TIME, defaultValue: '10:00' },
              { name: 'guests', label: 'Número de asistentes', type: 'number', min: '1', max: String(space.capacity), defaultValue: '1' },
            ].map((field) => (
              <label key={field.name} className="text-sm font-bold">
                {field.label}
                <input
                  required
                  name={field.name}
                  type={field.type}
                  min={field.min}
                  max={field.max}
                  defaultValue={field.defaultValue}
                  className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none focus:border-forest"
                />
              </label>
            ))}
          </div>
          <label className="mt-5 block text-sm font-bold">
            Notas adicionales
            <textarea
              name="notes"
              rows={3}
              className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none focus:border-forest"
              placeholder="¿Algo que debamos saber?"
            />
          </label>
          {error && <p className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
          <Button type="submit" size="lg" fullWidth className="mt-7" disabled={submitting}>
            {submitting ? 'Enviando...' : 'Enviar solicitud'}
          </Button>
        </form>
        <aside className="h-fit rounded-3xl bg-moss p-6">
          <img src={space.image} alt="" className="h-36 w-full rounded-xl object-cover" />
          <p className="mt-5 text-xs font-bold uppercase tracking-[.14em] text-clay">{space.type}</p>
          <h2 className="mt-1 font-display text-2xl">{space.name}</h2>
          <div className="mt-5 border-t border-ink/10 pt-5">
            <div className="flex justify-between">
              <span className="text-ink/60">Desde</span>
              <b>{formatMoney(space.price)} / {space.priceUnit}</b>
            </div>
            <p className="mt-5 text-xs leading-5 text-ink/50">
              El monto final se confirmará según la fecha y duración de tu reserva.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
