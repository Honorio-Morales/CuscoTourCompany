import { Router } from 'express';
import { MfaController } from '../controllers/mfa.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();
const controller = new MfaController();

router.use(authenticate);

router.post('/generate', controller.generateSecret);
router.post('/verify-enable', controller.verifyAndEnable);
router.post('/verify', controller.verify);
router.post('/disable', controller.disable);

export default router;
