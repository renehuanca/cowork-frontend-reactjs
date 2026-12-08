import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Space } from "../../types";
import { formatMoney } from "../../utils/formatters";

interface SpaceCardProps {
  space: Space;
}

export function SpaceCard({ space }: SpaceCardProps) {
  return (
    <article className="group overflow-hidden rounded-[1.5rem] bg-white shadow-sm ring-1 ring-black/5 transition">
      <div className="h-56 overflow-hidden">
        <img
          src={space.image}
          alt={space.name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-6">
        <p className="mb-2 text-xs font-bold uppercase tracking-[.15em] text-clay">
          {space.type}
        </p>
        <h3 className="font-display text-2xl">{space.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/65">
          {space.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4">
          <span className="font-bold">
            {formatMoney(space.price)}{" "}
            <small className="font-normal text-ink/50">
              / {space.priceUnit}
            </small>
          </span>
          <Link
            to={`/espacios/${space.id}`}
            className="inline-flex items-center gap-1 text-sm font-bold text-forest"
          >
            Ver espacio <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
