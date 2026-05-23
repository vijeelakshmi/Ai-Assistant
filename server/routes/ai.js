import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { processMessage } from '../controllers/aiController.js';

const router = express.Router();

router.use(protect);
router.post('/process', processMessage);

export default router;