import express from 'express';
import {
  getGroups,
  getGroup,
  createGroup,
  joinGroup,
  leaveGroup,
  addPost,
  likePost,
  updateGroup,
  deleteGroup,
} from '../controllers/groupController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getGroups);
router.get('/:id', getGroup);
router.post('/', protect, authorize('admin'), createGroup);
router.put('/:id', protect, authorize('admin'), updateGroup);
router.delete('/:id', protect, authorize('admin'), deleteGroup);
router.post('/:id/join', protect, joinGroup);
router.post('/:id/leave', protect, leaveGroup);
router.post('/:id/posts', protect, addPost);
router.post('/:id/posts/like', protect, likePost);

export default router;
