import express from 'express';
import {
  signup,
  login,
  getProfile,
  updateProfile,
  uploadProfileImage,
  deleteProfileImage,
  changePassword,
  logout,
  getMe,
  oauthSuccess,
  getCloudinarySignature,
  upload
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import passport from 'passport';

const router = express.Router();

// Public routes
router.post('/signup', signup);
router.post('/login', login);

// OAuth routes
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { session: false }), oauthSuccess);
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));
router.get('/github/callback', passport.authenticate('github', { session: false }), oauthSuccess);

// Protected routes (require authentication)
router.use(protect);

router.get('/profile', getProfile);
router.put('/update-profile', updateProfile);
router.post('/upload-profile-image', upload.single('profileImage'), uploadProfileImage);
router.delete('/delete-profile-image', deleteProfileImage);
router.put('/change-password', changePassword);
router.post('/logout', logout);
router.post('/me', getMe);        // keep POST for backward compatibility
router.get('/me', getMe);         // add GET route (this fixes the 404)
router.get('/cloudinary-signature', getCloudinarySignature);

export default router;