import {
  CategoryScale,
  Chart,
  Filler,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { useEffect, useMemo, useRef } from "react";
import type { MonthlyRevenuePoint } from "../../utils/revenue";
import { formatMoney } from "../ui";

Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  LineController,
  Filler,
  Tooltip,
);

interface RevenueByMonthCardProps {
  items: MonthlyRevenuePoint[];
}

export function RevenueByMonthCard({ items }: RevenueByMonthCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.revenue, 0),
    [items],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !items.length) return;

    const chart = new Chart(canvas, {
      type: "line",
      data: {
        labels: items.map((item) => item.label),
        datasets: [
          {
            label: "Ganancias",
            data: items.map((item) => item.revenue),
            borderColor: "#d99a12",
            backgroundColor: "rgba(217, 154, 18, 0.15)",
            pointBackgroundColor: "#d99a12",
            pointBorderColor: "#ffffff",
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
            borderWidth: 3,
            tension: 0.35,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          tooltip: {
            callbacks: {
              label: (context) => formatMoney(Number(context.parsed.y ?? 0)),
              afterLabel: (context) =>
                `${items[context.dataIndex]?.reservations ?? 0} reservas`,
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: "rgba(31, 27, 17, 0.6)" },
          },
          y: {
            beginAtZero: true,
            grid: { color: "rgba(31, 27, 17, 0.06)" },
            ticks: {
              color: "rgba(31, 27, 17, 0.55)",
              callback: (value) => formatMoney(Number(value)),
            },
          },
        },
      },
    });

    return () => chart.destroy();
  }, [items]);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl">Ganancias por mes</h2>
          <p className="mt-1 text-sm text-ink/55">
            Últimos {items.length || 6} meses de reservas activas
          </p>
        </div>
        <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold text-ink/60">
          Total {formatMoney(total)}
        </span>
      </div>

      {items.length ? (
        <div className="relative mt-6 h-64">
          <canvas ref={canvasRef} role="img" aria-label="Gráfico de ganancias por mes" />
        </div>
      ) : (
        <p className="mt-6 text-sm text-ink/55">
          Todavía no hay reservas para calcular ganancias por mes.
        </p>
      )}
    </div>
  );
}
