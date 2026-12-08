import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export function CtaSection() {
    return (
        <section className="bg-moss px-5 py-16 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-[2rem] bg-ink p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
                <div>
                    <p className="flex items-center gap-2 text-sm font-bold text-white/60">
                        <MapPin size={17} /> Gregorio Reynolds · Sopocachi
                    </p>
                    <h2 className="mt-3 max-w-lg font-display text-4xl">
                        Tu próxima gran idea ya tiene dónde empezar.
                    </h2>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Link
                        to="/espacios"
                        className="rounded-full bg-forest px-6 py-3.5 text-center font-bold text-ink"
                    >
                        Reservar ahora
                    </Link>
                    <Link
                        to="/consultar-reserva"
                        className="rounded-full border border-white/30 px-6 py-3.5 text-center font-bold text-white"
                    >
                        Consultar reserva
                    </Link>
                </div>
            </div>
        </section>
    );
}
