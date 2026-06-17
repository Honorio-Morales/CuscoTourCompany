import { prisma } from '../config/database';
import { ReservationStatus, PaymentStatus, TicketStatus } from '../types';

export class DashboardService {
  async getKpis() {
    const [
      totalUsers,
      totalClients,
      totalTours,
      activeTours,
      totalReservations,
      confirmedReservations,
      pendingReservations,
      totalRevenue,
      pendingPayments,
      openTickets,
    ] = await Promise.all([
      prisma.usuario.count({ where: { activo: true } }),
      prisma.cliente.count(),
      prisma.tour.count(),
      prisma.tour.count({ where: { publicado: true } }),
      prisma.reserva.count(),
      prisma.reserva.count({ where: { estado: ReservationStatus.CONFIRMADA } }),
      prisma.reserva.count({ where: { estado: ReservationStatus.PENDIENTE } }),
      prisma.reserva.aggregate({ _sum: { montoTotal: true } }),
      prisma.pago.count({ where: { estado: PaymentStatus.PENDIENTE } }),
      prisma.ticket.count({ where: { estado: TicketStatus.ABIERTO } }),
    ]);

    return {
      totalUsers,
      totalClients,
      totalTours,
      activeTours,
      totalReservations,
      confirmedReservations,
      pendingReservations,
      totalRevenue: totalRevenue._sum.montoTotal || 0,
      pendingPayments,
      openTickets,
    };
  }

  async getMonthlyReservations(year: number) {
    const reservations = await prisma.reserva.findMany({
      where: {
        createdAt: {
          gte: new Date(`${year}-01-01`),
          lte: new Date(`${year}-12-31`),
        },
      },
      select: { createdAt: true, montoTotal: true },
    });

    const monthlyData = Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      count: 0,
      revenue: 0,
    }));

    reservations.forEach((r) => {
      const month = new Date(r.createdAt).getMonth();
      monthlyData[month].count++;
      monthlyData[month].revenue += r.montoTotal;
    });

    return monthlyData;
  }

  async getRecentReservations(limit = 5) {
    return prisma.reserva.findMany({
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        tour: { select: { titulo: true } },
        cliente: { select: { nombre: true, apellido: true } },
      },
    });
  }

  async getTourStats() {
    const tours = await prisma.tour.findMany({
      include: {
        _count: { select: { reservas: true } },
      },
    });

    return tours.map((t) => ({
      id: t.id,
      titulo: t.titulo,
      totalReservas: t._count.reservas,
      precio: t.precio,
      publicado: t.publicado,
    }));
  }
}
