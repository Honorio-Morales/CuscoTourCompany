import { useAuth } from '../../context/AuthContext';
import { LogOut, User } from 'lucide-react';

export default function AdminNavbar() {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6">
      <div>
        <h2 className="text-lg font-semibold text-[#0F172A]">
          {user?.nombre} {user?.apellido}
        </h2>
        <p className="text-sm text-[#64748B] capitalize">{user?.role.toLowerCase()}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-[#64748B]">
          <User className="h-5 w-5" />
          <span className="text-sm">{user?.email}</span>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 text-sm text-[#64748B] hover:text-[#EF4444] transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Salir
        </button>
      </div>
    </header>
  );
}
