import { useState, useEffect } from 'react';
import { reservationsService } from '../../services/reservations.service';
import { Reservation, ReservationStatus } from '../../types';
import { Calendar, MapPin, Users, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';

const statusColors: Record<ReservationStatus, string> = {
  [ReservationStatus.PENDIENTE]: 'bg-amber-50 text-[#F59E0B]',
  [ReservationStatus.CONFIRMADA]: 'bg-green-50 text-[#22C55E]',
  [ReservationStatus.CANCELADA]: 'bg-red-50 text-[#EF4444]',
  [ReservationStatus.COMPLETADA]: 'bg-blue-50 text-[#2563EB]',
};

export default function MyReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    try {
      const response = await reservationsService.findAll(1, 50);
      setReservations(response.data);
    } catch {
      toast.error('Error al cargar reservas');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id: string) => {
    if (!confirm('¿Cancelar esta reserva?')) return;
    try {
      await reservationsService.cancel(id);
      toast.success('Reserva cancelada');
      loadReservations();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al cancelar');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2563EB]"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="section-title mb-6">Mis Reservas</h1>

      {reservations.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-[#64748B] mb-4">No tienes reservas aún</p>
          <a href="/tours" className="btn-primary">Ver Tours Disponibles</a>
        </div>
      ) : (
        <div className="space-y-4">
          {reservations.map((r) => (
            <div key={r.id} className="card p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#0F172A]">{r.tour?.titulo || 'Tour'}</h3>
                  <p className="text-sm text-[#64748B]">{r.tour?.destino}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[r.estado]}`}>
                  {r.estado}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-[#64748B]">
                  <Calendar className="h-4 w-4" />
                  {new Date(r.fechaViaje).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2 text-sm text-[#64748B]">
                  <Users className="h-4 w-4" />
                  {r.participantes} participantes
                </div>
                <div className="flex items-center gap-2 text-sm text-[#64748B]">
                  <MapPin className="h-4 w-4" />
                  {r.tour?.destino}
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2563EB]">
                  <DollarSign className="h-4 w-4" />
                  S/ {r.montoTotal.toFixed(2)}
                </div>
              </div>

              {r.estado === ReservationStatus.PENDIENTE && (
                <div className="flex gap-2">
                  <a href={`/admin/payments`} className="btn-primary text-sm">Realizar Pago</a>
                  <button onClick={() => handleCancel(r.id)} className="btn-outline text-sm">Cancelar Reserva</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
