import type { Reservation, Space } from "../types";

export interface RevenueBySpaceItem {
  space: Space;
  reservations: number;
  revenue: number;
  averageTicket: number;
}

export interface MonthlyRevenuePoint {
  /** Mes en formato YYYY-MM. */
  month: string;
  /** Etiqueta corta para el eje, p. ej. "sep 26". */
  label: string;
  revenue: number;
  reservations: number;
}

const MONTH_LABELS = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

/**
 * Ganancias por mes de las reservas activas (se excluyen las canceladas).
 * Devuelve una serie continua de hasta `maxMonths` meses que termina en el
 * último mes con datos, rellenando con 0 los meses sin reservas.
 */
export function getMonthlyRevenue(
  reservations: Reservation[],
  maxMonths = 6,
): MonthlyRevenuePoint[] {
  const active = reservations.filter(
    (r) => r.status !== "Cancelada" && /^\d{4}-\d{2}/.test(r.date),
  );

  if (!active.length) return [];

  const totals = new Map<string, { revenue: number; reservations: number }>();

  for (const reservation of active) {
    const key = reservation.date.slice(0, 7);
    const current = totals.get(key) ?? { revenue: 0, reservations: 0 };
    current.revenue += reservation.total;
    current.reservations += 1;
    totals.set(key, current);
  }

  const latest = [...totals.keys()].sort().at(-1) ?? "";
  const [year, month] = latest.split("-").map(Number);
  const points: MonthlyRevenuePoint[] = [];

  for (let offset = maxMonths - 1; offset >= 0; offset -= 1) {
    const date = new Date(Date.UTC(year, month - 1 - offset, 1));
    const key = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
    const value = totals.get(key) ?? { revenue: 0, reservations: 0 };

    points.push({
      month: key,
      label: `${MONTH_LABELS[date.getUTCMonth()]} ${String(date.getUTCFullYear()).slice(2)}`,
      ...value,
    });
  }

  return points;
}

export function getRevenueBySpace(
  spaces: Space[],
  reservations: Reservation[],
): RevenueBySpaceItem[] {
  return spaces
    .map((space) => {
      const spaceReservations = reservations.filter(
        (r) => r.spaceId === space.id && r.status !== "Cancelada",
      );
      const revenue = spaceReservations.reduce((sum, r) => sum + r.total, 0);
      return {
        space,
        reservations: spaceReservations.length,
        revenue,
        averageTicket: spaceReservations.length
          ? Math.round(revenue / spaceReservations.length)
          : 0,
      };
    })
    .sort((a, b) => b.revenue - a.revenue);
}
