import { z } from 'zod';
import { TicketPriority } from '../types';

export const createTicketSchema = z.object({
  asunto: z.string().min(5, 'El asunto debe tener al menos 5 caracteres'),
  descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  prioridad: z.nativeEnum(TicketPriority).optional(),
});

export const updateTicketSchema = z.object({
  asunto: z.string().min(5).optional(),
  descripcion: z.string().min(10).optional(),
  prioridad: z.nativeEnum(TicketPriority).optional(),
  estado: z.enum(['ABIERTO', 'ASIGNADO', 'RESUELTO', 'CERRADO']).optional(),
  asignadoA: z.string().uuid().optional(),
});

export const addTicketCommentSchema = z.object({
  contenido: z.string().min(1, 'El comentario no puede estar vacío'),
});
