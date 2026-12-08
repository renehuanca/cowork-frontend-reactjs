import { useState } from "react";
import type { RevenueBySpaceItem } from "../../utils/revenue";
import { formatMoney } from "../ui";

interface RevenueBySpaceCardProps {
  items: RevenueBySpaceItem[];
}

export function RevenueBySpaceCard({ items }: RevenueBySpaceCardProps) {
  const [selectedId, setSelectedId] = useState<string>();
  const totalRevenue = items.reduce((sum, item) => sum + item.revenue, 0);
  const maxRevenue = items[0]?.revenue || 1;
  const selected =
    items.find((item) => item.space.id === selectedId) ?? items[0];

  if (!selected) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="font-display text-2xl">Ingresos por espacio</h2>
        <p className="mt-3 text-sm text-ink/55">
          Todavía no hay espacios registrados para calcular ingresos.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl">Ingresos por espacio</h2>
          <p className="mt-1 text-sm text-ink/55">
            Ingresos de reservas activas
          </p>
        </div>
        <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold text-ink/60">
          Total {formatMoney(totalRevenue)}
        </span>
      </div>
      <div className="mt-8 flex h-64 items-end gap-3 sm:gap-5">
        {items.map((item) => {
          const active = item.space.id === selected.space.id;
          return (
            <button
              key={item.space.id}
              type="button"
              onClick={() => setSelectedId(item.space.id)}
              aria-label={`Ver detalle de ${item.space.name}`}
              className="group flex h-full flex-1 flex-col justify-end"
            >
              <span
                className={`mb-2 text-xs font-bold ${active ? "text-forest" : "text-ink/55"}`}
              >
                {formatMoney(item.revenue)}
              </span>
              <span className="flex h-[85%] w-full items-end rounded-t-xl bg-sand/70">
                <span
                  className={`w-full rounded-t-xl ${active ? "bg-forest" : "bg-clay/70 group-hover:bg-clay"}`}
                  style={{
                    height: `${Math.max((item.revenue / maxRevenue) * 100, 3)}%`,
                  }}
                />
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex gap-3 sm:gap-5">
        {items.map((item) => (
          <span
            key={item.space.id}
            className="flex-1 text-center text-xs font-semibold leading-tight text-ink/60"
          >
            {item.space.name}
          </span>
        ))}
      </div>
    </div>
  );
}
