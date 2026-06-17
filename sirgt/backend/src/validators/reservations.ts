import { z } from 'zod';

export const createReservationSchema = z.object({
  tourId: z.string().uuid('ID de tour inválido'),
  fechaViaje: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'Fecha de viaje inválida',
  }),
  participantes: z.number().int().positive('Debe haber al menos 1 participante'),
  notas: z.string().optional(),
});

export const updateReservationStatusSchema = z.object({
  estado: z.enum(['PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'COMPLETADA']),
});
