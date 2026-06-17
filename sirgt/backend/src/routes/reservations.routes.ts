import { Router } from 'express';
import { ReservationsController } from '../controllers/reservations.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createReservationSchema } from '../validators/reservations';
import { Role } from '../types';

const router = Router();
const controller = new ReservationsController();

router.use(authenticate);

router.get('/', controller.findAll);
router.get('/:id', controller.findById);
router.post('/', validate(createReservationSchema), controller.create);
router.patch('/:id/confirm', authorize(Role.ADMINISTRADOR, Role.OPERADOR), controller.confirm);
router.patch('/:id/cancel', controller.cancel);

export default router;
