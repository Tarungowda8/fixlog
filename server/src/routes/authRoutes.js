import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { register, login, me, logout } from '../controllers/authController.js';
import { registerRules, loginRules } from '../validators/authRules.js';
import { validate } from '../middleware/validate.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { message: 'Too many attempts, try again later', details: [] },
});

router.post('/register', registerRules, validate, asyncHandler(register));
router.post('/login', loginLimiter, loginRules, validate, asyncHandler(login));
router.get('/me', requireAuth, asyncHandler(me));
router.post('/logout', logout);

export default router;