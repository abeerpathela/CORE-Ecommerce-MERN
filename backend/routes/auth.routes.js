import { Router } from 'express';
import { login, signup } from '../controller/user-controller.js';
import { authRateLimit } from '../middleware/security.js';
import { validateLogin, validateSignup } from '../middleware/validation.js';

const router = Router();

router.post('/signup', authRateLimit, validateSignup, signup);
router.post('/login', authRateLimit, validateLogin, login);

export default router;
