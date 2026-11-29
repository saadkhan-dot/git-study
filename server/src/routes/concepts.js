import { Router } from 'express';
import {
  getAllConcepts,
  getCategories,
  getConceptBySlug,
} from '../controllers/conceptController.js';

const router = Router();

router.get('/', getAllConcepts);
router.get('/categories', getCategories);
router.get('/:slug', getConceptBySlug);

export default router;
