import { Search } from "lucide-react";
import { useState } from "react";
import { useCoworkData } from "../store/CoworkDataContext";
import { SpaceCard } from "../components/ui";
export function SpacesPage() {
  const { spaces } = useCoworkData();
  const [filter, setFilter] = useState("Todos");
  const [search, setSearch] = useState("");
  const types = [
    "Todos",
    "Escritorio flexible",
    "Escritorio fijo",
    "Sala de reuniones",
    "Sala privada",
  ];
  const filtered = spaces.filter(
    (s) =>
      s.available &&
      (filter === "Todos" || s.type === filter) &&
      s.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <p className="text-xs font-bold tracking-[.2em] text-clay">
        NUESTROS ESPACIOS
      </p>
      <h1 className="mt-3 font-display text-5xl">Un lugar para cada ritmo.</h1>
      <p className="mt-4 max-w-xl leading-7 text-ink/60">
        Desde una mañana de foco hasta una oficina para tu equipo. Encuentra el
        lugar que necesitas hoy.
      </p>
      <div className="mt-10 flex flex-col justify-between gap-4 border-y border-ink/10 py-4 lg:flex-row">
        <div className="flex gap-2 overflow-x-auto">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${filter === t ? "bg-forest text-white" : "bg-white text-ink/60"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 rounded-xl bg-white px-3">
          <Search size={17} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar espacio"
            className="w-full bg-transparent py-2 text-sm outline-none"
          />
        </label>
      </div>
      <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <SpaceCard key={s.id} space={s} />
        ))}
      </div>
      {!filtered.length && (
        <p className="py-16 text-center text-ink/50">
          No encontramos espacios con esa búsqueda.
        </p>
      )}
    </section>
  );
}
