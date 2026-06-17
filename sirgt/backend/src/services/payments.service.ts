import { prisma } from '../config/database';
import { AppError, NotFoundError } from '../utils/errors';
import { PaymentStatus } from '../types';

export class PaymentsService {
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [payments, total] = await Promise.all([
      prisma.pago.findMany({
        skip,
        take: limit,
        include: { reserva: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.pago.count(),
    ]);
    return { payments, total, page, limit };
  }

  async findById(id: string) {
    const payment = await prisma.pago.findUnique({
      where: { id },
      include: { reserva: { include: { tour: true, cliente: true } } },
    });
    if (!payment) throw new NotFoundError('Pago');
    return payment;
  }

  async register(data: {
    reservaId: string;
    monto: number;
    metodoPago: string;
    referencia?: string;
    comprobante?: string;
  }) {
    const reserva = await prisma.reserva.findUnique({ where: { id: data.reservaId } });
    if (!reserva) throw new NotFoundError('Reserva');

    return prisma.pago.create({
      data: {
        ...data,
        estado: PaymentStatus.PENDIENTE,
      },
      include: { reserva: true },
    });
  }

  async validate(id: string, estado: 'VALIDADO' | 'RECHAZADO', observaciones?: string) {
    const payment = await prisma.pago.findUnique({ where: { id } });
    if (!payment) throw new NotFoundError('Pago');
    if (payment.estado !== PaymentStatus.PENDIENTE) {
      throw new AppError('El pago ya ha sido procesado');
    }

    return prisma.pago.update({
      where: { id },
      data: { estado, observaciones },
      include: { reserva: true },
    });
  }
}
