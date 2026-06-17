import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Shield, Clock, CreditCard } from 'lucide-react';

const features = [
  { icon: MapPin, title: 'Tours Exclusivos', description: 'Descubre los mejores destinos turísticos con nuestros paquetes cuidadosamente seleccionados.' },
  { icon: Shield, title: 'Reserva Segura', description: 'Tu reserva está protegida con los más altos estándares de seguridad.' },
  { icon: Clock, title: 'Atención 24/7', description: 'Soporte continuo para resolver cualquier duda o incidencia.' },
  { icon: CreditCard, title: 'Pagos Flexibles', description: 'Múltiples métodos de pago para tu comodidad.' },
];

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              Sistema Integrado de Reservas y Gestión Turística
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Gestiona tus reservas, tours y servicios turísticos desde una sola plataforma.
              Rápido, seguro y confiable.
            </p>
            <div className="flex gap-4">
              <Link to="/tours" className="bg-white text-[#2563EB] px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Ver Tours
              </Link>
              <Link to="/register" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Registrarse
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">¿Por qué elegir SIRGT?</h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Plataforma completa para la gestión de tus operaciones turísticas
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="card p-6 text-center">
                <div className="inline-flex p-3 bg-blue-50 rounded-xl mb-4">
                  <feature.icon className="h-6 w-6 text-[#2563EB]" />
                </div>
                <h3 className="text-lg font-semibold text-[#0F172A] mb-2">{feature.title}</h3>
                <p className="text-[#64748B] text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">¿Listo para comenzar?</h2>
            <p className="text-[#64748B] mb-8">Regístrate y empieza a gestionar tus reservas</p>
            <Link to="/register" className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-3">
              Comenzar Ahora <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
