import express from 'express';
import { register, login, getProfile, updateProfile } from '../controllers/authController';
import { authenticate } from '../middleware/authMiddleware';
import { sendCode, verifyCode } from '../controllers/verificationController';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', authenticate, getProfile);
router.put('/profile', authenticate, updateProfile);

// === Email Verification ===
router.post('/send-code', sendCode);
router.post('/verify-code', verifyCode);

export default router;
