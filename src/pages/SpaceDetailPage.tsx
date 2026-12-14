import { ArrowLeft, Check, MapPin } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useCoworkData } from "../store/CoworkDataContext";
import { ReservationFacts, formatMoney } from "../components/ui";
export function SpaceDetailPage() {
  const { id } = useParams();
  const { getSpace } = useCoworkData();
  const space = getSpace(id ? Number(id) : undefined);

  if (!space || !space.available)
    return (
      <section className="p-20 text-center">
        Espacio no encontrado.{" "}
        <Link className="text-forest underline" to="/espacios">
          Ver espacios
        </Link>
      </section>
    );
  return (
    <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
      <Link
        to="/espacios"
        className="inline-flex items-center gap-2 text-sm font-bold text-ink/60"
      >
        <ArrowLeft size={17} /> Volver a espacios
      </Link>
      <div className="mt-7 grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
        <img
          src={space.image}
          alt={space.name}
          className="h-[420px] w-full rounded-[2rem] object-cover"
        />
        <div className="py-2">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-clay">
            {space.type}
          </p>
          <h1 className="mt-3 font-display text-5xl">{space.name}</h1>
          <p className="mt-5 text-lg leading-8 text-ink/65">
            {space.description}
          </p>
          <div className="mt-7">
            <ReservationFacts space={space} />
          </div>
          <div className="mt-7 border-y border-ink/10 py-6">
            <p className="font-bold">Este espacio incluye</p>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-ink/65">
              {space.features.map((a) => (
                <li key={a} className="flex gap-2">
                  <Check size={17} className="shrink-0 text-forest" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-7 flex items-center justify-between">
            <p className="font-display text-3xl">
              {formatMoney(space.price)}
              <span className="font-sans text-sm text-ink/50">
                {" "}
                / {space.priceUnit}
              </span>
            </p>
            <Link
              to={`/reservar/${space.id}`}
              className="rounded-full bg-forest px-6 py-3.5 font-bold text-white"
            >
              Reservar
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-14 rounded-2xl bg-moss p-6 text-sm text-ink/70">
        <MapPin className="mb-2 text-clay" size={20} />
        <b className="text-ink">En el corazón de Sopocachi</b>
        <p className="mt-1">
          Av. 6 de Agosto, a pasos de todo lo que necesitas.
        </p>
      </div>
    </section>
  );
}
