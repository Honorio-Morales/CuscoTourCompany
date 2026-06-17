import { describe, it, expect, vi, beforeEach } from 'vitest';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AuthService } from '../services/auth.service';
import { prisma } from '../config/database';
import { AppError } from '../utils/errors';

vi.mock('../config/database', () => ({
  prisma: {
    usuario: {
      findUnique: vi.fn(),
      create: vi.fn(),
      findFirst: vi.fn(),
      update: vi.fn(),
    },
  },
}));

vi.mock('bcryptjs');
vi.mock('jsonwebtoken');

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
    vi.clearAllMocks();
  });

  describe('register', () => {
    it('debe registrar un nuevo usuario exitosamente', async () => {
      const mockUser = {
        id: '1', email: 'test@test.com', nombre: 'Test',
        apellido: 'User', role: 'CLIENTE', createdAt: new Date(),
      };

      (prisma.usuario.findUnique as any).mockResolvedValue(null);
      (bcrypt.hash as any).mockResolvedValue('hashed123');
      (prisma.usuario.create as any).mockResolvedValue(mockUser);
      (jwt.sign as any).mockReturnValue('token123');

      const result = await authService.register({
        email: 'test@test.com', password: '12345678',
        nombre: 'Test', apellido: 'User', documento: '12345678',
        telefono: '999999999',
      });

      expect(result.user.email).toBe('test@test.com');
      expect(prisma.usuario.create).toHaveBeenCalledOnce();
    });

    it('debe rechazar email duplicado', async () => {
      (prisma.usuario.findUnique as any).mockResolvedValue({ id: '1', email: 'test@test.com' });

      await expect(authService.register({
        email: 'test@test.com', password: '12345678',
        nombre: 'Test', apellido: 'User', documento: '12345678',
        telefono: '999999999',
      })).rejects.toThrow(AppError);
    });
  });

  describe('login', () => {
    it('debe autenticar credenciales válidas', async () => {
      const mockUser = {
        id: '1', email: 'test@test.com', password: 'hashed',
        nombre: 'Test', apellido: 'User', role: 'CLIENTE', activo: true,
      };

      (prisma.usuario.findUnique as any).mockResolvedValue(mockUser);
      (bcrypt.compare as any).mockResolvedValue(true);
      (jwt.sign as any).mockReturnValue('token123');

      const result = await authService.login({ email: 'test@test.com', password: '12345678' });
      expect(result.user.email).toBe('test@test.com');
    });

    it('debe rechazar credenciales inválidas', async () => {
      (prisma.usuario.findUnique as any).mockResolvedValue(null);

      await expect(authService.login({ email: 'test@test.com', password: 'wrong' }))
        .rejects.toThrow('Credenciales inválidas');
    });
  });
});
