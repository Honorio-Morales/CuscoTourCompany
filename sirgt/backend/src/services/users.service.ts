import bcrypt from 'bcryptjs';
import { prisma } from '../config/database';
import { AppError, NotFoundError } from '../utils/errors';
import { Role } from '../types';

export class UsersService {
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [users, total] = await Promise.all([
      prisma.usuario.findMany({
        skip,
        take: limit,
        select: {
          id: true,
          email: true,
          nombre: true,
          apellido: true,
          documento: true,
          telefono: true,
          role: true,
          activo: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.usuario.count(),
    ]);
    return { users, total, page, limit };
  }

  async findById(id: string) {
    const user = await prisma.usuario.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        nombre: true,
        apellido: true,
        documento: true,
        telefono: true,
        direccion: true,
        role: true,
        activo: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!user) throw new NotFoundError('Usuario');
    return user;
  }

  async create(data: {
    email: string;
    password: string;
    nombre: string;
    apellido: string;
    documento: string;
    telefono: string;
    direccion?: string;
    role: Role;
  }) {
    const existing = await prisma.usuario.findUnique({ where: { email: data.email } });
    if (existing) throw new AppError('El correo electrónico ya está registrado');

    const hashedPassword = await bcrypt.hash(data.password, 12);

    return prisma.usuario.create({
      data: {
        ...data,
        password: hashedPassword,
      },
      select: {
        id: true,
        email: true,
        nombre: true,
        apellido: true,
        role: true,
        activo: true,
        createdAt: true,
      },
    });
  }

  async update(id: string, data: {
    nombre?: string;
    apellido?: string;
    telefono?: string;
    direccion?: string;
    role?: Role;
  }) {
    const user = await prisma.usuario.findUnique({ where: { id } });
    if (!user) throw new NotFoundError('Usuario');

    return prisma.usuario.update({
      where: { id },
      data,
      select: {
        id: true,
        email: true,
        nombre: true,
        apellido: true,
        role: true,
        activo: true,
        updatedAt: true,
      },
    });
  }

  async delete(id: string) {
    const user = await prisma.usuario.findUnique({ where: { id } });
    if (!user) throw new NotFoundError('Usuario');

    await prisma.usuario.update({
      where: { id },
      data: { activo: false },
    });
  }
}
