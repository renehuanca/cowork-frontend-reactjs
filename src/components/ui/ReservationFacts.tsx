import { CalendarDays, Users } from "lucide-react";
import type { Space } from "../../types";

interface ReservationFactsProps {
  space: Space;
  compact?: boolean;
}

export function ReservationFacts({
  space,
  compact = false,
}: ReservationFactsProps) {
  return (
    <div
      className={
        compact ? "flex gap-5 text-sm text-ink/60" : "grid grid-cols-2 gap-4"
      }
    >
      <span className="flex items-center gap-2">
        <Users size={17} className="text-clay" />
        Hasta {space.capacity} {space.capacity === 1 ? "persona" : "personas"}
      </span>
      <span className="flex items-center gap-2">
        <CalendarDays size={17} className="text-clay" />
        Reserva flexible
      </span>
    </div>
  );
}
