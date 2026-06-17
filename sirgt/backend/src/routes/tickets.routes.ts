import { Router } from 'express';
import { TicketsController } from '../controllers/tickets.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createTicketSchema, updateTicketSchema, addTicketCommentSchema } from '../validators/tickets';
import { Role } from '../types';

const router = Router();
const controller = new TicketsController();

router.use(authenticate);

router.get('/', controller.findAll);
router.get('/:id', controller.findById);
router.post('/', validate(createTicketSchema), controller.create);
router.patch('/:id', authorize(Role.ADMINISTRADOR, Role.OPERADOR), validate(updateTicketSchema), controller.update);
router.post('/:id/comments', validate(addTicketCommentSchema), controller.addComment);

export default router;
