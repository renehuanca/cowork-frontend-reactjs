import { Search, CalendarDays, Clock3 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { coworkApi, type LookupItem } from '../api/coworkApi';
import { StatusBadge, formatMoney } from '../components/ui';

export function ConsultReservationPage() {
  const [email, setEmail] = useState('');
  const [found, setFound] = useState<LookupItem[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setFound([]);

    try {
      setLoading(true);
      const items = await coworkApi.lookupReservations(email.trim().toLowerCase());
      if (items.length === 0) {
        setError('No encontramos reservas con ese correo.');
        return;
      }
      setFound(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo consultar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
      <p className="text-xs font-bold tracking-[.2em] text-clay">CONSULTA</p>
      <h1 className="mt-3 font-display text-5xl">Consultar reserva</h1>
      <p className="mt-3 text-ink/60">Ingresa tu correo electrónico para ver el estado de tus reservas.</p>

      <form onSubmit={submit} className="mt-10 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
        <label className="block text-sm font-bold">
          Correo electrónico
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@correo.com"
            className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none focus:border-forest"
          />
        </label>
        {error && <p className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
        <button type="submit" className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 font-bold text-white" disabled={loading}>
          <Search size={18} />
          {loading ? 'Consultando...' : 'Consultar'}
        </button>
      </form>

      <div className="mt-8 space-y-4">
        {found.map((item) => (
          <article key={item.reservation.id} className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center">
            <img src={item.space.image} alt="" className="h-24 w-full rounded-xl object-cover sm:w-28" />
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-clay">{item.reservation.id} · {item.space.type}</p>
                  <h2 className="mt-1 font-display text-2xl">{item.space.name}</h2>
                </div>
                <StatusBadge status={item.reservation.status} />
              </div>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-ink/60">
                <span className="flex items-center gap-1"><CalendarDays size={16} />{item.reservation.date}</span>
                <span className="flex items-center gap-1"><Clock3 size={16} />{item.reservation.startTime} – {item.reservation.endTime}</span>
                <b className="text-ink">{formatMoney(item.reservation.total)}</b>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
