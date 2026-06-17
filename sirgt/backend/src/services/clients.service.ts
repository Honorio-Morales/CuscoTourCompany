import { prisma } from '../config/database';
import { NotFoundError } from '../utils/errors';

export class ClientsService {
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [clients, total] = await Promise.all([
      prisma.cliente.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.cliente.count(),
    ]);
    return { clients, total, page, limit };
  }

  async findById(id: string) {
    const client = await prisma.cliente.findUnique({
      where: { id },
      include: { reservas: true },
    });
    if (!client) throw new NotFoundError('Cliente');
    return client;
  }

  async create(data: {
    nombre: string;
    apellido: string;
    email: string;
    telefono: string;
    documento: string;
    direccion?: string;
    usuarioId?: string;
  }) {
    return prisma.cliente.create({ data });
  }

  async update(id: string, data: {
    nombre?: string;
    apellido?: string;
    email?: string;
    telefono?: string;
    direccion?: string;
  }) {
    const client = await prisma.cliente.findUnique({ where: { id } });
    if (!client) throw new NotFoundError('Cliente');

    return prisma.cliente.update({ where: { id }, data });
  }

  async getHistory(id: string) {
    const client = await prisma.cliente.findUnique({
      where: { id },
      include: {
        reservas: {
          include: { tour: true, pagos: true },
          orderBy: { createdAt: 'desc' },
        },
      },
    });
    if (!client) throw new NotFoundError('Cliente');
    return client;
  }
}
