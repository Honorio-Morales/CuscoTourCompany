import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toursService } from '../../services/tours.service';
import { Tour } from '../../types';
import { MapPin, Clock, Users, ArrowRight } from 'lucide-react';

export default function ToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTours();
  }, []);

  const loadTours = async () => {
    try {
      const response = await toursService.findAll(1, 50, true);
      setTours(response.data);
    } catch {
      setTours([]);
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-[#0F172A] mb-4">Nuestros Tours</h1>
        <p className="text-[#64748B] max-w-2xl mx-auto">
          Descubre los mejores destinos turísticos con nuestros paquetes exclusivos
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tours.map((tour) => (
          <div key={tour.id} className="card overflow-hidden group">
            <div className="h-48 bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] flex items-center justify-center">
              <MapPin className="h-12 w-12 text-white/50" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#0F172A] mb-2">{tour.titulo}</h3>
              <p className="text-[#64748B] text-sm mb-4 line-clamp-2">{tour.descripcion}</p>

              <div className="flex items-center gap-4 text-sm text-[#64748B] mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" /> {tour.duracion}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" /> {tour.capacidad} personas
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#2563EB]">
                  S/ {tour.precio.toFixed(2)}
                </span>
                <Link
                  to={`/tours/${tour.id}`}
                  className="btn-primary inline-flex items-center gap-1 text-sm"
                >
                  Ver Más <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {tours.length === 0 && (
        <div className="text-center py-20">
          <p className="text-[#64748B]">No hay tours disponibles en este momento</p>
        </div>
      )}
    </div>
  );
}
