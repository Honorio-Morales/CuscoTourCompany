import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { Role } from '../types';

const router = Router();
const controller = new DashboardController();

router.use(authenticate);
router.use(authorize(Role.ADMINISTRADOR, Role.OPERADOR));

router.get('/kpis', controller.getKpis);
router.get('/monthly-reservations', controller.getMonthlyReservations);
router.get('/recent-reservations', controller.getRecentReservations);
router.get('/tour-stats', controller.getTourStats);

export default router;
