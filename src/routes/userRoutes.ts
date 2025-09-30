import express from 'express';
import { getUsers, getUserById, updateUser, deleteUser } from '../controllers/userController';
import { authenticate, authorize } from '../middleware/authMiddleware';

const router = express.Router();

// GET semua user (Admin & SuperAdmin)
router.get('/', authenticate, authorize(['ADMIN', 'SUPERADMIN']), getUsers);

// GET user by ID
router.get('/:id', authenticate, authorize(['ADMIN', 'SUPERADMIN']), getUserById);

// UPDATE user
router.put('/:id', authenticate, authorize(['ADMIN', 'SUPERADMIN']), updateUser);

// DELETE user (SuperAdmin only)
router.delete('/:id', authenticate, authorize(['SUPERADMIN']), deleteUser);

export default router;
