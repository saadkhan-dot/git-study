import { Router } from 'express';
import {
  getMyProgress,
  markComplete,
  markIncomplete,
} from '../controllers/progressController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/me', getMyProgress);
router.post('/:conceptId', markComplete);
router.delete('/:conceptId', markIncomplete);

export default router;
