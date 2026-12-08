import type { Client, Reservation, Space } from "../types";
import salaCapacitacion from "../assets/sala-capacitacion.webp";
import salaCapacitacion2 from "../assets/sala-capacitacion-2.webp";
import oficinaPrivada from "../assets/oficina-privada.webp";
import oficinaPrivada2 from "../assets/oficina-privada-2.webp";

export const spaces: Space[] = [
  {
    id: "flex",
    name: "Coworking Flexible",
    type: "Escritorio flexible",
    description:
      "Tu lugar para enfocarte, crear y conectar. Elige un escritorio disponible y hazlo tuyo por el día.",
    capacity: 1,
    price: 45,
    priceUnit: "día",
    image: salaCapacitacion,
    features: [
      "WiFi de alta velocidad",
      "Café y té ilimitados",
      "Cabinas para llamadas",
      "Acceso a comunidad",
    ],
    available: true,
  },
  {
    id: "fijo",
    name: "Escritorio Residente",
    type: "Escritorio fijo",
    description:
      "Un espacio personal para quienes hacen del cowork su segunda casa. Incluye cajonera y acceso 24/7.",
    capacity: 1,
    price: 850,
    priceUnit: "mes",
    image: salaCapacitacion2,
    features: [
      "Escritorio exclusivo",
      "Cajonera personal",
      "Acceso 24/7",
      "Domicilio fiscal",
    ],
    available: true,
  },
  {
    id: "reunion",
    name: "Sala Illimani",
    type: "Sala de reuniones",
    description:
      "Una sala luminosa y equipada para reuniones que necesitan buenas ideas y excelentes conexiones.",
    capacity: 8,
    price: 120,
    priceUnit: "hora",
    image: oficinaPrivada2,
    features: ["Pantalla 55”", "Pizarra", "Videollamadas", "Agua y café"],
    available: true,
  },
  {
    id: "privada",
    name: "Oficina Nido",
    type: "Sala privada",
    description:
      "Privacidad, calma y todo lo necesario para que tu equipo trabaje a su propio ritmo.",
    capacity: 4,
    price: 1800,
    priceUnit: "mes",
    image: oficinaPrivada,
    features: [
      "Para equipos de 2–4",
      "Acceso 24/7",
      "Mobiliario incluido",
      "Uso de salas",
    ],
    available: false,
  },
];

export const clients: Client[] = [
  {
    id: "c1",
    name: "Valeria Mendoza",
    email: "valeria@estudioandino.bo",
    phone: "789 455 20",
    company: "Estudio Andino",
    avatar: "VM",
  },
  {
    id: "c2",
    name: "Diego Arce",
    email: "diego.arce@mail.com",
    phone: "720 115 04",
    company: "Independiente",
    avatar: "DA",
  },
  {
    id: "c3",
    name: "Camila Flores",
    email: "camila@volta.bo",
    phone: "765 291 00",
    company: "Volta Studio",
    avatar: "CF",
  },
  {
    id: "c4",
    name: "Rodrigo Paredes",
    email: "rodrigo@nub.bo",
    phone: "706 234 18",
    company: "Nub",
    avatar: "RP",
  },
];

export const initialReservations: Reservation[] = [
  {
    id: "R-1042",
    clientId: "c1",
    spaceId: "reunion",
    date: "2026-09-24",
    startTime: "10:00",
    endTime: "12:00",
    guests: 5,
    total: 240,
    status: "Pendiente",
    createdAt: "2026-09-20",
  },
  {
    id: "R-1041",
    clientId: "c2",
    spaceId: "flex",
    date: "2026-09-23",
    startTime: "09:00",
    endTime: "18:00",
    guests: 1,
    total: 45,
    status: "Confirmada",
    createdAt: "2026-09-19",
  },
  {
    id: "R-1040",
    clientId: "c3",
    spaceId: "reunion",
    date: "2026-09-22",
    startTime: "15:00",
    endTime: "17:00",
    guests: 7,
    total: 240,
    status: "Confirmada",
    createdAt: "2026-09-18",
  },
  {
    id: "R-1039",
    clientId: "c1",
    spaceId: "fijo",
    date: "2026-09-01",
    startTime: "09:00",
    endTime: "18:00",
    guests: 1,
    total: 850,
    status: "Confirmada",
    createdAt: "2026-08-28",
  },
  {
    id: "R-1038",
    clientId: "c4",
    spaceId: "reunion",
    date: "2026-09-19",
    startTime: "11:00",
    endTime: "12:00",
    guests: 3,
    total: 120,
    status: "Cancelada",
    createdAt: "2026-09-15",
  },
];

export const getSpace = (id?: string) =>
  spaces.find((space) => space.id === id);
export const getClient = (id: string) =>
  clients.find((client) => client.id === id);
