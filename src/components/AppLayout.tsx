import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import logo from "../assets/cowork-sopocachi-logo.webp";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";

const navItems = [
  { to: "/", label: "Inicio" },
  { to: "/espacios", label: "Espacios" },
  { to: "/nosotros", label: "Nosotros" },
];

const footerLinks = [
  { to: "/", label: "Inicio" },
  { to: "/espacios", label: "Espacios" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/consultar-reserva", label: "Consultar reserva" },
];

export function AppLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-ink/5 bg-sand/90 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link to="/" className="flex items-center">
            <img src={logo} alt="Cowork Sopocachi" className="h-14 w-auto" />
          </Link>
          <div className="hidden items-center gap-6 md:flex">
            <nav className="flex items-center gap-8">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-sm font-semibold ${isActive ? "text-forest" : "text-ink/65"}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <Link
              to="/consultar-reserva"
              className="inline-flex items-center justify-center rounded-full bg-forest px-4 py-2 text-sm font-bold text-white"
            >
              Consultar reserva
            </Link>
          </div>
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Abrir menú"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {isMenuOpen && (
          <div className="border-t border-ink/5 bg-sand px-5 py-5 md:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className="block py-3 font-semibold"
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3">
              <Link
                to="/consultar-reserva"
                onClick={closeMenu}
                className="inline-flex items-center justify-center rounded-full bg-forest px-4 py-2 text-sm font-bold text-white"
              >
                Consultar reserva
              </Link>
            </div>
          </div>
        )}
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="bg-ink px-5 py-14 text-white/65 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <p className="font-display text-2xl text-white">
                cowork<span className="text-clay">.</span>
              </p>
              <p className="mt-3 max-w-sm text-sm leading-6">
                Espacios de trabajo, salas de reuniones y capacitación en el
                corazón de Sopocachi, La Paz.
              </p>
              <a
                href="https://bit.ly/CoWork-Sopocachi"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1ebe5b]"
              >
                <WhatsAppIcon />
                Escríbenos por WhatsApp
              </a>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[.2em] text-white/40">
                EXPLORA
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                {footerLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[.2em] text-white/40">
                CONTACTO
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex gap-2">
                  <MapPin className="mt-0.5 shrink-0 text-clay" size={16} />
                  Gregorio Reynolds c. 665, Sopocachi, La Paz – Bolivia
                </li>
                <li>
                  <a
                    href="tel:+59122416785"
                    className="flex gap-2 transition-colors hover:text-white"
                  >
                    <Phone className="mt-0.5 shrink-0 text-clay" size={16} />
                    (+591) 2 2416785
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@coworksopocachi.com"
                    className="flex gap-2 transition-colors hover:text-white"
                  >
                    <Mail className="mt-0.5 shrink-0 text-clay" size={16} />
                    info@coworksopocachi.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Cowork Sopocachi. Todos los derechos
              reservados.
            </p>
            <p>Hecho en La Paz · Bolivia</p>
          </div>
        </div>
      </footer>
    </>
  );
}
