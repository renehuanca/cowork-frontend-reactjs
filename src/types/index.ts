export type ReservationStatus = "Pendiente" | "Confirmada" | "Cancelada";

export const SPACE_TYPES = [
  "Oficina privada",
  "Sala de capacitación",
  "Sala de reuniones",
  "Ambiente flex",
] as const;

export type SpaceType = (typeof SPACE_TYPES)[number];

export interface Space {
  id: string;
  name: string;
  type: SpaceType;
  description: string;
  capacity: number;
  price: number;
  priceUnit: string;
  image: string;
  features: string[];
  available: boolean;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  avatar: string;
}

export type UserRole = "ADMIN" | "RECEPTIONIST";

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Reservation {
  id: string;
  clientId: string;
  spaceId: string;
  date: string;
  startTime: string;
  endTime: string;
  guests: number;
  total: number;
  status: ReservationStatus;
  createdAt: string;
  notes?: string;
}
