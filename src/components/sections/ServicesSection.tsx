import { Building2, Coffee, Presentation, Users, Video, Wifi } from "lucide-react";
import { Feature } from "../ui";

const servicios = [
    {
        icon: Building2,
        title: "Oficinas privadas y compartidas",
        text: "Ambientes ejecutivos listos para trabajar, ideales para equipos y profesionales independientes.",
    },
    {
        icon: Users,
        title: "Salas de reuniones",
        text: "Espacios cómodos para reuniones de trabajo, con equipos profesionales para videoconferencias.",
    },
    {
        icon: Presentation,
        title: "Salas de capacitación",
        text: "Hasta 20 personas, con escritorios y sillas unipersonales, data show, pizarra grande y atril.",
    },
    {
        icon: Wifi,
        title: "Internet de alta velocidad",
        text: "100 Mbps de bajada y 45 Mbps de subida, con conexión wifi y cableada.",
    },
    {
        icon: Coffee,
        title: "Cafetería autoservicio",
        text: "Café y servicio de cafetería libre para todos los asistentes durante la jornada.",
    },
    {
        icon: Video,
        title: "Videovigilancia",
        text: "Instalaciones monitoreadas para que trabajes con tranquilidad.",
    },
];

export function ServicesSection() {
    return (
        <section className="bg-moss px-5 py-16 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <p className="text-xs font-bold tracking-[.2em] text-forest">
                    SERVICIOS
                </p>
                <h2 className="mt-3 max-w-lg font-display text-4xl leading-tight">
                    Todo lo que necesitas para tu jornada.
                </h2>
                <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {servicios.map((servicio) => (
                        <Feature key={servicio.title} {...servicio} />
                    ))}
                </div>
            </div>
        </section>
    );
}
