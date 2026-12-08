import type { Reservation, Space } from "../types";

export interface RevenueBySpaceItem {
  space: Space;
  reservations: number;
  revenue: number;
  averageTicket: number;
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
