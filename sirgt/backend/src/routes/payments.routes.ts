import { Router } from 'express';
import { PaymentsController } from '../controllers/payments.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { registerPaymentSchema, validatePaymentSchema } from '../validators/payments';
import { Role } from '../types';

const router = Router();
const controller = new PaymentsController();

router.use(authenticate);

router.get('/', authorize(Role.ADMINISTRADOR, Role.OPERADOR), controller.findAll);
router.get('/:id', controller.findById);
router.post('/', validate(registerPaymentSchema), controller.register);
router.patch('/:id/validate', authorize(Role.ADMINISTRADOR, Role.OPERADOR), validate(validatePaymentSchema), controller.validate);

export default router;
