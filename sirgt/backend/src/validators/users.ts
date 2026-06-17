import { z } from 'zod';
import { Role } from '../types';

export const createUserSchema = z.object({
  email: z.string().email('Correo electrónico inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  apellido: z.string().min(2, 'El apellido debe tener al menos 2 caracteres'),
  documento: z.string().min(6, 'El documento debe tener al menos 6 caracteres'),
  telefono: z.string().min(9, 'El teléfono debe tener al menos 9 caracteres'),
  direccion: z.string().optional(),
  role: z.nativeEnum(Role),
});

export const updateUserSchema = z.object({
  nombre: z.string().min(2).optional(),
  apellido: z.string().min(2).optional(),
  telefono: z.string().min(9).optional(),
  direccion: z.string().optional(),
  role: z.nativeEnum(Role).optional(),
});
