import { Router } from 'express';
import { register } from '../controllers/authController.js';
import { registerRules } from '../validators/authRules.js';
import { validate } from '../middleware/validate.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.post('/register', registerRules, validate, asyncHandler(register));

export default router;