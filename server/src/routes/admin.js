import { Router } from 'express';
import {
  getAllConcepts,
  createConcept,
  updateConcept,
  deleteConcept,
} from '../controllers/adminController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.use(authenticate, requireAdmin);

router.get('/concepts', getAllConcepts);
router.post('/concepts', createConcept);
router.put('/concepts/:id', updateConcept);
router.delete('/concepts/:id', deleteConcept);

export default router;
