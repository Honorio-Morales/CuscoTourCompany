import { Router } from 'express';
import authRoutes from './auth.routes';
import mfaRoutes from './mfa.routes';
import usersRoutes from './users.routes';
import clientsRoutes from './clients.routes';
import toursRoutes from './tours.routes';
import reservationsRoutes from './reservations.routes';
import paymentsRoutes from './payments.routes';
import ticketsRoutes from './tickets.routes';
import dashboardRoutes from './dashboard.routes';
import notificationsRoutes from './notifications.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/mfa', mfaRoutes);
router.use('/users', usersRoutes);
router.use('/clients', clientsRoutes);
router.use('/tours', toursRoutes);
router.use('/reservations', reservationsRoutes);
router.use('/payments', paymentsRoutes);
router.use('/tickets', ticketsRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/notifications', notificationsRoutes);

export default router;
