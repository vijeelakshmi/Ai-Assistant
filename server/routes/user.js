import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { updateSettings, updateProfile } from '../controllers/userController.js';

const router = express.Router();

router.use(protect); // All user routes require authentication

router.put('/settings', updateSettings);
router.put('/profile', updateProfile);

export default router;