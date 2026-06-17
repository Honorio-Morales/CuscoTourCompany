import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Compass } from 'lucide-react';

export default function PublicNavbar() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <Compass className="h-8 w-8 text-[#2563EB]" />
            <span className="text-xl font-bold text-[#0F172A]">SIRGT</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/tours" className="text-[#64748B] hover:text-[#2563EB] transition-colors">
              Tours
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to={user?.role === 'CLIENTE' ? '/my-reservations' : '/dashboard'}
                  className="text-[#64748B] hover:text-[#2563EB] transition-colors"
                >
                  Panel
                </Link>
                <button onClick={logout} className="btn-outline text-sm">
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-[#64748B] hover:text-[#2563EB] transition-colors">
                  Iniciar Sesión
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
