import { z } from 'zod';

export const registerPaymentSchema = z.object({
  reservaId: z.string().uuid('ID de reserva inválido'),
  monto: z.number().positive('El monto debe ser positivo'),
  metodoPago: z.string().min(1, 'El método de pago es requerido'),
  referencia: z.string().optional(),
  comprobante: z.string().optional(),
});

export const validatePaymentSchema = z.object({
  estado: z.enum(['VALIDADO', 'RECHAZADO']),
  observaciones: z.string().optional(),
});
