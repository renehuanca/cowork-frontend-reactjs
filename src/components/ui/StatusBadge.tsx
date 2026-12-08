import type { ReservationStatus } from "../../types";

interface StatusBadgeProps {
  status: ReservationStatus;
}

const statusStyles: Record<ReservationStatus, string> = {
  Pendiente: "bg-amber-100 text-amber-800",
  Confirmada: "bg-emerald-100 text-emerald-800",
  Cancelada: "bg-rose-100 text-rose-700",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}
