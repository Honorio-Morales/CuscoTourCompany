import { Router } from 'express';
import { ToursController } from '../controllers/tours.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createTourSchema, updateTourSchema } from '../validators/tours';
import { Role } from '../types';

const router = Router();
const controller = new ToursController();

router.get('/', controller.findAll);
router.get('/:id', controller.findById);

router.use(authenticate);
router.post('/', authorize(Role.ADMINISTRADOR, Role.OPERADOR), validate(createTourSchema), controller.create);
router.patch('/:id', authorize(Role.ADMINISTRADOR, Role.OPERADOR), validate(updateTourSchema), controller.update);
router.delete('/:id', authorize(Role.ADMINISTRADOR), controller.delete);
router.patch('/:id/publish', authorize(Role.ADMINISTRADOR, Role.OPERADOR), controller.publish);

export default router;
