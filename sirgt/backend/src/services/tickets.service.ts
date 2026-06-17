import { prisma } from '../config/database';
import { NotFoundError } from '../utils/errors';
import { TicketPriority, TicketStatus } from '../types';

export class TicketsService {
  async findAll(page = 1, limit = 10, userId?: string) {
    const skip = (page - 1) * limit;
    const where = userId ? { usuarioId: userId } : {};

    const [tickets, total] = await Promise.all([
      prisma.ticket.findMany({
        where,
        skip,
        take: limit,
        include: { usuario: true, asignadoA: true, comentarios: true },
        orderBy: { updatedAt: 'desc' },
      }),
      prisma.ticket.count({ where }),
    ]);
    return { tickets, total, page, limit };
  }

  async findById(id: string) {
    const ticket = await prisma.ticket.findUnique({
      where: { id },
      include: {
        usuario: true,
        asignadoA: true,
        comentarios: { include: { usuario: true }, orderBy: { createdAt: 'asc' } },
      },
    });
    if (!ticket) throw new NotFoundError('Ticket');
    return ticket;
  }

  async create(data: {
    asunto: string;
    descripcion: string;
    usuarioId: string;
    prioridad?: TicketPriority;
  }) {
    return prisma.ticket.create({
      data: {
        asunto: data.asunto,
        descripcion: data.descripcion,
        usuarioId: data.usuarioId,
        prioridad: data.prioridad || TicketPriority.MEDIA,
        estado: TicketStatus.ABIERTO,
      },
      include: { usuario: true },
    });
  }

  async update(id: string, data: {
    asunto?: string;
    descripcion?: string;
    prioridad?: TicketPriority;
    estado?: TicketStatus;
    asignadoA?: string;
  }) {
    const ticket = await prisma.ticket.findUnique({ where: { id } });
    if (!ticket) throw new NotFoundError('Ticket');

    return prisma.ticket.update({
      where: { id },
      data: {
        ...data,
        asignadoA: data.asignadoA ? { connect: { id: data.asignadoA } } : undefined,
      },
      include: { usuario: true, asignadoA: true },
    });
  }

  async addComment(ticketId: string, data: { contenido: string; usuarioId: string }) {
    const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });
    if (!ticket) throw new NotFoundError('Ticket');

    return prisma.comentarioTicket.create({
      data: {
        ticketId,
        contenido: data.contenido,
        usuarioId: data.usuarioId,
      },
      include: { usuario: true },
    });
  }
}
