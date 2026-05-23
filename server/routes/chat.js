import express from 'express';
import Chat from '../models/Chat.js';
import User from '../models/User.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

// GET all chats
router.get('/', async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    res.json(chats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET a single chat with messages
router.get('/:id', async (req, res) => {
  try {
    const chat = await Chat.findOne({ _id: req.params.id, userId: req.user._id });
    if (!chat) return res.status(404).json({ message: 'Chat not found' });
    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST create new chat
router.post('/', async (req, res) => {
  try {
    const { title, feature } = req.body;
    const chat = await Chat.create({
      userId: req.user._id,
      title: title || 'New Chat',
      feature: feature || 'chat',
      messages: []
    });
    res.status(201).json(chat);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST add message to chat (user or AI)
router.post('/:id/messages', async (req, res) => {
  try {
    const { sender, content } = req.body;
    if (!sender || !content) {
      return res.status(400).json({ message: 'Sender and content required' });
    }
    if (!['user', 'ai'].includes(sender)) {
      return res.status(400).json({ message: 'Sender must be "user" or "ai"' });
    }

    const chat = await Chat.findOne({ _id: req.params.id, userId: req.user._id });
    if (!chat) return res.status(404).json({ message: 'Chat not found' });

    chat.messages.push({ sender, content, timestamp: new Date() });
    await chat.save();

    // Update user stats (chatCount & level)
    if (sender === 'user') {
      let user = await User.findById(req.user._id);
      if (user) {
        if (!user.stats) user.stats = { chatCount: 0, level: 1 };
        user.stats.chatCount = (user.stats.chatCount || 0) + 1;
        user.stats.level = Math.floor(user.stats.chatCount / 10) + 1;
        user.stats.lastActive = new Date();
        await user.save();
      }
    }

    res.status(201).json({ success: true });
  } catch (error) {
    console.error('Add message error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// DELETE chat
router.delete('/:id', async (req, res) => {
  try {
    const chat = await Chat.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!chat) return res.status(404).json({ message: 'Chat not found' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;