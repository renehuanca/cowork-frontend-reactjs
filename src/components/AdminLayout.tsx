import {
  ArrowLeft,
  BarChart3,
  Building2,
  CalendarCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { coworkApi } from "../api/coworkApi";
import { clearAuthToken } from "../api/http";
import { clearSession, getSession, isAdmin } from "../utils/session";
import logo from "../assets/cowork-sopocachi-logo.webp";

const roleLabel = {
  ADMIN: "Administrador",
  RECEPTIONIST: "Recepcionista",
};

const links = [
  { to: "/admin", label: "Resumen", icon: LayoutDashboard, end: true },
  { to: "/admin/reservas", label: "Reservas", icon: CalendarCheck },
  { to: "/admin/espacios", label: "Espacios", icon: Building2 },
  { to: "/admin/clientes", label: "Clientes", icon: Users },
  { to: "/admin/reportes", label: "Reportes", icon: BarChart3 },
  { to: "/admin/usuarios", label: "Usuarios", icon: UserCog, adminOnly: true },
  { to: "/admin/accesos", label: "Accesos", icon: ShieldCheck, adminOnly: true },
];

export function AdminLayout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const session = getSession();
  const visibleLinks = links.filter((link) => !link.adminOnly || isAdmin(session));

  const logout = async () => {
    try {
      await coworkApi.logout();
    } catch {
      // si falla igual cerramos sesión local
    }
    clearAuthToken();
    clearSession();
    navigate("/login");
  };

  const menu = (
    <>
      {visibleLinks.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          end={end}
          key={to}
          to={to}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${isActive ? "bg-forest text-white" : "text-ink/65"}`
          }
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
    </>
  );

  const account = session ? (
    <div className="mb-4 rounded-xl bg-sand px-4 py-3">
      <p className="text-sm font-bold">{session.name}</p>
      <p className="text-xs text-ink/50">{roleLabel[session.role]}</p>
    </div>
  ) : null;

  return (
    <div className="min-h-screen bg-sand">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-white p-5 lg:flex">
        <NavLink to="/" className="mb-10 flex items-center gap-3 px-3">
          <img src={logo} alt="Cowork Sopocachi" className="h-12 w-auto" />
          <small className="font-sans text-xs font-normal text-ink/40">
            PANEL
          </small>
        </NavLink>
        <nav className="space-y-2">{menu}</nav>
        <div className="mt-auto space-y-1">
          {account}
          <NavLink
            to="/"
            className="flex items-center gap-3 px-4 py-3 text-sm text-ink/50"
          >
            <ArrowLeft size={17} /> Volver al sitio
          </NavLink>
          <button
            type="button"
            onClick={() => void logout()}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-ink/50 hover:bg-sand"
          >
            <LogOut size={17} /> Cerrar sesión
          </button>
        </div>
      </aside>
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-ink/5 bg-white px-5 text-ink lg:hidden">
        <span className="flex items-center gap-2">
          <img src={logo} alt="Cowork Sopocachi" className="h-10 w-auto" />
          <small className="font-sans text-xs text-ink/40">PANEL</small>
        </span>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      {open && (
        <aside className="fixed inset-x-0 top-16 z-30 bg-white p-5 lg:hidden">
          <nav className="space-y-2">{menu}</nav>
          <div className="mt-3 space-y-1 border-t border-ink/10 pt-3">
            {account}
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 text-sm text-ink/50"
            >
              <ArrowLeft size={17} /> Volver al sitio
            </NavLink>
            <button
              type="button"
              onClick={() => void logout()}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-ink/50 hover:bg-sand"
            >
              <LogOut size={17} /> Cerrar sesión
            </button>
          </div>
        </aside>
      )}
      <main className="min-h-screen lg:ml-64">
        <Outlet />
      </main>
    </div>
  );
}
