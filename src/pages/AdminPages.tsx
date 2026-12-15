import {
  Building2,
  CalendarCheck,
  Clock3,
  Eye,
  Pencil,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useCoworkData } from "../store/CoworkDataContext";
import type { Client, ReservationStatus, Space } from "../types";
import { Button, formatMoney, StatusBadge } from "../components/ui";
import { ReservationManagement } from "../components/reservations/ReservationManagement";
import { createPdfPreview } from "../utils/downloadPdfReport";
import type { PdfReportData } from "../utils/downloadPdfReport";
import { PdfViewerModal } from "../components/reports/PdfViewerModal";
import type { PdfPreviewState } from "../components/reports/PdfViewerModal";
import { getMonthlyRevenue, getRevenueBySpace } from "../utils/revenue";
import { RevenueByMonthCard } from "../components/reports/RevenueByMonthCard";
import { ClientFormModal } from "../components/clients/ClientFormModal";
import { SpaceFormModal } from "../components/spaces/SpaceFormModal";
import { getSession } from "../utils/session";
const Page = ({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section className="p-5 sm:p-8 lg:p-10">
    <p className="text-xs font-bold tracking-[.18em] text-clay">{eyebrow}</p>
    <h1 className="mt-2 font-display text-4xl">{title}</h1>
    {children}
  </section>
);
const Stat = ({
  label,
  value,
  icon: Icon,
  detail,
}: {
  label: string;
  value: string;
  icon: typeof Users;
  detail: string;
}) => (
  <div className="rounded-2xl bg-white p-5 shadow-sm">
    <div className="flex items-start justify-between">
      <span className="text-sm text-ink/60">{label}</span>
      <Icon size={20} className="text-clay" />
    </div>
    <b className="mt-5 block font-display text-3xl">{value}</b>
    <small className="mt-1 block text-xs text-emerald-700">{detail}</small>
  </div>
);
function ReservationsTable({ editable = false }: { editable?: boolean }) {
  const { reservations, getClient, getSpace, saveReservation } = useCoworkData();
  const update = async (id: number, status: ReservationStatus) => {
    const reservation = reservations.find((item) => item.id === id);
    if (reservation) await saveReservation({ ...reservation, status });
  };
  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead className="border-b border-ink/5 text-xs uppercase tracking-wider text-ink/45">
          <tr>
            <th className="p-5">Cliente</th>
            <th>Espacio</th>
            <th>Fecha</th>
            <th>Importe</th>
            <th>Estado</th>
            {editable && <th className="pr-5">Acción</th>}
          </tr>
        </thead>
        <tbody>
          {reservations.map((r) => {
            const client = getClient(r.clientId);
            const s = getSpace(r.spaceId);
            if (!client || !s) return null;
            return (
              <tr key={r.id} className="border-b border-ink/5 last:border-0">
                <td className="p-5">
                  <b className="block">{client.name}</b>
                </td>
                <td>{s.name}</td>
                <td>
                  {r.date}
                  <small className="block text-ink/50">
                    {r.startTime}–{r.endTime}
                  </small>
                </td>
                <td className="font-bold">{formatMoney(r.total)}</td>
                <td>
                  <StatusBadge status={r.status} />
                </td>
                {editable && (
                  <td className="pr-5">
                    <select
                      aria-label="Cambiar estado"
                      value={r.status}
                      onChange={(e) =>
                        update(r.id, e.target.value as ReservationStatus)
                      }
                      className="rounded-lg border border-ink/15 bg-sand px-2 py-1 text-xs font-bold outline-none"
                    >
                      <option>Pendiente</option>
                      <option>Confirmada</option>
                      <option>Cancelada</option>
                    </select>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
export function AdminDashboardPage() {
  const { reservations, clients, spaces, loading, error } = useCoworkData();
  const session = getSession();
  const pending = reservations.filter((r) => r.status === "Pendiente").length;
  const confirmed = reservations.filter(
    (r) => r.status === "Confirmada",
  ).length;
  const activeSpaces = spaces.filter((space) => space.available).length;
  const monthlyRevenue = useMemo(
    () => getMonthlyRevenue(reservations),
    [reservations],
  );
  return (
    <Page eyebrow="PANEL DE CONTROL" title={`Buenos días, ${session?.name ?? "Usuario"}.`}>
      {error && <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
      {loading && <p className="mt-4 text-sm text-ink/60">Cargando datos...</p>}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Reservas totales"
          value={String(reservations.length)}
          icon={CalendarCheck}
          detail={`${confirmed} confirmadas`}
        />
        <Stat
          label="Por confirmar"
          value={String(pending)}
          icon={Clock3}
          detail="Requieren atención"
        />
        <Stat
          label="Espacios activos"
          value={String(activeSpaces)}
          icon={Building2}
          detail={`${spaces.length} registrados`}
        />
        <Stat
          label="Clientes registrados"
          value={String(clients.length)}
          icon={Users}
          detail="En la comunidad"
        />
      </div>
      <div className="mt-9">
        <RevenueByMonthCard items={monthlyRevenue} />
      </div>
      <div className="mt-9">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-2xl">Reservas recientes</h2>
          <a href="/admin/reservas" className="text-sm font-bold text-forest">
            Ver todas
          </a>
        </div>
        <ReservationsTable />
      </div>
    </Page>
  );
}
export function AdminReservationsPage() {
  return (
    <Page eyebrow="GESTIÓN" title="Reservas">
      <p className="mt-2 text-ink/60">
        Actualiza el estado de cada solicitud desde este panel.
      </p>
      <div className="mt-8">
        <ReservationManagement />
      </div>
    </Page>
  );
}
export function AdminSpacesPage() {
  const { spaces, addSpace, updateSpace, deleteSpace, loading, error } =
    useCoworkData();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Space | null>(null);
  const [actionError, setActionError] = useState("");

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (space: Space) => {
    setEditing(space);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const remove = async (space: Space) => {
    if (!window.confirm(`¿Eliminar el espacio "${space.name}"?`)) return;
    try {
      setActionError("");
      await deleteSpace(space.id);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "No se pudo eliminar el espacio.",
      );
    }
  };

  return (
    <Page eyebrow="GESTIÓN" title="Espacios">
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-ink/60">Administra los espacios disponibles.</p>
        <Button onClick={openCreate}>
          <Plus size={16} /> Nuevo espacio
        </Button>
      </div>
      {(error || actionError) && (
        <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {actionError || error}
        </p>
      )}
      {loading && <p className="mt-4 text-sm text-ink/60">Cargando...</p>}
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {spaces.map((s) => (
          <article
            className="overflow-hidden rounded-2xl bg-white shadow-sm"
            key={s.id}
          >
            <img src={s.image} alt="" className="h-40 w-full object-cover" />
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-clay">
                    {s.type}
                  </p>
                  <h2 className="font-display text-2xl">{s.name}</h2>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(s)}
                    aria-label={`Editar ${s.name}`}
                    className="rounded-lg p-2 text-ink/50 transition-colors hover:bg-sand hover:text-forest"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => void remove(s)}
                    aria-label={`Eliminar ${s.name}`}
                    className="rounded-lg p-2 text-ink/50 transition-colors hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-ink/5 pt-4">
                <span
                  className={`text-xs font-bold ${s.available ? "text-emerald-700" : "text-amber-700"}`}
                >
                  {s.available ? "Disponible" : "Oculto"}
                </span>
                <b>
                  {formatMoney(s.price)} / {s.priceUnit}
                </b>
              </div>
            </div>
          </article>
        ))}
      </div>
      {formOpen && (
        <SpaceFormModal
          space={editing ?? undefined}
          onClose={closeForm}
          onSave={(data) =>
            editing ? updateSpace(editing.id, data) : addSpace(data)
          }
        />
      )}
    </Page>
  );
}
export function AdminClientsPage() {
  const { clients, reservations, addClient, updateClient, deleteClient, loading, error } =
    useCoworkData();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Client | null>(null);
  const [actionError, setActionError] = useState("");

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (client: Client) => {
    setEditing(client);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const remove = async (client: Client) => {
    if (!window.confirm(`¿Eliminar el cliente "${client.name}"?`)) return;
    try {
      setActionError("");
      await deleteClient(client.id);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "No se pudo eliminar el cliente.",
      );
    }
  };

  return (
    <Page eyebrow="COMUNIDAD" title="Clientes">
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-ink/60">Registra y consulta a tu comunidad.</p>
        <Button onClick={openCreate}>
          <Plus size={16} /> Nuevo cliente
        </Button>
      </div>
      {(error || actionError) && (
        <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {actionError || error}
        </p>
      )}
      {loading && <p className="mt-4 text-sm text-ink/60">Cargando...</p>}
      <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead className="border-b border-ink/5 text-xs uppercase tracking-wider text-ink/45">
            <tr>
              <th className="p-5">Cliente</th>
              <th>Empresa</th>
              <th>Contacto</th>
              <th>Reservas</th>
              <th className="pr-5">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr
                className="border-b border-ink/5 last:border-0"
                key={client.id}
              >
                <td className="p-5">
                  <span className="mr-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-moss text-xs font-bold text-forest">
                    {client.avatar}
                  </span>
                  <b>{client.name}</b>
                </td>
                <td>{client.company}</td>
                <td>
                  {client.email}
                  <small className="block text-ink/50">{client.phone}</small>
                </td>
                <td>
                  {reservations.filter((r) => r.clientId === client.id).length}
                </td>
                <td className="pr-5">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(client)}
                      aria-label={`Editar ${client.name}`}
                      className="rounded-lg p-2 text-ink/50 transition-colors hover:bg-sand hover:text-forest"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => void remove(client)}
                      aria-label={`Eliminar ${client.name}`}
                      className="rounded-lg p-2 text-ink/50 transition-colors hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {formOpen && (
        <ClientFormModal
          client={editing ?? undefined}
          existingEmails={clients.map((client) => client.email.toLowerCase())}
          onClose={closeForm}
          onSave={(data) =>
            editing ? updateClient(editing.id, data) : addClient(data)
          }
        />
      )}
    </Page>
  );
}
function ReportCard({
  title,
  description,
  onView,
  children,
}: {
  title: string;
  description: string;
  onView: () => void;
  children?: React.ReactNode;
}) {
  return (
    <article className="flex w-full flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      <div className="lg:max-w-lg">
        <h3 className="font-display text-xl">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-ink/60">{description}</p>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        {children}
        <button
          type="button"
          onClick={onView}
          className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-bold text-white transition-opacity hover:opacity-90"
        >
          <Eye size={16} /> Ver PDF
        </button>
      </div>
    </article>
  );
}

function ReportDateRange({
  from,
  to,
  count,
  error,
  onFrom,
  onTo,
  onClear,
}: {
  from: string;
  to: string;
  count: number;
  error: string;
  onFrom: (value: string) => void;
  onTo: (value: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <label className="text-sm font-bold">
        Desde
        <input
          type="date"
          value={from}
          onChange={(e) => onFrom(e.target.value)}
          className="mt-1 block rounded-xl border border-ink/15 bg-sand px-3 py-2 font-normal outline-none"
        />
      </label>
      <label className="text-sm font-bold">
        Hasta
        <input
          type="date"
          value={to}
          onChange={(e) => onTo(e.target.value)}
          className="mt-1 block rounded-xl border border-ink/15 bg-sand px-3 py-2 font-normal outline-none"
        />
      </label>
      <span className="text-sm text-ink/60">{count} reservas en el rango</span>
      {(from || to) && (
        <button
          type="button"
          onClick={onClear}
          className="text-sm font-bold text-ink/50 underline"
        >
          Limpiar
        </button>
      )}
      {error && <p className="w-full text-sm text-rose-700">{error}</p>}
    </div>
  );
}

export function AdminReportsPage() {
  const { spaces, clients, reservations, getClient, getSpace } = useCoworkData();
  const [resFrom, setResFrom] = useState("");
  const [resTo, setResTo] = useState("");
  const [resError, setResError] = useState("");
  const [revFrom, setRevFrom] = useState("");
  const [revTo, setRevTo] = useState("");
  const [revError, setRevError] = useState("");
  const [pdfPreview, setPdfPreview] = useState<PdfPreviewState | null>(null);

  const openPreview = (data: PdfReportData) => {
    const { url, filename } = createPdfPreview(data);
    setPdfPreview((current) => {
      if (current) URL.revokeObjectURL(current.url);
      return { url, filename };
    });
  };

  const closePreview = () => {
    setPdfPreview((current) => {
      if (current) URL.revokeObjectURL(current.url);
      return null;
    });
  };

  const filterByRange = (from: string, to: string) =>
    reservations.filter(
      (r) => (!from || r.date >= from) && (!to || r.date <= to),
    );

  const reservationsInResRange = filterByRange(resFrom, resTo);
  const reservationsInRevRange = filterByRange(revFrom, revTo);
  const allRevenue = getRevenueBySpace(spaces, reservations);
  const totalRevenue = allRevenue.reduce((sum, item) => sum + item.revenue, 0);
  const rangeLabel = (from: string, to: string) =>
    from || to ? `${from || "inicio"} a ${to || "hoy"}` : "Todas las fechas";

  const rangeIsValid = (from: string, to: string) =>
    !(from && to && from > to);

  const countByStatus = (
    list: { status: ReservationStatus }[],
    status: ReservationStatus,
  ) => list.filter((r) => r.status === status).length;

  const fileFor = (name: string, from: string, to: string) =>
    from || to
      ? `${name}-${from || "inicio"}-${to || "hoy"}.pdf`
      : `${name}-todas-las-fechas.pdf`;

  const previewGeneral = () => {
    openPreview({
      title: "Reporte general Cowork Sopocachi",
      subtitle: "Todas las fechas",
      summary: [
        `Ingresos: Bs ${totalRevenue}`,
        `Confirmadas: ${countByStatus(reservations, "Confirmada")} | Pendientes: ${countByStatus(reservations, "Pendiente")} | Canceladas: ${countByStatus(reservations, "Cancelada")}`,
      ],
      tables: [
        {
          head: [
            "Espacio",
            "Reservas activas",
            "Ingresos (Bs)",
            "Ticket promedio (Bs)",
          ],
          body: allRevenue.map((item) => [
            item.space.name,
            item.reservations,
            item.revenue,
            item.averageTicket,
          ]),
        },
        {
          head: [
            "Cliente",
            "Espacio",
            "Fecha",
            "Horario",
            "Estado",
            "Total (Bs)",
          ],
          body: reservations.map((r) => [
            getClient(r.clientId)?.name ?? "Cliente eliminado",
            getSpace(r.spaceId)?.name ?? "Espacio eliminado",
            r.date,
            `${r.startTime}–${r.endTime}`,
            r.status,
            r.total,
          ]),
        },
      ],
      filename: "reporte-general.pdf",
    });
  };

  const previewReservations = () => {
    if (!rangeIsValid(resFrom, resTo)) {
      setResError('La fecha "Desde" no puede ser posterior a "Hasta".');
      return;
    }
    setResError("");
    openPreview({
      title: "Reporte de reservas",
      subtitle: `Periodo: ${rangeLabel(resFrom, resTo)}`,
      summary: [
        `Reservas: ${reservationsInResRange.length}`,
        `Confirmadas: ${countByStatus(reservationsInResRange, "Confirmada")} | Pendientes: ${countByStatus(reservationsInResRange, "Pendiente")} | Canceladas: ${countByStatus(reservationsInResRange, "Cancelada")}`,
      ],
      tables: [
        {
          head: [
            "Cliente",
            "Espacio",
            "Fecha",
            "Horario",
            "Estado",
            "Total (Bs)",
          ],
          body: reservationsInResRange.map((r) => [
            getClient(r.clientId)?.name ?? "Cliente eliminado",
            getSpace(r.spaceId)?.name ?? "Espacio eliminado",
            r.date,
            `${r.startTime}–${r.endTime}`,
            r.status,
            r.total,
          ]),
        },
      ],
      filename: fileFor("reporte-reservas", resFrom, resTo),
    });
  };

  const previewRevenue = () => {
    if (!rangeIsValid(revFrom, revTo)) {
      setRevError('La fecha "Desde" no puede ser posterior a "Hasta".');
      return;
    }
    setRevError("");
    const revenueInRange = getRevenueBySpace(spaces, reservationsInRevRange);
    const totalInRange = revenueInRange.reduce(
      (sum, item) => sum + item.revenue,
      0,
    );
    openPreview({
      title: "Ingresos por espacio",
      subtitle: `Periodo: ${rangeLabel(revFrom, revTo)}`,
      summary: [`Ingresos totales: Bs ${totalInRange}`],
      tables: [
        {
          head: [
            "Espacio",
            "Reservas activas",
            "Ingresos (Bs)",
            "Ticket promedio (Bs)",
          ],
          body: revenueInRange.map((item) => [
            item.space.name,
            item.reservations,
            item.revenue,
            item.averageTicket,
          ]),
        },
      ],
      filename: fileFor("reporte-ingresos", revFrom, revTo),
    });
  };

  const previewClients = () => {
    openPreview({
      title: "Reporte de clientes",
      subtitle: "Todos los clientes registrados",
      summary: [`Clientes: ${clients.length}`],
      tables: [
        {
          head: ["Cliente", "Empresa", "Correo", "Teléfono", "Reservas"],
          body: clients.map((client) => [
            client.name,
            client.company ?? "",
            client.email,
            client.phone,
            reservations.filter((r) => r.clientId === client.id).length,
          ]),
        },
      ],
      filename: "reporte-clientes.pdf",
    });
  };
  return (
    <Page eyebrow="ANÁLISIS" title="Reportes">
      <p className="mt-2 text-ink/60">
        Genera una vista previa del PDF y descárgalo cuando lo necesites.
      </p>
      <div className="mt-9">
        <h2 className="font-display text-2xl">Reportes disponibles</h2>
        <div className="mt-4 flex flex-col gap-4">
          <ReportCard
            title="Reporte general (PDF)"
            description="Todas las fechas. Ingresos, estados y detalle de todas las reservas."
            onView={previewGeneral}
          />
          <ReportCard
            title="Reservas (PDF)"
            description="Con cliente, espacio, horario y estado. Puedes elegir un rango de fechas o dejarlo vacío para incluir todas."
            onView={previewReservations}
          >
            <ReportDateRange
              from={resFrom}
              to={resTo}
              count={reservationsInResRange.length}
              error={resError}
              onFrom={setResFrom}
              onTo={setResTo}
              onClear={() => {
                setResFrom("");
                setResTo("");
                setResError("");
              }}
            />
          </ReportCard>
          <ReportCard
            title="Ingresos por espacio (PDF)"
            description="Ingresos, reservas y ticket promedio por espacio. Puedes elegir un rango de fechas o dejarlo vacío para incluir todas."
            onView={previewRevenue}
          >
            <ReportDateRange
              from={revFrom}
              to={revTo}
              count={reservationsInRevRange.length}
              error={revError}
              onFrom={setRevFrom}
              onTo={setRevTo}
              onClear={() => {
                setRevFrom("");
                setRevTo("");
                setRevError("");
              }}
            />
          </ReportCard>
          <ReportCard
            title="Clientes (PDF)"
            description="Todos los clientes registrados con su contacto y cantidad de reservas."
            onView={previewClients}
          />
        </div>
      </div>
      <PdfViewerModal preview={pdfPreview} onClose={closePreview} />
    </Page>
  );
}
