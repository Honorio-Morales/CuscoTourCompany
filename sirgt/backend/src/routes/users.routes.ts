import { Router } from 'express';
import { UsersController } from '../controllers/users.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createUserSchema, updateUserSchema } from '../validators/users';
import { Role } from '../types';

const router = Router();
const controller = new UsersController();

router.use(authenticate);
router.use(authorize(Role.ADMINISTRADOR));

router.get('/', controller.findAll);
router.get('/:id', controller.findById);
router.post('/', validate(createUserSchema), controller.create);
router.patch('/:id', validate(updateUserSchema), controller.update);
router.delete('/:id', controller.delete);

export default router;
