import { Router } from 'express';
import { validate } from '../middlewares/validate.middleware';
import { protect } from '../middlewares/auth.middleware'; // Import middleware protect
import * as schemas from '../schemas/auth.schema';
import * as authController from '../controllers/auth.controller';

const router = Router();

router.post('/register', validate(schemas.registerSchema), authController.register);
router.post('/login', validate(schemas.loginSchema), authController.login);

// --- ROUTES BARU (Butuh Login) ---
router.get('/profile', protect, authController.getProfile);
router.put('/profile', protect, authController.updateProfile);

export default router;