import { z } from 'zod';

export const createTourSchema = z.object({
  titulo: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
  descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  duracion: z.string().min(1, 'La duración es requerida'),
  precio: z.number().positive('El precio debe ser positivo'),
  capacidad: z.number().int().positive('La capacidad debe ser un número positivo'),
  incluye: z.array(z.string()).optional(),
  noIncluye: z.array(z.string()).optional(),
  imagen: z.string().optional(),
  destino: z.string().min(2, 'El destino es requerido'),
  categoria: z.string().optional(),
});

export const updateTourSchema = createTourSchema.partial();
