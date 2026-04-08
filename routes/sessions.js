import express from 'express';
import {
  getSessions,
  getSession,
  bookSession,
  approveSession,
  completeSession,
  cancelSession,
} from '../controllers/sessionController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getSessions);
router.get('/:id', protect, getSession);
router.post('/', protect, authorize('student'), bookSession);
router.put('/:id/approve', protect, authorize('admin'), approveSession);
router.put('/:id/complete', protect, authorize('admin'), completeSession);
router.put('/:id/cancel', protect, cancelSession);

export default router;
