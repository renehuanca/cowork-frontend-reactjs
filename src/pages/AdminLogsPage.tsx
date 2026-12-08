import { RefreshCw, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { coworkApi } from "../api/coworkApi";
import type { AccessLog } from "../api/coworkApi";

const eventStyles: Record<AccessLog["event"], string> = {
  INGRESO: "bg-emerald-50 text-emerald-700",
  SALIDA: "bg-ink/5 text-ink/60",
  FALLIDO: "bg-rose-50 text-rose-700",
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString("es-BO", {
    dateStyle: "short",
    timeStyle: "medium",
  });

export function AdminLogsPage() {
  const [logs, setLogs] = useState<AccessLog[]>([]);
  const [filter, setFilter] = useState<"TODOS" | AccessLog["event"]>("TODOS");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      setLogs(await coworkApi.getAccessLogs());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudieron cargar los registros.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const visible =
    filter === "TODOS" ? logs : logs.filter((log) => log.event === filter);
  const count = (event: AccessLog["event"]) =>
    logs.filter((log) => log.event === event).length;

  return (
    <section className="p-5 sm:p-8 lg:p-10">
      <p className="text-xs font-bold tracking-[.18em] text-clay">SEGURIDAD</p>
      <h1 className="mt-2 font-display text-4xl">Registros de acceso</h1>
      <p className="mt-2 text-ink/60">
        Historial de ingresos, salidas e intentos fallidos al panel. Se muestran
        los últimos 100 registros.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-ink/60">Ingresos</p>
          <b className="mt-3 block font-display text-3xl">
            {count("INGRESO")}
          </b>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-ink/60">Salidas</p>
          <b className="mt-3 block font-display text-3xl">{count("SALIDA")}</b>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-ink/60">Intentos fallidos</p>
          <b className="mt-3 block font-display text-3xl">{count("FALLIDO")}</b>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <label className="text-sm font-bold">
          Filtrar por evento
          <select
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value as "TODOS" | AccessLog["event"])
            }
            className="ml-3 rounded-xl border border-ink/15 bg-white px-3 py-2 font-normal outline-none"
          >
            <option value="TODOS">Todos</option>
            <option value="INGRESO">Ingresos</option>
            <option value="SALIDA">Salidas</option>
            <option value="FALLIDO">Fallidos</option>
          </select>
        </label>
        <button
          type="button"
          onClick={() => void load()}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Actualizar
        </button>
      </div>

      {error && (
        <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </p>
      )}

      <div className="mt-5 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="border-b border-ink/5 text-xs uppercase tracking-wider text-ink/45">
            <tr>
              <th className="p-5">Fecha</th>
              <th>Evento</th>
              <th>Correo</th>
              <th>IP</th>
              <th className="pr-5">Navegador</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((log) => (
              <tr key={log.id} className="border-b border-ink/5 last:border-0">
                <td className="whitespace-nowrap p-5 text-ink/70">
                  {formatDate(log.createdAt)}
                </td>
                <td>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${eventStyles[log.event]}`}
                  >
                    <ShieldCheck size={12} />
                    {log.event}
                  </span>
                </td>
                <td>
                  <b className="block">{log.email}</b>
                  {!log.userId && (
                    <small className="text-ink/45">Usuario no registrado</small>
                  )}
                </td>
                <td className="text-ink/70">{log.ip}</td>
                <td
                  className="max-w-[280px] truncate pr-5 text-ink/55"
                  title={log.userAgent}
                >
                  {log.userAgent}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!loading && !error && visible.length === 0 && (
          <p className="px-5 py-8 text-center text-sm text-ink/55">
            No hay registros para este filtro.
          </p>
        )}
        {loading && (
          <p className="px-5 py-8 text-center text-sm text-ink/55">
            Cargando registros...
          </p>
        )}
      </div>
    </section>
  );
}
