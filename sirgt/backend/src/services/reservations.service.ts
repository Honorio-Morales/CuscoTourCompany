import { prisma } from '../config/database';
import { AppError, NotFoundError } from '../utils/errors';
import { ReservationStatus } from '../types';

export class ReservationsService {
  async findAll(page = 1, limit = 10, userId?: string) {
    const skip = (page - 1) * limit;
    const where = userId ? { usuarioId: userId } : {};

    const [reservations, total] = await Promise.all([
      prisma.reserva.findMany({
        where,
        skip,
        take: limit,
        include: {
          tour: true,
          cliente: true,
          pagos: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.reserva.count({ where }),
    ]);
    return { reservations, total, page, limit };
  }

  async findById(id: string) {
    const reservation = await prisma.reserva.findUnique({
      where: { id },
      include: {
        tour: true,
        cliente: true,
        pagos: true,
      },
    });
    if (!reservation) throw new NotFoundError('Reserva');
    return reservation;
  }

  async create(data: {
    tourId: string;
    usuarioId: string;
    clienteId?: string;
    fechaViaje: Date;
    participantes: number;
    notas?: string;
  }) {
    const tour = await prisma.tour.findUnique({ where: { id: data.tourId } });
    if (!tour) throw new NotFoundError('Tour');
    if (!tour.publicado) throw new AppError('El tour no está disponible');
    if (data.participantes > tour.capacidad) {
      throw new AppError('La cantidad de participantes excede la capacidad del tour');
    }

    const montoTotal = tour.precio * data.participantes;

    return prisma.reserva.create({
      data: {
        tourId: data.tourId,
        usuarioId: data.usuarioId,
        clienteId: data.clienteId,
        fechaViaje: data.fechaViaje,
        participantes: data.participantes,
        notas: data.notas,
        montoTotal,
        estado: ReservationStatus.PENDIENTE,
      },
      include: { tour: true, cliente: true },
    });
  }

  async confirm(id: string) {
    const reservation = await prisma.reserva.findUnique({ where: { id } });
    if (!reservation) throw new NotFoundError('Reserva');
    if (reservation.estado !== ReservationStatus.PENDIENTE) {
      throw new AppError('Solo se pueden confirmar reservas pendientes');
    }

    return prisma.reserva.update({
      where: { id },
      data: { estado: ReservationStatus.CONFIRMADA },
    });
  }

  async cancel(id: string) {
    const reservation = await prisma.reserva.findUnique({ where: { id } });
    if (!reservation) throw new NotFoundError('Reserva');
    if (reservation.estado === ReservationStatus.CANCELADA) {
      throw new AppError('La reserva ya está cancelada');
    }

    return prisma.reserva.update({
      where: { id },
      data: { estado: ReservationStatus.CANCELADA },
    });
  }

  async complete(id: string) {
    const reservation = await prisma.reserva.findUnique({ where: { id } });
    if (!reservation) throw new NotFoundError('Reserva');

    return prisma.reserva.update({
      where: { id },
      data: { estado: ReservationStatus.COMPLETADA },
    });
  }
}
