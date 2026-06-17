export enum Role {
  CLIENTE = 'CLIENTE',
  OPERADOR = 'OPERADOR',
  ADMINISTRADOR = 'ADMINISTRADOR',
}

export enum ReservationStatus {
  PENDIENTE = 'PENDIENTE',
  CONFIRMADA = 'CONFIRMADA',
  CANCELADA = 'CANCELADA',
  COMPLETADA = 'COMPLETADA',
}

export enum PaymentStatus {
  PENDIENTE = 'PENDIENTE',
  VALIDADO = 'VALIDADO',
  RECHAZADO = 'RECHAZADO',
  REEMBOLSADO = 'REEMBOLSADO',
}

export enum TicketStatus {
  ABIERTO = 'ABIERTO',
  ASIGNADO = 'ASIGNADO',
  RESUELTO = 'RESUELTO',
  CERRADO = 'CERRADO',
}

export enum TicketPriority {
  BAJA = 'BAJA',
  MEDIA = 'MEDIA',
  ALTA = 'ALTA',
  CRITICA = 'CRITICA',
}

export interface User {
  id: string;
  email: string;
  nombre: string;
  apellido: string;
  role: Role;
  activo?: boolean;
  createdAt?: string;
}

export interface Tour {
  id: string;
  titulo: string;
  descripcion: string;
  duracion: string;
  precio: number;
  capacidad: number;
  incluye: string[];
  noIncluye: string[];
  imagen?: string;
  destino: string;
  categoria?: string;
  publicado: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Reservation {
  id: string;
  tourId: string;
  usuarioId: string;
  clienteId?: string;
  fechaViaje: string;
  participantes: number;
  montoTotal: number;
  notas?: string;
  estado: ReservationStatus;
  createdAt: string;
  tour?: Tour;
  cliente?: Cliente;
  pagos?: Payment[];
}

export interface Payment {
  id: string;
  reservaId: string;
  monto: number;
  metodoPago: string;
  referencia?: string;
  comprobante?: string;
  estado: PaymentStatus;
  observaciones?: string;
  createdAt: string;
  reserva?: Reservation;
}

export interface Ticket {
  id: string;
  asunto: string;
  descripcion: string;
  prioridad: TicketPriority;
  estado: TicketStatus;
  usuarioId: string;
  asignadoAId?: string;
  createdAt: string;
  updatedAt: string;
  usuario?: User;
  asignadoA?: User;
  comentarios?: TicketComment[];
}

export interface TicketComment {
  id: string;
  ticketId: string;
  usuarioId: string;
  contenido: string;
  createdAt: string;
  usuario?: User;
}

export interface Cliente {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  documento: string;
  direccion?: string;
  usuarioId?: string;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface DashboardKpi {
  totalUsers: number;
  totalClients: number;
  totalTours: number;
  activeTours: number;
  totalReservations: number;
  confirmedReservations: number;
  pendingReservations: number;
  totalRevenue: number;
  pendingPayments: number;
  openTickets: number;
}
