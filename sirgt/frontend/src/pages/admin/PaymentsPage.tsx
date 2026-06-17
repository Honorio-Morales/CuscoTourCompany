import { useState, useEffect } from 'react';
import { paymentsService } from '../../services/payments.service';
import { Payment, PaymentStatus } from '../../types';
import toast from 'react-hot-toast';

const statusColors: Record<PaymentStatus, string> = {
  [PaymentStatus.PENDIENTE]: 'bg-amber-50 text-[#F59E0B]',
  [PaymentStatus.VALIDADO]: 'bg-green-50 text-[#22C55E]',
  [PaymentStatus.RECHAZADO]: 'bg-red-50 text-[#EF4444]',
  [PaymentStatus.REEMBOLSADO]: 'bg-blue-50 text-[#2563EB]',
};

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadPayments();
  }, [page]);

  const loadPayments = async () => {
    try {
      const response = await paymentsService.findAll(page, 10);
      setPayments(response.data);
      setTotalPages(response.pagination?.totalPages || 1);
    } catch {
      toast.error('Error al cargar pagos');
    } finally {
      setLoading(false);
    }
  };

  const handleValidate = async (id: string, estado: 'VALIDADO' | 'RECHAZADO') => {
    try {
      await paymentsService.validate(id, estado);
      toast.success(`Pago ${estado === 'VALIDADO' ? 'validado' : 'rechazado'}`);
      loadPayments();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al procesar');
    }
  };

  return (
    <div>
      <h1 className="section-title mb-6">Gestión de Pagos</h1>

      <div className="card p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-[#64748B]">
                <th className="text-left py-3 px-2">Reserva</th>
                <th className="text-left py-3 px-2">Monto</th>
                <th className="text-left py-3 px-2">Método</th>
                <th className="text-left py-3 px-2">Referencia</th>
                <th className="text-left py-3 px-2">Estado</th>
                <th className="text-right py-3 px-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-2 font-medium">{p.reserva?.id.slice(0, 8)}...</td>
                  <td className="py-3 px-2">S/ {p.monto.toFixed(2)}</td>
                  <td className="py-3 px-2 text-[#64748B]">{p.metodoPago}</td>
                  <td className="py-3 px-2 text-[#64748B]">{p.referencia || '-'}</td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[p.estado]}`}>
                      {p.estado}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right">
                    {p.estado === PaymentStatus.PENDIENTE && (
                      <>
                        <button onClick={() => handleValidate(p.id, 'VALIDADO')} className="btn-primary text-xs px-2 py-1 mr-1">Validar</button>
                        <button onClick={() => handleValidate(p.id, 'RECHAZADO')} className="btn-danger text-xs px-2 py-1">Rechazar</button>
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
