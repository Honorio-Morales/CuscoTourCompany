import { Router } from 'express';
import { NotificationsController } from '../controllers/notifications.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();
const controller = new NotificationsController();

router.use(authenticate);

router.get('/', controller.findAll);
router.patch('/:id/read', controller.markAsRead);
router.patch('/read-all', controller.markAllAsRead);

export default router;
