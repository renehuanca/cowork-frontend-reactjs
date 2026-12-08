import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SpaceCard } from "../ui";
import { useCoworkData } from "../../store/CoworkDataContext";

export function SpacesSection() {
    const { spaces } = useCoworkData();

    return (
        <section className="px-5 py-16 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <div className="flex items-end justify-between">
                    <div>
                        <p className="text-xs font-bold tracking-[.2em] text-clay">
                            ESPACIOS
                        </p>
                        <h2 className="mt-3 font-display text-4xl">
                            Elige cómo quieres trabajar.
                        </h2>
                    </div>
                    <Link
                        to="/espacios"
                        className="hidden items-center gap-2 font-bold text-forest sm:flex"
                    >
                        Ver todos <ArrowRight size={18} />
                    </Link>
                </div>
                <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {spaces
                        .filter((space) => space.available)
                        .slice(0, 3)
                        .map((space) => (
                            <SpaceCard key={space.id} space={space} />
                        ))}
                </div>
            </div>
        </section>
    );
}
