import { useState, useEffect } from 'react';
import { notificationsService, Notification } from '../../services/notifications.service';
import { Bell, CheckCheck, Mail, MailOpen, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const response = await notificationsService.findAll(1, 50);
      setNotifications(response.data.notifications);
      setUnreadCount(response.data.unread);
    } catch {
      toast.error('Error al cargar notificaciones');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      await notificationsService.markAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, leido: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch {
      toast.error('Error al marcar notificación');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await notificationsService.markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, leido: true })));
      setUnreadCount(0);
      toast.success('Todas las notificaciones marcadas como leídas');
    } catch {
      toast.error('Error al marcar notificaciones');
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
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <h1 className="section-title">Notificaciones</h1>
          {unreadCount > 0 && (
            <span className="bg-[#2563EB] text-white text-xs font-medium px-2 py-1 rounded-full">
              {unreadCount} sin leer
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <button onClick={handleMarkAllAsRead} className="btn-outline flex items-center gap-2 text-sm">
            <CheckCheck className="h-4 w-4" /> Marcar todas como leídas
          </button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="card p-12 text-center">
            <Bell className="h-12 w-12 text-[#64748B] mx-auto mb-4" />
            <p className="text-[#64748B]">No tienes notificaciones</p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`card p-4 flex items-start gap-4 transition-colors ${
                !notification.leido ? 'bg-blue-50 border-blue-100' : ''
              }`}
            >
              <div className={`p-2 rounded-full ${!notification.leido ? 'bg-[#2563EB] text-white' : 'bg-gray-100 text-[#64748B]'}`}>
                {notification.leido ? <MailOpen className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className={`font-medium ${!notification.leido ? 'text-[#0F172A]' : 'text-[#64748B]'}`}>
                    {notification.titulo}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#64748B] flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(notification.createdAt).toLocaleDateString()}
                    </span>
                    {!notification.leido && (
                      <button
                        onClick={() => handleMarkAsRead(notification.id)}
                        className="text-xs text-[#2563EB] hover:underline"
                      >
                        Marcar leída
                      </button>
                    )}
                  </div>
                </div>
                <p className={`text-sm mt-1 ${!notification.leido ? 'text-[#0F172A]' : 'text-[#64748B]'}`}>
                  {notification.mensaje}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
