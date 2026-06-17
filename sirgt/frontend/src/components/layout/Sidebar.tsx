import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Role } from '../../types';
import {
  Compass, LayoutDashboard, Users, Building2, MapPin,
  CalendarCheck, CreditCard, Ticket, Bell
} from 'lucide-react';

const menuItems = [
  {
    section: 'Principal',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: [Role.ADMINISTRADOR, Role.OPERADOR] },
    ],
  },
  {
    section: 'Administración',
    items: [
      { label: 'Usuarios', icon: Users, path: '/admin/users', roles: [Role.ADMINISTRADOR] },
      { label: 'Clientes', icon: Building2, path: '/admin/clients', roles: [Role.ADMINISTRADOR, Role.OPERADOR] },
      { label: 'Tours', icon: MapPin, path: '/admin/tours', roles: [Role.ADMINISTRADOR, Role.OPERADOR] },
      { label: 'Reservas', icon: CalendarCheck, path: '/admin/reservations', roles: [Role.ADMINISTRADOR, Role.OPERADOR] },
      { label: 'Pagos', icon: CreditCard, path: '/admin/payments', roles: [Role.ADMINISTRADOR, Role.OPERADOR] },
      { label: 'Tickets', icon: Ticket, path: '/admin/tickets', roles: [Role.ADMINISTRADOR, Role.OPERADOR] },
      { label: 'Notificaciones', icon: Bell, path: '/notifications', roles: [Role.ADMINISTRADOR, Role.OPERADOR, Role.CLIENTE] },
    ],
  },
  {
    section: 'Cliente',
    items: [
      { label: 'Mis Reservas', icon: CalendarCheck, path: '/my-reservations', roles: [Role.CLIENTE] },
      { label: 'Mis Tickets', icon: Ticket, path: '/my-tickets', roles: [Role.CLIENTE] },
    ],
  },
];

export default function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-100 z-40">
      <div className="flex items-center gap-2 h-16 px-6 border-b border-gray-100">
        <Compass className="h-8 w-8 text-[#2563EB]" />
        <span className="text-xl font-bold text-[#0F172A]">SIRGT</span>
      </div>

      <nav className="p-4 space-y-6 overflow-y-auto h-[calc(100vh-4rem)]">
        {menuItems.map((section) => {
          const visibleItems = section.items.filter(
            (item) => user && item.roles.includes(user.role)
          );
          if (visibleItems.length === 0) return null;

          return (
            <div key={section.section}>
              <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2 px-3">
                {section.section}
              </p>
              <div className="space-y-1">
                {visibleItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#2563EB] text-white'
                          : 'text-[#64748B] hover:bg-gray-50 hover:text-[#0F172A]'
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
