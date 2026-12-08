import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SalaCapacitacion from "../../assets/sala-capacitacion.webp";
import SalaCapacitacion2 from "../../assets/sala-capacitacion-2.webp";
import OficinaPrivada from "../../assets/oficina-privada.webp";

const slides = [
    { src: SalaCapacitacion, alt: "Sala de capacitación" },
    { src: SalaCapacitacion2, alt: "Personas trabajando en Cowork Sopocachi" },
    { src: OficinaPrivada, alt: "Oficina privada" },
];

export function HeroSlider() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const goTo = (index: number) =>
        setCurrent((index + slides.length) % slides.length);

    return (
        <section className="relative flex min-h-[560px] items-center overflow-hidden px-5 py-24 lg:min-h-[640px] lg:px-8">
            {slides.map((slide, index) => (
                <img
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                        index === current ? "opacity-100" : "opacity-0"
                    }`}
                />
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/60 to-ink/20" />
            <div className="relative mx-auto w-full max-w-7xl">
                <p className="mb-5 flex items-center gap-2 text-sm font-bold text-white/80">
                    <span className="h-2 w-2 rounded-full bg-clay" /> COWORKING ·
                    SOPOCACHI, LA PAZ
                </p>
                <h1 className="max-w-xl font-display text-5xl leading-[.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
                    Haz espacio para{" "}
                    <em className="font-normal text-[#e8b830]">lo que importa.</em>
                </h1>
                <p className="mt-7 max-w-md text-lg leading-8 text-white/75">
                    Más que un lugar para trabajar. Una comunidad para imaginar,
                    compartir y hacer que las cosas sucedan.
                </p>
                <Link
                    to="/espacios"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-forest"
                >
                    Encuentra tu espacio <ArrowRight size={18} />
                </Link>
            </div>
            <button
                type="button"
                onClick={() => goTo(current - 1)}
                aria-label="Imagen anterior"
                className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/20 p-2.5 text-white backdrop-blur transition hover:bg-white/30 md:block"
            >
                <ChevronLeft size={22} />
            </button>
            <button
                type="button"
                onClick={() => goTo(current + 1)}
                aria-label="Imagen siguiente"
                className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/20 p-2.5 text-white backdrop-blur transition hover:bg-white/30 md:block"
            >
                <ChevronRight size={22} />
            </button>
        </section>
    );
}
