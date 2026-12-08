import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { ButtonLink, PageHeader } from "../components/ui";
import { ServicesSection } from "../components/sections/ServicesSection";
import { WhatsAppIcon } from "../components/icons/WhatsAppIcon";
import OficinaPrivada from "../assets/oficina-privada.webp";

const contactos = [
    {
        icon: MapPin,
        label: "Dirección",
        value: "Gregorio Reynolds c. 665, Sopocachi, La Paz – Bolivia",
        href: "https://maps.google.com/?q=Cowork+Sopocachi+La+Paz",
    },
    {
        icon: Phone,
        label: "Teléfonos",
        value: "(+591) 2 2416785 · (+591) 62532538",
        href: "tel:+59122416785",
    },
    {
        icon: Mail,
        label: "Correo",
        value: "info@coworksopocachi.com",
        href: "mailto:info@coworksopocachi.com",
    },
];

const capacitacion = [
    "Hasta 20 personas en sala.",
    "Escritorios y sillas unipersonales.",
    "Data show, pizarra grande y atril.",
    "Internet wifi y cableado de alta velocidad.",
    "Servicio de cafetería para los asistentes.",
];

export function AboutPage() {
    return (
        <>
            <section className="mx-auto max-w-7xl px-5 pb-4 pt-14 lg:px-8">
                <PageHeader
                    eyebrow="SOBRE NOSOTROS"
                    title="Cowork Sopocachi"
                />
            </section>

            <section className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-2 lg:items-center lg:px-8">
                <img
                    src={OficinaPrivada}
                    alt="Oficina privada en Cowork Sopocachi"
                    className="h-80 w-full rounded-[2rem] object-cover lg:h-[440px]"
                />
                <div>
                    <h2 className="font-display text-3xl leading-tight">
                        Más que un lugar para trabajar.
                    </h2>
                    <p className="mt-4 leading-7 text-ink/65">
                        Ambientes ejecutivos para el desarrollo de actividades
                        empresariales en la ciudad de La Paz. Un lugar para trabajar
                        bien, en el corazón de Sopocachi.
                    </p>
                    <p className="mt-3 leading-7 text-ink/65">
                        Cowork Sopocachi ofrece salas de capacitación, sala de reuniones,
                        oficinas privadas y compartidas en la zona de Sopocachi de La Paz.
                        Estamos a media cuadra de la Plaza de España y muy cerca del
                        Teleférico Amarillo.
                    </p>
                    <ul className="mt-7 space-y-4">
                        {contactos.map(({ icon: Icon, label, value, href }) => (
                            <li key={label} className="flex gap-3">
                                <Icon className="mt-0.5 shrink-0 text-clay" size={20} />
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[.15em] text-ink/45">
                                        {label}
                                    </p>
                                    <a
                                        href={href}
                                        target={href.startsWith("http") ? "_blank" : undefined}
                                        rel="noreferrer"
                                        className="text-sm font-semibold text-ink/75 hover:text-forest"
                                    >
                                        {value}
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <ServicesSection />

            <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-2 lg:items-center lg:px-8">
                <div>
                    <p className="text-xs font-bold tracking-[.2em] text-clay">
                        SALA DE CAPACITACIÓN
                    </p>
                    <h2 className="mt-3 font-display text-4xl leading-tight">
                        Un espacio listo para enseñar y aprender.
                    </h2>
                    <ul className="mt-6 space-y-3">
                        {capacitacion.map((item) => (
                            <li key={item} className="flex gap-3 text-ink/70">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-clay" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="rounded-[2rem] bg-ink p-8 text-white">
                    <p className="flex items-center gap-2 text-sm font-bold text-white/75">
                        <MapPin size={17} /> Gregorio Reynolds · Sopocachi
                    </p>
                    <h2 className="mt-3 font-display text-3xl leading-tight">
                        ¿Quieres conocer el espacio?
                    </h2>
                    <p className="mt-3 text-white/75">
                        Escríbenos y coordinamos una visita o una cotización para tu
                        próxima actividad.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <ButtonLink to="/espacios" variant="secondary">
                            Ver espacios <ArrowRight size={18} />
                        </ButtonLink>
                        <a
                            href="https://bit.ly/CoWork-Sopocachi"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1ebe5b]"
                        >
                            <WhatsAppIcon />
                            Escribir por WhatsApp
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
