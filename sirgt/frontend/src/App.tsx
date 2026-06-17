import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Role } from './types';
import MainLayout from './components/layout/MainLayout';
import PublicLayout from './components/layout/PublicLayout';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import HomePage from './pages/public/HomePage';
import ToursPage from './pages/public/ToursPage';
import TourDetailPage from './pages/public/TourDetailPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import UsersPage from './pages/admin/UsersPage';
import ClientsPage from './pages/admin/ClientsPage';
import ToursAdminPage from './pages/admin/ToursAdminPage';
import ReservationsPage from './pages/admin/ReservationsPage';
import PaymentsPage from './pages/admin/PaymentsPage';
import TicketsPage from './pages/admin/TicketsPage';
import MyReservationsPage from './pages/client/MyReservationsPage';
import MyTicketsPage from './pages/client/MyTicketsPage';
import NotificationsPage from './pages/notifications/NotificationsPage';

function ProtectedRoute({ children, roles }: { children: React.ReactNode; roles?: Role[] }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles && user && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/tours" element={<ToursPage />} />
        <Route path="/tours/:id" element={<TourDetailPage />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      <Route
        element={
          <ProtectedRoute roles={[Role.ADMINISTRADOR, Role.OPERADOR, Role.CLIENTE]}>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={[Role.ADMINISTRADOR, Role.OPERADOR]}>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute roles={[Role.ADMINISTRADOR]}>
              <UsersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/clients"
          element={
            <ProtectedRoute roles={[Role.ADMINISTRADOR, Role.OPERADOR]}>
              <ClientsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/tours"
          element={
            <ProtectedRoute roles={[Role.ADMINISTRADOR, Role.OPERADOR]}>
              <ToursAdminPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reservations"
          element={
            <ProtectedRoute roles={[Role.ADMINISTRADOR, Role.OPERADOR]}>
              <ReservationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/payments"
          element={
            <ProtectedRoute roles={[Role.ADMINISTRADOR, Role.OPERADOR]}>
              <PaymentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/tickets"
          element={
            <ProtectedRoute roles={[Role.ADMINISTRADOR, Role.OPERADOR]}>
              <TicketsPage />
            </ProtectedRoute>
          }
        />
        <Route path="/my-reservations" element={<MyReservationsPage />} />
        <Route path="/my-tickets" element={<MyTicketsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
      </Route>
    </Routes>
  );
}
