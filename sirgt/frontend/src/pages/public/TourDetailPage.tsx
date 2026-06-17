import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toursService } from '../../services/tours.service';
import { reservationsService } from '../../services/reservations.service';
import { useAuth } from '../../context/AuthContext';
import { Tour } from '../../types';
import { Clock, Users, MapPin, CheckCircle2, XCircle, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function TourDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ fechaViaje: '', participantes: 1, notas: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (id) loadTour();
  }, [id]);

  const loadTour = async () => {
    try {
      const response = await toursService.findById(id!);
      setTour(response.data);
    } catch {
      toast.error('Tour no encontrado');
      navigate('/tours');
    } finally {
      setLoading(false);
    }
  };

  const handleReserve = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Debes iniciar sesión para reservar');
      navigate('/login');
      return;
    }
    setSubmitting(true);
    try {
      await reservationsService.create({
        tourId: id!,
        fechaViaje: form.fechaViaje,
        participantes: form.participantes,
        notas: form.notas,
      });
      toast.success('Reserva creada exitosamente');
      navigate('/my-reservations');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al crear reserva');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !tour) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2563EB]"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={() => navigate('/tours')} className="flex items-center gap-2 text-[#64748B] hover:text-[#2563EB] mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Volver a Tours
      </button>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="h-64 bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] rounded-xl flex items-center justify-center mb-6">
            <MapPin className="h-16 w-16 text-white/50" />
          </div>

          <h1 className="text-3xl font-bold text-[#0F172A] mb-4">{tour.titulo}</h1>
          <p className="text-[#64748B] mb-6">{tour.descripcion}</p>

          <div className="flex flex-wrap gap-4 text-sm text-[#64748B] mb-6">
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {tour.duracion}</span>
            <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {tour.capacidad} personas</span>
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {tour.destino}</span>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-[#0F172A] mb-2">Incluye:</h3>
            <ul className="space-y-1">
              {tour.incluye.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-[#64748B]">
                  <CheckCircle2 className="h-4 w-4 text-[#22C55E]" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {tour.noIncluye.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-[#0F172A] mb-2">No Incluye:</h3>
              <ul className="space-y-1">
                {tour.noIncluye.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[#64748B]">
                    <XCircle className="h-4 w-4 text-[#EF4444]" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="text-3xl font-bold text-[#2563EB] mb-6">
            S/ {tour.precio.toFixed(2)} <span className="text-sm text-[#64748B] font-normal">por persona</span>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-6">Reservar Tour</h2>
          <form onSubmit={handleReserve} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-1">Fecha de Viaje</label>
              <input type="date" className="input-field" value={form.fechaViaje}
                onChange={(e) => setForm({ ...form, fechaViaje: e.target.value })}
                min={new Date().toISOString().split('T')[0]} required />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-1">Participantes</label>
              <input type="number" className="input-field" min={1} max={tour.capacidad}
                value={form.participantes}
                onChange={(e) => setForm({ ...form, participantes: parseInt(e.target.value) || 1 })} required />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-1">Notas (opcional)</label>
              <textarea className="input-field" rows={3} placeholder="Alguna observación..."
                value={form.notas} onChange={(e) => setForm({ ...form, notas: e.target.value })} />
            </div>

            <div className="bg-[#F8FAFC] p-4 rounded-lg">
              <div className="flex justify-between text-sm mb-2">
                <span>Precio por persona</span>
                <span>S/ {tour.precio.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span>Participantes</span>
                <span>{form.participantes}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t border-gray-200 pt-2 mt-2">
                <span>Total</span>
                <span className="text-[#2563EB]">S/ {(tour.precio * form.participantes).toFixed(2)}</span>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full" disabled={submitting}>
              {submitting ? 'Reservando...' : 'Reservar Ahora'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
