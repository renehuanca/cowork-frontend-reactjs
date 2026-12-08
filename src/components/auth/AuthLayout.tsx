import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/cowork-sopocachi-logo.webp";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <section className="min-h-[calc(100vh-9rem)] px-5 py-12 lg:px-8">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-ink/5 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="hidden bg-ink p-10 text-white lg:flex lg:flex-col">
          <Link
            to="/"
            className="inline-flex w-fit rounded-2xl bg-white px-4 py-3"
          >
            <img
              src={logo}
              alt="Cowork Sopocachi"
              className="h-12 w-auto"
            />
          </Link>
          <div className="my-auto">
            <p className="text-sm font-bold tracking-[.18em] text-forest">
              SOPOCACHI - LA PAZ
            </p>
            <h2 className="mt-5 font-display text-5xl leading-tight">
              Un espacio para hacer que las ideas sucedan.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-6 text-white/60">
              Trabaja, conecta y crea junto a una comunidad que se mueve
              contigo.
            </p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold text-white/60"
          >
            <ArrowLeft size={16} />
            Volver al inicio
          </Link>
        </aside>
        <div className="p-7 sm:p-10 lg:p-12">
          <Link to="/" className="mb-8 inline-flex lg:hidden">
            <img
              src={logo}
              alt="Cowork Sopocachi"
              className="h-12 w-auto"
            />
          </Link>
          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-ink/55 lg:hidden"
          >
            <ArrowLeft size={16} />
            Volver al inicio
          </Link>
          <p className="text-xs font-bold tracking-[.18em] text-clay">
            COWORK SOPOCACHI
          </p>
          <h1 className="mt-3 font-display text-4xl">{title}</h1>
          <p className="mt-3 text-ink/60">{subtitle}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
