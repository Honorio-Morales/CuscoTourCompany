import { useState, useEffect } from 'react';
import { reservationsService } from '../../services/reservations.service';
import { Reservation, ReservationStatus } from '../../types';
import { Search, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const statusColors: Record<ReservationStatus, string> = {
  [ReservationStatus.PENDIENTE]: 'bg-amber-50 text-[#F59E0B]',
  [ReservationStatus.CONFIRMADA]: 'bg-green-50 text-[#22C55E]',
  [ReservationStatus.CANCELADA]: 'bg-red-50 text-[#EF4444]',
  [ReservationStatus.COMPLETADA]: 'bg-blue-50 text-[#2563EB]',
};

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadReservations();
  }, [page]);

  const loadReservations = async () => {
    try {
      const response = await reservationsService.findAll(page, 10);
      setReservations(response.data);
      setTotalPages(response.pagination?.totalPages || 1);
    } catch {
      toast.error('Error al cargar reservas');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (id: string) => {
    try {
      await reservationsService.confirm(id);
      toast.success('Reserva confirmada');
      loadReservations();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al confirmar');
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

  return (
    <div>
      <h1 className="section-title mb-6">Gestión de Reservas</h1>

      <div className="card p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-[#64748B]">
                <th className="text-left py-3 px-2">Tour</th>
                <th className="text-left py-3 px-2">Cliente</th>
                <th className="text-left py-3 px-2">Fecha Viaje</th>
                <th className="text-left py-3 px-2">Participantes</th>
                <th className="text-left py-3 px-2">Total</th>
                <th className="text-left py-3 px-2">Estado</th>
                <th className="text-right py-3 px-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-2 font-medium">{r.tour?.titulo || 'N/A'}</td>
                  <td className="py-3 px-2 text-[#64748B]">{r.cliente?.nombre || 'N/A'}</td>
                  <td className="py-3 px-2 text-[#64748B]">{new Date(r.fechaViaje).toLocaleDateString()}</td>
                  <td className="py-3 px-2">{r.participantes}</td>
                  <td className="py-3 px-2">S/ {r.montoTotal.toFixed(2)}</td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[r.estado]}`}>
                      {r.estado}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right">
                    {r.estado === ReservationStatus.PENDIENTE && (
                      <>
                        <button onClick={() => handleConfirm(r.id)} className="p-1 hover:text-[#22C55E]" title="Confirmar">
                          <CheckCircle className="h-4 w-4" />
                        </button>
                        <button onClick={() => handleCancel(r.id)} className="p-1 hover:text-[#EF4444] ml-1" title="Cancelar">
                          <XCircle className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center mt-4">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="btn-outline text-sm">Anterior</button>
          <span className="text-sm text-[#64748B]">Página {page} de {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="btn-outline text-sm">Siguiente</button>
        </div>
      </div>
    </div>
  );
}
