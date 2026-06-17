import { useState, useEffect } from 'react';
import { dashboardService } from '../../services/dashboard.service';
import { DashboardKpi } from '../../types';
import { Users, MapPin, CalendarCheck, DollarSign, Ticket, Clock } from 'lucide-react';
import ReservationsChart from '../../components/charts/ReservationsChart';
import ToursPieChart from '../../components/charts/ToursPieChart';

export default function DashboardPage() {
  const [kpis, setKpis] = useState<DashboardKpi | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadKpis();
  }, []);

  const loadKpis = async () => {
    try {
      const response = await dashboardService.getKpis();
      setKpis(response.data);
    } catch {
      setKpis(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2563EB]"></div>
      </div>
    );
  }

  const cards = [
    { label: 'Usuarios Activos', value: kpis?.totalUsers || 0, icon: Users, color: 'bg-blue-500' },
    { label: 'Tours Publicados', value: kpis?.activeTours || 0, icon: MapPin, color: 'bg-green-500' },
    { label: 'Reservas Confirmadas', value: kpis?.confirmedReservations || 0, icon: CalendarCheck, color: 'bg-purple-500' },
    { label: 'Ingresos Totales', value: `S/ ${(kpis?.totalRevenue || 0).toFixed(2)}`, icon: DollarSign, color: 'bg-amber-500' },
    { label: 'Pagos Pendientes', value: kpis?.pendingPayments || 0, icon: Clock, color: 'bg-orange-500' },
    { label: 'Tickets Abiertos', value: kpis?.openTickets || 0, icon: Ticket, color: 'bg-red-500' },
  ];

  return (
    <div>
      <h1 className="section-title mb-8">Dashboard</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B] mb-1">{card.label}</p>
                <p className="text-3xl font-bold text-[#0F172A]">{card.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${card.color} bg-opacity-10`}>
                <card.icon className={`h-6 w-6 ${card.color.replace('bg-', 'text-')}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Reservas Mensuales</h2>
          <ReservationsChart />
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Estado de Tours</h2>
          <ToursPieChart />
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Resumen General</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-[#64748B]">Total Tours</span>
              <span className="font-medium">{kpis?.totalTours || 0}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#64748B]">Total Clientes</span>
              <span className="font-medium">{kpis?.totalClients || 0}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#64748B]">Total Reservas</span>
              <span className="font-medium">{kpis?.totalReservations || 0}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#64748B]">Reservas Pendientes</span>
              <span className="font-medium">{kpis?.pendingReservations || 0}</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Acciones Rápidas</h2>
          <div className="space-y-3">
            <a href="/admin/tours" className="block w-full text-center btn-primary">Gestionar Tours</a>
            <a href="/admin/reservations" className="block w-full text-center btn-secondary">Ver Reservas</a>
            <a href="/admin/tickets" className="block w-full text-center btn-outline">Mesa de Ayuda</a>
          </div>
        </div>
      </div>
    </div>
  );
}
