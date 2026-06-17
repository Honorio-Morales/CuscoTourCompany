import { Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Compass className="h-6 w-6 text-[#2563EB]" />
            <span className="text-lg font-bold text-[#0F172A]">SIRGT</span>
          </div>
          <p className="text-sm text-[#64748B]">
            &copy; {new Date().getFullYear()} SIRGT - Sistema Integrado de Reservas y Gestión Turística.
          </p>
        </div>
      </div>
    </footer>
  );
}
