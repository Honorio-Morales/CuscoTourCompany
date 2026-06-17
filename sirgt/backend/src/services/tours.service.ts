import { prisma } from '../config/database';
import { NotFoundError } from '../utils/errors';

export class ToursService {
  async findAll(page = 1, limit = 10, publicado?: boolean) {
    const skip = (page - 1) * limit;
    const where = publicado !== undefined ? { publicado } : {};

    const [tours, total] = await Promise.all([
      prisma.tour.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.tour.count({ where }),
    ]);
    return { tours, total, page, limit };
  }

  async findById(id: string) {
    const tour = await prisma.tour.findUnique({ where: { id } });
    if (!tour) throw new NotFoundError('Tour');
    return tour;
  }

  async create(data: {
    titulo: string;
    descripcion: string;
    duracion: string;
    precio: number;
    capacidad: number;
    incluye?: string[];
    noIncluye?: string[];
    imagen?: string;
    destino: string;
    categoria?: string;
  }) {
    return prisma.tour.create({ data });
  }

  async update(id: string, data: Partial<{
    titulo: string;
    descripcion: string;
    duracion: string;
    precio: number;
    capacidad: number;
    incluye: string[];
    noIncluye: string[];
    imagen: string;
    destino: string;
    categoria: string;
    publicado: boolean;
  }>) {
    const tour = await prisma.tour.findUnique({ where: { id } });
    if (!tour) throw new NotFoundError('Tour');

    return prisma.tour.update({ where: { id }, data });
  }

  async delete(id: string) {
    const tour = await prisma.tour.findUnique({ where: { id } });
    if (!tour) throw new NotFoundError('Tour');

    await prisma.tour.delete({ where: { id } });
  }

  async publish(id: string) {
    const tour = await prisma.tour.findUnique({ where: { id } });
    if (!tour) throw new NotFoundError('Tour');

    return prisma.tour.update({
      where: { id },
      data: { publicado: !tour.publicado },
    });
  }
}
