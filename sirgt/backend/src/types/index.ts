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

export interface JwtPayload {
  userId: string;
  email: string;
  role: Role;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
