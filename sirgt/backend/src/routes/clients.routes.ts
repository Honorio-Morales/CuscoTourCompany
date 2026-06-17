import { Router } from 'express';
import { ClientsController } from '../controllers/clients.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { Role } from '../types';

const router = Router();
const controller = new ClientsController();

router.use(authenticate);
router.use(authorize(Role.ADMINISTRADOR, Role.OPERADOR));

router.get('/', controller.findAll);
router.get('/:id', controller.findById);
router.post('/', controller.create);
router.patch('/:id', controller.update);
router.get('/:id/history', controller.getHistory);

export default router;
