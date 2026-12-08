export type ReservationStatus = "Pendiente" | "Confirmada" | "Cancelada";

export interface Space {
  id: string;
  name: string;
  type:
    | "Escritorio flexible"
    | "Escritorio fijo"
    | "Sala de reuniones"
    | "Sala privada";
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
