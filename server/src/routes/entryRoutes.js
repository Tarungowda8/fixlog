import { Router } from 'express';
import * as entries from '../controllers/entryController.js';
import { entryRules, matchRules, idRules } from '../validators/entryRules.js';
import { validate } from '../middleware/validate.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
router.use(requireAuth);

router.post('/match', matchRules, validate, asyncHandler(entries.matchEntries));
router.get('/', asyncHandler(entries.listEntries));
router.post('/', entryRules, validate, asyncHandler(entries.createEntry));
router.get('/:id', idRules, validate, asyncHandler(entries.getEntry));
router.put('/:id', idRules, entryRules, validate, asyncHandler(entries.updateEntry));
router.delete('/:id', idRules, validate, asyncHandler(entries.deleteEntry));
router.post('/:id/worked', idRules, validate, asyncHandler(entries.markWorked));

export default router;